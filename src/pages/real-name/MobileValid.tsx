import React, { Component, PropsWithChildren } from 'react';
import Head from '../../components/Header'
import Toast from '../../components/Toast'
import * as ApiCommon from "../../services/common";
import * as Api from "../../services/realname";
import { getUrlHash, getUrlAllParam, mobileSecret, isMobile } from '../../utils/tools';
import Taro from '@tarojs/taro';
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';
import './MobileValid.less';

let setTimeoutFun;

let countdown = 60;

interface OwnState {
    [x:string]: any;
    phone:string;
    smscode: string;
    getCodeText: string;
    /**验证码按钮是否可以点击 */
    isSmsCodeClick: boolean;
    /**是否点击过获取验证码按钮 false未点击过 true已经点击过 */
    isClickedGetCheckCode: boolean;
    /**1验证手机号  2 换绑手机号 */
    pageType: number;
    data: any;
}

@connect(({ appState ,realNameState }: ApplicationState) => {
    return ({
      appState,
      realNameState
    })
  })

export default class mobileValidPage extends Component<PropsWithChildren, OwnState> {
    constructor(props) {
        super(props);
        this.state = {
            phone: '',
            smscode: '',
            getCodeText: '获取验证码',
            isSmsCodeClick: true, 
            pageType: 1, 
            companyId: '',
            data: {},
            isClickedGetCheckCode: false
        }
    }

    componentDidMount() {
        localStorage.setItem('time', '');
        localStorage.setItem('selectDate', '');
        localStorage.setItem('selectDateWithoutText', '');
        localStorage.setItem('openId', getUrlAllParam()!.openId);
        localStorage.setItem('clientId', getUrlAllParam()!.clientId);
        localStorage.setItem('urlParas', getUrlHash());
        localStorage.setItem('state','');
        this.getPersonStatus();
        this.getColorConfig();// 获取颜色配置
    }

    // 获取颜色配置
    getColorConfig = () => {
        const that = this;
        Api.colorConfig({}, {
            success: function (res) {
                that.props.dispatch({
                    type: 'appState/updateState',
                    payload: {
                        themeConfig: res
                    }
                  })
            }
        });
    }

    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 60;
    }

    navigateTo = (data) => {
        var urlHash = getUrlHash();
        if (data.register == 0) { 
            //是否注册：1、已注册；0、未注册
            this.setState({
                phone: data.mobilePhone,
                data: data
            });
            return;
        }
        if (data.identityStatus == 0) {
            // 去实名 二要素加身份证上传
            Taro.navigateTo({url:`realname?${urlHash}`})
            return;
        }
        if (data.identityStatus == 1) {
            //单独上传身份证
            Taro.navigateTo({url:`idcardrealname?${urlHash}&name=${data.realName}`})
            return;
        }
        if (data.contractSign == 0) {
            //去签约
            Taro.navigateTo({url:`sign?${urlHash}`})
            return;
        }
        if (data.bindCard == 0) {
            //绑卡
            Taro.navigateTo({url:`addcard?${urlHash}&fromsource=1`})
            return;
        }
        Taro.navigateTo({url:`main?${urlHash}`});
    };

    /**
    * 获取当前认证状态
    */
    getPersonStatus = () => {
        var that = this;
        ApiCommon.requestPersonStatus({
            success: function (data) {
                localStorage.setItem('companyId', data.companyId);
                that.navigateTo(data);
            }
        });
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
                ApiCommon.getCheckCode({ mobile: phone }, {
                    success: function (res) {
                        Toast.info('验证码发送成功');
                        that.setState({
                            isClickedGetCheckCode: true
                        });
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
        ApiCommon.verifyCode({ mobile: phone, verifyCode: smscode, type: 2 }, {
            success: function (res) {
                // 通知后台手机号验证成功
                Api.login({ cid: data.companyId, mobile: phone }, {
                    success: function () {
                        that.navigateTo({ ...data, register: 1 });
                    }
                });
            }
        })

    }

    onCall = () => {
        window.location.href = `tel:4008209911`;
    }

    render() {
        return (
            <div className='mobile-valid'>
                <div className="wrapStyle">
                    <div>
                        <Head title='手机号验证1' parent={this} isHideBack={true}/>
                        <div className="formBody">
                            <div className="group_item">
                                <div className="title"><span>手</span><span>机</span><span>号</span></div>
                                <div className="input inputphone">
                                    <input className='input-component' type="text" placeholder="请输入手机号" disabled value={mobileSecret(this.state.phone)} onChange={(e) => this.onChange(e, 'phone')} />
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
                                <div className="button" data-value="下一步" onClick={this.onSubmit}>下一步</div>
                            </div>
                        </div>
                    </div>
                    <div className="bottomStyle">手机号验证出现问题？<span className="contactCustomer" onClick={this.onCall}>点击联系客服</span></div>
                </div>
            </div>
        )
    }
}