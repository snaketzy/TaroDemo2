
import React, { Component } from 'react';
import style from './addcard.less';
import { Images } from '../../utils/images';
import Header from '../../components/Header';
import StepProcess from '../../components/Step';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { isMobile } from '../../utils/regexValid';
import { getUrlHash,getUrlParam, usernameSecret, usercardSecret } from '../../utils/commonUtil';

let setTimeoutFun;

let countdown = 60;
export default class AddCard extends Component {

    state = {
        bankCode: '0',
        bankLogo: '',
        cardTypeText: '自动识别',
        getCodeText: '获取验证码',
        isClick: true,
        name: '',
        ID: '',
        number: '',
        mobile: '',
        checkcode: '',
        isRealNameAuth: null,
        isGetCode: false,
        isSubmit: false,
        isAgree: true,
        tip: '为了保障账户安全，请添加一张您的银行卡，用于收入发放和提现收款使用，仅支持储蓄卡。',
        openId: '',
        isSalaryCard: false,
        binType: '' // binType; 01储蓄卡 02信用卡
    }

    banklist = () => {
        this.props.history.push(`/banklist?${getUrlHash()}`)
    }

    settime = () => {
        const that = this;
        if (countdown == 0) {
            this.setState({
                getCodeText: `获取验证码`,
                isClick: true
            });
            countdown = 60;
        } else {
            this.setState({
                getCodeText: `${countdown}s后重试`,
                isClick: false
            });
            countdown--;
            setTimeoutFun = setTimeout(function () {
                that.settime()
            }, 1000)
        }
    }

    //获取验证码 校验手机号码
    getCode = () => {
        const { isClick, mobile, isGetCode } = this.state;
        if (isClick && isGetCode) {
            if (isMobile(mobile)) {
                this.settime();
                //请求验证码接口
                Api.getCheckCodeBindBank({ mobile: mobile }, {
                    success: function (res) {
                        Toast.info('验证码发送成功');
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })
            } else {
                Toast.info("手机号不正确");
            }
        }
    }

    //自动识别银行卡类型
    getCardType = () => {
        const that = this;
        const { number } = this.state;
        if (number == '') {
            Toast.info("请输入银行卡号")
            return;
        }
        Api.cardBin({ bankCartNo: number }, {
            success: function (res) {
                that.setState({
                    cardTypeText: res.bankName,
                    binType: res.binType
                });
            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        });
    }

    componentDidMount() {
        const myState = localStorage.getItem('state');
        if (myState) {
            this.setState({
                name: JSON.parse(myState).name,
                ID: JSON.parse(myState).ID,
                number: JSON.parse(myState).number,
                mobile: JSON.parse(myState).mobile,
                checkcode: JSON.parse(myState).checkcode,
                cardTypeText: JSON.parse(myState).cardTypeText,
                isGetCode: JSON.parse(myState).isGetCode,
                isSubmit: JSON.parse(myState).isSubmit,
                binType: JSON.parse(myState).binType // binType; 01储蓄卡 02信用卡
            });
        }
        this.getUserInfo();
    }

    getUserInfo = () => {
        var that = this;
        Api.getUserInfo({
            success: function (res) {
                that.setState({
                    name: res.realName,
                    ID: res.identityNumber,
                });
            }
        });
    }



    onChange = (e, key) => {
        const value = e.target.value;
        if (key == 'number') {
            this.setState({
                cardTypeText: '自动识别',
                binType:''
            });
        }
        this.setState({
            [key]: value,
        }, () => {
            const { name, ID, number, checkcode, mobile } = this.state;
            if (mobile != '') {
                this.setState({
                    isGetCode: true,
                });
            } else {
                this.setState({
                    isGetCode: false,
                });
            }
            if (name != '' && ID != '' && number != '' && checkcode != '' && mobile != '') {
                this.setState({
                    isSubmit: true,
                });
            } else {
                this.setState({
                    isSubmit: false,
                });
            }
        });
    }


    onSubmit = () => {
        var urlHash = getUrlHash();
        var that = this;
        const { name, ID, number, mobile, checkcode, bankCode, cardTypeText, bankLogo, isSubmit, binType } = this.state;
        if (!isSubmit) return;
        Toast.loading('提交中...');
        if (name.trim() == '') {
            Toast.info("请输入姓名");
            return;
        } else if (ID.trim() == '') {
            Toast.info("请输入身份证号码");
            return;
        } else if (number.trim() == '') {
            Toast.info("请输入银行卡号");
            return;
        }
        else if (mobile.trim() == '') {
            Toast.info("请输入手机号");
            return;
        }
        else if (checkcode.trim() == '') {
            Toast.info("请输入验证码");
            return;
        } else if (binType != '01') {
            Toast.info("暂不支持信用卡");
            return;
        }

        Api.bindBankCard({ ...this.state }, {
            success: function (res) {
                Toast.hide();
                Toast.info('绑卡成功');

                let fromsource = getUrlParam('fromsource');
                if(fromsource == 1){
                    that.props.history.replace(`/main?${urlHash}`);
                }else{
                    that.props.history.goBack();
                }

                // that.props.history.push(`/main?${urlHash}`);
                // setTimeout(() => {
                //     that.props.history.push(`/main?${urlHash}`);
                // }, 1000);
            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        });
    }

    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 60;
        const myState = JSON.stringify({ ...this.state })
        localStorage.setItem('state', myState)
    }

    callTelephone = (tel) => {
        // var object = {
        //     phoneNumber: '4008209911'
        // }
        // Microseer.callTelephone(object);
        window.location.href = `tel:4008209911`;
    }

    onAgree = () => {
        return;
    }

    // 跳转用户协议
    onAgreement = () => {
        this.props.history.push('/payagreement')
    }

    onToggle = () => {
        this.setState({
            isSalaryCard: !this.state.isSalaryCard
        });
    }

    render() {
        const { isRealNameAuth, name, ID, isGetCode, isSubmit, isAgree, tip, isSalaryCard, binType } = this.state;
        // console.log(binType);
        var toggleBtnStyle = {}
        if (isSalaryCard) {
            toggleBtnStyle = {
                justifyContent: 'flex-end',
                backgroundColor: '#7ED321',
                paddingRight: '0.05rem'
            }
        } else {
            toggleBtnStyle = {
                justifyContent: 'flex-start',
                backgroundColor: '#E4E4E4',
                paddingLeft: '0.05rem'
            }
        }
        return (
            <div className={style.container} >
                <Header title='添加银行卡' parent={this} />
                {/* <div className={style.stepWrap}>
                    <StepProcess step={{ currentIndex: 3 }} />
                </div> */}
                <div style={{ marginTop: '0.92rem' }}>
                    <div className={style.topInfo}>
                        <div className={style.infoWrap}>
                            <img src={Images.icon_info} className={style.iconInfo} />
                            {tip}
                        </div>
                    </div>
                    <div className={style.cardInfoForm}>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>姓名</div>
                            <div className={style.formInput}>
                                <input className={style.disabledStyle} disabled={true} value={usernameSecret(name)} onChange={(e) => this.onChange(e, 'name')} placeholder='请填写您的姓名' />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>身份证号</div>
                            <div className={style.formInput}>
                                <input className={style.disabledStyle} disabled={true} value={usercardSecret(ID)} onChange={(e) => this.onChange(e, 'ID')} placeholder='请填写您的身份证号' />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>银行卡号</div>
                            <div className={style.formInput}>
                                <input value={this.state.number} onChange={(e) => this.onChange(e, 'number')} onBlur={this.getCardType} type='number' placeholder='请填写您的银行卡号' />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>银行类型</div>
                            <div className={style.formInput} style={{ height: '1rem', lineHeight: '1rem', width: '3rem' }} onClick={this.getCardType}>
                                <div className={`${style.automatic} ${this.state.cardTypeText != '自动识别' && style.automatic_active}`}>{this.state.cardTypeText}</div>
                            </div>
                            {binType != '' && binType != undefined && <div className={style.bindType}>{binType != '01' ? '信用卡' : '储蓄卡'}</div>}
                        </div> 
                        <div className={style.group_item}>
                            <div className={style.formTitle}>手机号</div>
                            <div className={style.formInput}>
                                <input value={this.state.mobile} onChange={(e) => this.onChange(e, 'mobile')} type='number' placeholder='请输入手机号' />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>验证码</div>
                            <div className={style.formInput}>
                                <input value={this.state.checkcode} maxLength={4} onChange={(e) => this.onChange(e, 'checkcode')} type='tel' placeholder='请输入验证码' style={{ marginLeft: '0.24rem' }} />
                            </div>
                            <div className={`${style.getCode} ${isGetCode && style.active}`} onClick={this.getCode}>{this.state.getCodeText}</div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle} style={{ width: '3rem' }}>设置为提现卡</div>
                            <div className={style.formInput}>
                            </div>
                            <div className={style.toggleBtnWrap} style={toggleBtnStyle} onClick={this.onToggle}>
                                <div className={style.toggleBtn}></div>
                            </div>
                        </div>
                        <div className={style.group_item} style={{ height: '1rem' }}>
                            <div className={style.formAgreement}>
                                <img onClick={this.onAgree} src={isAgree == true ? Images.selected : Images.un_select} className={style.isAgreeStyle} />
                                已阅读并同意
                            <span onClick={this.onAgreement} style={{ color: '#0082FF', fontSize: '0.28rem' }}>《平台用户支付协议》</span></div>
                        </div>
                    </div>
                    <div className={style.supportList}>
                        <span onClick={this.banklist}>支持银行 ></span>
                    </div>
                </div>

                <div className={style.bottomStyle}>
                    <div className={`${style.btn} ${isSubmit && style.active}`} onClick={this.onSubmit}>确认</div>
                    <div className={style.helpText}>无法添加银行卡？<a href='javascript:void(0)' onClick={this.callTelephone}>点击联系客服</a></div>
                </div>
            </div>

        )
    }
}