import React, { Component } from 'react';
import Header from '../../components/Header';
import style from './withdraw.less';
import BaseComponent from '../../router/basePage'
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import Alert from '../../components/Alert';
import { getUrlAllParam, getUrlHash } from '../../utils/commonUtil';
import { Images } from '../../utils/images';
import AppGlobal from '../../router/appGlobal';

class Withdraw extends BaseComponent {

    constructor(props, context) {
        super(props, context);
        this.state = {
            data: {},
            isShowTip: false,
            actionStyle: 1, //1第一次输入 2第二次输入
            submitClick: false, //提交按钮控制
            inputList: ['', '', '', '', '', ''],
            largePwd: '',
            pwd: '',
            isShowPwd: false,
            money: '',
        }

    }



    componentDidMount() {
        this.fetch();
        const { actionStyle } = getUrlAllParam();
        this.setState({
            actionStyle,
        })
    }


    // 获取提现信息
    fetch = () => {
        var that = this;
        Toast.loading();
        Api.getWithdrawInfo({}, {
            success: function (response) {
                Toast.hide();
                if (AppGlobal && AppGlobal.userInfo.isSettingPayPwd != 1) {
                    // 判断是否设置支付密码
                    that.setState({
                        isShowTip: true
                    });
                }
                if (Object.keys(AppGlobal.selectBankInfo).length > 0) {// 选卡后退会进来，跟原来信息合并
                    that.setState({
                        data: { ...response, ...AppGlobal.selectBankInfo }
                    });
                } else {
                    that.setState({
                        data: response
                    });
                }
            },
        });
    }

    dealMoney = (balance) => {
        var f = parseFloat(balance);   //将字符串转换为浮点型    
        if (isNaN(f)) {       //isNaN() 函数用于检查其参数是否是非数字值。
            this.refs.inputMoney.value = '';
            return;
        }
        let intergerValue = '';
        let floatValue = '';
        let hasDot = balance.indexOf('.');
        if (hasDot != -1) {

            let array = balance.split('.');
            intergerValue = parseFloat(array[0]);
            if (array[1].length > 2) {
                floatValue = array[1].substr(0, 2);
            }else if(array[1].length == 0){
                intergerValue = intergerValue+'.';
            }
            else {
                floatValue = array[1];
            }
        } else {
            intergerValue = f;
        }
        let realValue;
        if (floatValue != '') {
            realValue = intergerValue + '.' + floatValue;
        } else {
            realValue = intergerValue
        }
        this.refs.inputMoney.value = realValue;
        this.setState({
            money: parseFloat(realValue)
        }, () => {
            if (Number(this.state.data.balance) < Number(realValue)) {
                Toast.info('您输入的金额大于可提现余额');
                return;
            }
        });
    }
    // 输入金额
    onChangeMoney = (e) => {
        this.dealMoney(e.target.value);

    }
    onkeyupMoney = (e) =>{
       let value = this.refs.inputMoney.value;
       this.refs.inputMoney.value = value.replace(/[^\-?\d.]/g,'');
    }

    // 银行列表
    onCardList = () => {
        this.msPush(`/selectbindbank?${this.urlHash()}`);
    }

    // 确认提现
    onSure = () => {
        const { money, data } = this.state;
        var that = this;
        if (money == undefined || money == '0' || Number(money) == '0') {
            Toast.info('请输入提现金额');
            return;
        } else if (Number(data.balance) < Number(money)) {
            Toast.info('您输入的金额大于可提现余额');
            return;
        }
        if (data.balance == 0) {
            Toast.info('您没有可提现金额');
            return;
        } else if (!money) {
            Toast.info('请输入提现金额');
            return;
        } else {
            if (money > 0) {
                if (AppGlobal && AppGlobal.userInfo.isSettingPayPwd != 1) {
                    // 判断是否设置支付密码
                    this.setState({
                        isShowTip: true
                    });
                } else {
                    this.setState({
                        isShowPwd: true,
                    }, () => {
                        that.refs.largeInput && this.refs.largeInput.focus();
                    });
                }
            } else {
                this.setState({
                    isShowPwd: true
                });
            }
        }
    }

    // 去设置
    onOk = () => {
        var that = this;
        if (Object.keys(AppGlobal.userInfo).length > 0) {// 选卡后退会进来，跟原来信息合并
            this.setState({
                isShowTip: false
            }, () => {
                that.msPush(`/settingpwd?${that.urlHash}&mobile=${AppGlobal.userInfo.mobile}&type=7`);
            });
        }
    }

    // 取消
    onCancel = () => {
        var that = this;
        this.setState({
            isShowTip: false
        }, () => {
            that.props.history.goBack();
        })
    }

    inputCoverClick = () => {
        this.refs.largeInput.focus();
    }

    onKeyDown = (e, key) => {
        if (e.keyCode == 8) {
            let password = this.state.pwd;
            password = password.substr(0, password.length - 1);
            this.dealPwd(password);
        }
    }

    dealPwd = (password) => {
        var that = this;
        let inputListTemp = this.state.inputList;
        for (let i = 0; i < inputListTemp.length; i++) {
            if (i < password.length) {
                let pwd = password.substr(i, 1);
                inputListTemp[i] = pwd;
            } else {
                inputListTemp[i] = '';
            }

        }
        this.setState({
            inputList: inputListTemp,
            pwd: password
        }, () => {
            if (this.state.pwd.length == 6) {
                that.setState({
                    isShowPwd: false
                }, () => {
                    Toast.loading('提交中...');
                    Api.withdraw({ password, tradeAmount: Number(this.state.money),bankCardNo:this.state.data.bankCardNo,mobile:this.state.data.mobile }, {
                        success: function (res) {
                            Toast.info(res, 3000, () => {
                                that.setState({
                                    isShowPwd: false,
                                    inputList: ['', '', '', '', '', ''],
                                    largePwd: '',
                                    pwd: '',
                                });
                                that.msPush(`/balancelist?${that.urlHash()}`);
                            });
                        },
                        fail: function (err) {
                            Toast.info(err.msg, 3000, () => {
                                that.setState({
                                    isShowPwd: false,
                                    inputList: ['', '', '', '', '', ''],
                                    largePwd: '',
                                    pwd: '',
                                });
                            });
                        }
                    });
                });
            }
        });
    }

    onInput = (e, key) => {
        let targeValue = e.target.value;
        let password = this.state.pwd.concat(targeValue);
        if (password.length > 6) {
            return;
        }
        //这里始终让文本框内容为空,当满足6位时赋值给文本框
        this.dealPwd(password);
    }

    onClose = () => {
        this.setState({
            isShowPwd: false
        });
    }

    onForgetPwd = () => {
        let userInfo = AppGlobal.userInfo;
        if (parseInt(userInfo.cardNum) > 0) {
            //有卡
            this.msPush(`/forgetbanklist?${this.urlHash()}`);
        } else {
            //无卡
            this.msPush(`/settingpwd?mobile=${userInfo.mobile}&type=8`);
        }
    }

    renderDescription = (data) => {
        if (data.bankCardNo) {
            return `尾号${data.bankCardNo.substring(data.bankCardNo.length - 4)}储蓄卡`
        }
        return data.description
    }

    render() {
        document.body.style.backgroundColor = '#F2F2F2';
        const { inputList, largePwd, isShowPwd, data, isShowTip } = this.state;
        return (
            <div className={style.container}>
                <Header title='提现' parent={this} isShowLine={false} />
                <div className={style.cardInfoWrap} onClick={this.onCardList}>
                    <div className={style.left}>
                        <img src={data.bankLogo} />
                        <div className={style.cardInfo}>
                            <span className={style.bankName}>{data.bankName}</span>
                            <span className={style.bankInfo}>{this.renderDescription(data)}</span>
                        </div>
                    </div>
                    <img className={style.rightIcon} src={Images.right_direction} />
                </div>
                <div className={style.withdrawWrap}>
                    <div className={style.withdrawText}>提现金额</div>
                    <div className={style.withdrawInput}>
                        <span>¥</span>
                        <input ref='inputMoney' type='text' onKeyUp={(e) => this.onkeyupMoney(e)} onChange={(e) => this.onChangeMoney(e, 'money')} />
                    </div>
                    <div className={style.canWithdrawText}>可提现金额: {data.balance}</div>
                </div>
                <div className={style.button} onClick={this.onSure}>确认提现</div>
                <Alert isShow={isShowTip} onOk={this.onOk} onCancel={this.onCancel} cancelText='取消' okText='去设置' content='您还未设置支付密码,请先设置再进行提现操作' />
                {isShowPwd && <div className={style.pwdModal}>
                    <div className={style.contentWrap}>
                        <div className={style.content}>
                            <div className={style.title}>
                                <div onClick={this.onClose}>×</div>
                                <span>输入密码</span>
                                <div></div>
                            </div>
                            <div className={style.moneyTitle}>金额{this.state.money}元</div>
                            <div className={style.gropItem}>
                                <input ref='largeInput' type='number' pattern="\d*" className={style.largeinput} value={largePwd} onKeyDown={(e) => this.onKeyDown(e, 'pwd')} onInput={(e) => this.onInput(e, 'pwd')} />


                                <div className={style.input} onClick={this.inputCoverClick}>
                                    {
                                        inputList.map((item, index) => {
                                            return <input type='password' key={index} value={item} disabled />
                                        })

                                    }
                                </div>
                            </div>
                            <div className={style.forgetpwd} onClick={this.onForgetPwd}>忘记密码？</div>
                        </div>
                    </div>
                </div>
                }
            </div>
        )
    }
}

export default Withdraw;
