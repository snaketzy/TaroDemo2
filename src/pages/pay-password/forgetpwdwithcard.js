import React from 'react';
import style from './forgetpwdwithcard.less';
import BaseComponent from '../../router/basePage'
import { Images } from '../../utils/images';
import { bankCardNoWithFour, usernameSecret } from '../../utils/commonUtil'
import { isMobile, isIdCard } from '../../utils/regexValid'
import Toast from '../../components/Toast'
import AppGlobal from '../../router/appGlobal';
import Api from '../../Api/paypwdApi';

export default class ForgetPwdWithCardComponent extends BaseComponent {
    constructor(props, context) {
        super(props, context);
        this.state = {
            isAgree: true,
            bankInfo: {},
            userInfo: {},
            cardno: '',
            username: '',
            idno: '',
            mobile: ''

        }
        this.cacheOpen = true;

    }
    componentDidMount() {
        super.componentDidMount();
        if (this.cacheData) {
            if (Object.keys(this.cacheData).length > 0) {
                this.setState({
                    ...this.cacheData
                })
            } else {
                this.loadData();
            }

        } else {
            this.loadData();
        }
    }

    loadData = () => {
        let data = this.props.location.query;
        let userInfo = AppGlobal.userInfo;
        this.setState({
            bankInfo: data,
            userInfo: userInfo
        });
    }
    onkeyupInput = (e, key) => {
       
    }
    onChange = (e, key) => {
        // const value = e.target.value.replace(/\s+/g, "");
        const value = e.target.value;
        this.setState({
            [key]: value,
        });
    }
    // 跳转用户协议
    onAgreement = () => {
        this.msPush('/payagreement')
    }
    onSubmit = () => {
        var that = this;
        const { cardno, username, idno, mobile, bankInfo } = this.state;
        if (cardno == '') {
            Toast.info("请输入卡号");
            return;
        }
        if (username == '') {
            Toast.info("请输入姓名");
            return;
        }
        if (!isIdCard(idno)) {
            Toast.info("请输入正确的身份证号");
            return;
        }
        if (!isMobile(mobile)) {
            Toast.info("请输入正确的手机号");
            return;
        }
        if (cardno != bankInfo.bankCardNo) {
            Toast.info(`请输入${bankInfo.bankName}卡号`);
            return;
        }

        Toast.loading();
        Api.verifyBankCard({ bankCardNo: cardno, mobile: mobile, certNo: idno, bankCardHolder: username }, {
            success: function (res) {
                Toast.hide();
                that.msPush(`/settingpwd?mobile=${that.state.userInfo.mobile}&type=8`);
            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        })


    }


    render() {
        const { isAgree, bankInfo, userInfo } = this.state;
        let cardnoPlaceString = '';
        let username = '请输入完整姓名';
        if (bankInfo.bankCardNo) {
            cardnoPlaceString = `${bankInfo.bankName} ${bankInfo.bankCode} (${bankCardNoWithFour(bankInfo.bankCardNo)})`
        }
        if (userInfo.realName) {
            username = `${usernameSecret(userInfo.realName)} (请输入完整姓名)`
        }

        return (
            <div className={style.container}>
                {
                    this.loadHead('忘记支付密码')
                }
                <div className={style.topInfo}>
                    <div className={style.infoWrap}>
                        <img src={Images.icon_tanhao} className={style.iconInfo} />
                        请输入持卡人本人的银行卡号
                        </div>
                </div>
                <div>
                    <div className={style.cardInfoForm}>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>卡号</div>
                            <div className={style.formInput}>
                                <input type='number' pattern="\d*" value={this.state.cardno} onChange={(e) => this.onChange(e, 'cardno')} placeholder={cardnoPlaceString} />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>姓名</div>
                            <div className={style.formInput}>
                                <input value={this.state.username} onKeyUp={(e) => this.onkeyupInput(e, 'username')} onChange={(e) => this.onChange(e, 'username')} placeholder={username} />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>证件类型</div>
                            <div className={style.formInput}>
                                <div className={style.disabledStyle}>身份证</div>
                            </div>
                        </div>

                        <div className={style.group_item}>
                            <div className={style.formTitle}>证件号</div>
                            <div className={style.formInput}>
                                <input value={this.state.idno} onChange={(e) => this.onChange(e, 'idno')} type='text' pattern="\d*" placeholder='请输入您的证件号' />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.formTitle}>手机号</div>
                            <div className={style.formInput}>
                                <input value={this.state.mobile} onChange={(e) => this.onChange(e, 'mobile')} type='number' pattern="\d*" placeholder='请输入您的手机号' />
                            </div>
                        </div>
                        <div className={style.group_item} style={{ height: '1rem' }}>
                            <div className={style.formAgreement}>
                                <img src={isAgree == true ? Images.selected : Images.un_select} className={style.isAgreeStyle} />
                                已阅读并同意
                            <span onClick={this.onAgreement} style={{ color: '#0082FF', fontSize: '0.28rem' }}>《平台用户支付协议》</span></div>
                        </div>
                    </div>

                </div>
                <div>
                    <div className={style.button} onClick={this.onSubmit}>下一步</div>
                </div>

            </div>

        );
    }
}