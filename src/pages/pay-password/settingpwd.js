import React from 'react';
import style from './settingpwd.less';
import Api from '../../Api/api';
import BaseComponent from '../../router/basePage'
import { isMobile } from '../../utils/regexValid'
import {getUrlHash, mobileSecret, getUrlAllParam } from '../../utils/commonUtil'
import Toast from '../../components/Toast'
import { Images } from '../../utils/images';

let setTimeoutFun;
let countdown = 60;
export default class SettingPwd extends BaseComponent {
    constructor(props, context) {
        super(props, context);

        this.state = {
            mobile: '',
            smscode: '',
            getCodeText: '获取验证码',
            submitClick: false, //提交按钮控制
            isAgree: true,
            type:'7' //7设置支付密码 8忘记支付密码

        }
        this.isSmsCodeClick = true; //验证码按钮是否可以点击

        this.isClickedGetCheckCode = false;// 是否点击过获取验证码按钮 false未点击过 true已经点击过

    }
    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 60;
    }
    componentDidMount() {
        super.componentDidMount();
        const { mobile,type } = getUrlAllParam();
        this.setState({
            mobile,
            type
        })
    }

    onChange = (e, key) => {
        const value = e.target.value.replace(/\s+/g, "");
        this.setState({
            [key]: value
        }, () => {
            const { mobile, smscode } = this.state;
            if (mobile.length > 0 && smscode.length > 0) {
                this.setState({ submitClick: true })
            } else {
                this.setState({ submitClick: false })
            }

        });
    }

    //按钮点击事件
    onSubmit = () => {
        const { mobile, smscode,type } = this.state;
        let that = this;
        if (this.validInput()) {
            Toast.loading('提交中...');
            //校验验证码
            Api.verifyCode({ mobile: mobile, verifyCode: smscode, type: type }, {
                success: function (res) {
                    Toast.hide();
                    let settingtype = '1';
                    if(type == 7){
                        settingtype = 1;
                    }
                    if(type == 8){
                        settingtype = 2;
                    }
                    that.msPush(`/settingpwdinput?${that.urlHash()}&actionStyle=1&type=${settingtype}&smscode=${smscode}`)
                },
                fail: function (res) {
                    Toast.info(res.msg);
                }
            })



        }
    }
    //验证输入条件
    validInput = () => {
        const { mobile, smscode, submitClick } = this.state;
        if (!submitClick) {
            return false;
        }
        if (mobile.length == 0) {
            Toast.info('请输入手机号');
            return false;
        }
        if (!isMobile(mobile)) {
            Toast.info('请输入正确手机号');
            return false;
        }
        if (smscode.length == 0) {
            Toast.info('请输入验证码');
            return false;
        }
        if (!this.isClickedGetCheckCode) {
            Toast.info('验证码已失效，请重新获取');
            return false;
        }
        return true;
    }




    //获取验证码 校验手机号码
    requestCode = () => {
        const { mobile,type } = this.state;
        var that = this;
        if (isMobile(mobile)) {
            if (this.isSmsCodeClick) {
                this.settime();
                Api.getCheckCode({ mobile: mobile, type: type }, {
                    success: function (res) {
                        Toast.info('验证码发送成功');
                        that.isClickedGetCheckCode = true;
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })

            }
        } else {
            Toast.info("手机号不正确");
        }
    }

    settime = () => {
        const that = this;
        if (countdown == 0) {
            this.isSmsCodeClick = true;
            this.setState({
                getCodeText: `获取验证码`
            });
            countdown = 60;
        } else {
            this.isSmsCodeClick = false;
            this.setState({
                getCodeText: `${countdown}s后重试`
            });
            countdown--;
            setTimeoutFun = setTimeout(function () {
                that.settime()
            }, 1000)
        }
    }

    // 跳转用户协议
    onAgreement = () => {
        this.msPush('/payagreement');
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        const { isAgree,type} = this.state;
        let title = '';
        if(type == 7){
            title = '设置支付密码'
        }
        if(type == 8){
            title = '忘记支付密码'
        }
        return (
            <div className={style.main}>
                {
                    this.loadHead(title)
                }
                <div className={style.container}>
                    <div className={style.header}><div className={style.content}>设置支付密码需要短信验证，验证码会发送到您{this.state.mobile && mobileSecret(this.state.mobile)}的手机，请您按照提示操作</div></div>
                    <div className={style.gropItem}>
                        <div className={style.input}>
                            <input type="number" placeholder="请输入验证码" value={this.state.smscode} onChange={(e) => this.onChange(e, 'smscode')} />
                            <div className={style.smscodebody}>
                                <div className={style.line}></div>
                                <di className={style.smscode} onClick={this.requestCode}>{this.state.getCodeText}</di>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div style={{ opacity: this.state.submitClick == true ? '1' : '0.2' }} className={style.button} onClick={this.onSubmit}>立即验证</div>
                    </div>
                    <div className={style.formAgreement}>
                        <img src={isAgree == true ? Images.selected : Images.un_select} className={style.isAgreeStyle} />
                        已阅读并同意
                            <span onClick={this.onAgreement} style={{ color: '#0082FF', fontSize: '0.28rem' }}>《平台用户支付协议》</span>
                    </div>
                </div>

            </div>

        );
    }
}