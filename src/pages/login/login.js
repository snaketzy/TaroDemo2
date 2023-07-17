import React, { Component } from 'react';
import style from './login.less';
import { Images } from '../../utils/images';
import Head from '../../components/Header'
import Toast from '../../components/Toast'
import Api from '../../Api/api';
import { getUrlHash, getUrlParam, getUrlAllParam, mobileSecret } from '../../utils/commonUtil';
import { isMobile } from '../../utils/regexValid'

let setTimeoutFun;

let countdown = 60;
var bottomBtnHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 60;
export default class Login extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            phone: '',
            smscode: '',
            getCodeText: '获取验证码',
            isSmsCodeClick: true, //验证码按钮是否可以点击
            isClickedGetCheckCode: false, // 是否点击过获取验证码按钮 false未点击过 true已经点击过
        }
    }

    componentDidMount() {

    }



    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 60;
    }




    settime = () => {
        const that = this;
        if (countdown == 0) {
            this.setState({
                getCodeText: `获取验证码`,
                isSmsCodeClick: true
            });
            countdown = 60;
        } else {
            this.setState({
                getCodeText: `${countdown}s后重试`,
                isSmsCodeClick: false
            });
            countdown--;
            setTimeoutFun = setTimeout(function () {
                that.settime()
            }, 1000)
        }
    }

    //获取验证码 校验手机号码
    requestCode = () => {
        const { isSmsCodeClick, phone } = this.state;
        var that = this;
        if (isMobile(phone)) {
            if (isSmsCodeClick) {
                this.settime();
                Api.getCheckCode({ mobile: phone, type: 2 }, {
                    success: function (res) {
                        Toast.info('验证码发送成功');
                        that.setState({
                            isClickedGetCheckCode: true
                        });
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



    onChange = (e, key) => {
        const value = e.target.value.replace(/\s+/g, "");
        this.setState({
            [key]: value
        });
    }

    onCall = () => {
        window.location.href = "tel://400-822-9911";
    }

    onSubmit = () => {
        var that = this;
        const { phone, smscode, data, isClickedGetCheckCode } = this.state;
        if (phone.length == 0) {
            Toast.info('请输入手机号');
            return;
        }
        if (!isMobile(phone)) {
            Toast.info('请输入正确手机号');
            return;
        }
        if (smscode.length == 0) {
            Toast.info('请输入验证码');
            return;
        }
        if (!isClickedGetCheckCode) {
            Toast.info('验证码已失效，请重新获取');
            return;
        }
        Toast.loading('提交中...');
        Api.verifyCode({ mobile: phone, verifyCode: smscode, type: 2 }, {
            success: function (res) {

                Api.registerAndLogin({ openApiToken: getUrlParam('token'), mobile: phone }, {
                    success: function (res) {
                        Toast.hide();
                        let url = `/mobilevalid?openId=${res.authorization}&clientId=${res.cid}`;
                        that.props.history.push(url);
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                });

            }
            , fail: function (res) {
                Toast.info(res.msg);
            }
        })
    }

    protocolAction = ()=>{
        this.props.history.push('/registerprotocol')
    }
    privacyProAction = ()=>{
        this.props.history.push('/privacyagree')

    }

    render() {
        return (
            <div className={style.wrapStyle}>
                <div>
                    <Head title='登录' parent={this} isHideBack={true} />
                    <div className={style.formBody}>
                        <div className={style.group_item}>
                            <div className={style.title}><span>手</span><span>机</span><span>号</span></div>
                            <div className={`${style.input} ${style.inputphone}`}>
                                <input type="tel" placeholder="请输入手机号" onChange={(e) => this.onChange(e, 'phone')} />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.title}>
                                <span>验</span>
                                <span>证</span>
                                <span>码</span>
                            </div>
                            <div className={style.input}>
                                <input type="tel" placeholder="请输入验证码" maxLength={4} onChange={(e) => this.onChange(e, 'smscode')} />
                                <div className={style.smscodebody}>
                                    <div className={style.line}></div>
                                    <di className={style.smscode} onClick={this.requestCode}>{this.state.getCodeText}</di>
                                </div>
                            </div>
                        </div>
                        <div className={style.message}>请注意来自【工薪记】的短信验证码</div>
                        <div>
                            <div className={style.button} onClick={this.onSubmit}>登录</div>
                        </div>
                    </div>
                </div>
                <div className={style.bottomStyle} style={{marginTop:bottomBtnHeight}}>
                    <div className={style.bottomPhone}>
                        手机号验证出现问题？<span className={style.contactCustomer} onClick={this.onCall}>点击联系客服</span>
                    </div>

                    <div className={style.bottomprotocol}>
                        <span>已阅读并同意</span>
                        <span className={style.contactCustomer} onClick={this.protocolAction}>《用户注册协议》</span>
                        <span className={style.contactCustomer} onClick={this.privacyProAction}>《用户隐私政策》</span>
                    </div>
                </div>

            </div>
        )
    }
}