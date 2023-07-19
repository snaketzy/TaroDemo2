import React, { Component, PropsWithChildren } from 'react';
import './Login.less';
import { Images } from '../../utils/images';
import Head from '../../components/Header'
import Toast from '../../components/Toast'
import * as Api from "../../services/login";
import * as ApiCommon from "../../services/common";
import { getUrlHash, getUrlParam, getUrlAllParam, isMobile } from '../../utils/tools';
// import { isMobile } from '../../utils/regexValid'
import Taro from '@tarojs/taro';
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';

interface OwnState {
    [x:string]: any;
    phone:string;
    smscode: string;
    getCodeText: string;
    /**验证码按钮是否可以点击 */
    isSmsCodeClick: boolean;
    /**是否点击过获取验证码按钮 false未点击过 true已经点击过 */
    isClickedGetCheckCode: boolean;
  }

let setTimeoutFun;

let countdown = 2.5 * 60;
var bottomBtnHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 60;

@connect(({ appState ,loginState }: ApplicationState) => {
    return ({
      appState,
      loginState
    })
  })

export default class Login extends Component<PropsWithChildren, OwnState> {
    constructor(props) {
        super(props);
        this.state = {
            phone: '',
            smscode: '',
            getCodeText: '获取验证码',
            isSmsCodeClick: true, 
            isClickedGetCheckCode: false,  
        }
    }

    componentDidMount() {

    }

    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 2.5 * 60;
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
                ApiCommon.getCheckCode({ mobile: phone, type: 2 }, {
                    success: function (res) {
                        Taro.showToast({
                            title:"验证码发送成功",
                            icon:"none"
                        })
                       
                        that.setState({
                            isClickedGetCheckCode: true
                        });
                    }
                })

            }
        } else {
            Taro.showToast({
                title:"手机号不正确",
                icon:"none"
            })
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
        const { phone, smscode, isClickedGetCheckCode } = this.state;
        if (phone.length == 0) {
            Taro.showToast({
                title:"请输入手机号",
                icon:"none"
            })
           
            return;
        }
        if (!isMobile(phone)) {
            Taro.showToast({
                title:"请输入正确手机号",
                icon:"none"
            })
            
            return;
        }
        if (smscode.length == 0) {
            Taro.showToast({
                title:"请输入验证码",
                icon:"none"
            })
            
            return;
        }
        if (!isClickedGetCheckCode) {
            Taro.showToast({
                title:"验证码已失效，请重新获取",
                icon:"none"
            })
            return;
        }
        ApiCommon.verifyCode({ mobile: phone, verifyCode: smscode, type: 2 }, {
            success: function (res) {
                Api.registerAndLogin({ openApiToken: getUrlParam('token'), mobile: phone }, {
                    success: function (res) {
                        let url = `mobilevalid?openId=${res.authorization}&clientId=${res.cid}`;
                        Taro.navigateTo({url});
                    }
                });
            }
        })
    }

    public protocolAction = ()=>{
        Taro.navigateTo({url:"registerprotocol"})
    }
    public privacyProAction = ()=>{
        Taro.navigateTo({url:'privacyagree'})
    }

    render() {
        return (
            <div className="wrapStyle">
                <div>
                    <Head title='登录' parent={this} isHideBack={true} />
                    <div className="formBody">
                        <div className="group_item">
                            <div className="title"><span>手</span><span>机</span><span>号</span></div>
                            <div className="input inputphone">
                                <input className='input-component' type="tel" placeholder="请输入手机号" onChange={(e) => this.onChange(e, 'phone')} />
                            </div>
                        </div>
                        <div className="group_item">
                            <div className="title">
                                <span>验</span>
                                <span>证</span>
                                <span>码</span>
                            </div>
                            <div className="input">
                                <input className='input-component' type="tel" placeholder="请输入验证码" maxLength={4} onChange={(e) => this.onChange(e, 'smscode')} />
                                <div className="smscodebody">
                                    <div className="line"></div>
                                    <div className="smscode" onClick={this.requestCode}>{this.state.getCodeText}</div>
                                </div>
                            </div>
                        </div>
                        <div className="message">请注意来自【工薪记】的短信验证码</div>
                        <div>
                            <div className="button" onClick={this.onSubmit}>登录</div>
                        </div>
                    </div>
                </div>
                <div className="bottomStyle" style={{marginTop:bottomBtnHeight}}>
                    <div className="bottomPhone">
                        手机号验证出现问题？<span className="contactCustomer" onClick={this.onCall}>点击联系客服</span>
                    </div>

                    <div className="bottomprotocol">
                        <span>已阅读并同意</span>
                        <span className="contactCustomer" onClick={this.protocolAction}>《用户注册协议》</span>
                        <span className="contactCustomer" onClick={this.privacyProAction}>《用户隐私政策》</span>
                    </div>
                </div>

            </div>
        )
    }
}