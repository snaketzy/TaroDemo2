import React, { Component } from 'react';
import style from './mobileValid.less';
import { Images } from '../../utils/images';
import Head from '../../components/Header'
import Toast from '../../components/Toast'
import Api from '../../Api/api';
import { getUrlHash, getUrlAllParam, mobileSecret } from '../../utils/commonUtil';
import { isMobile } from '../../utils/regexValid'

let setTimeoutFun;

let countdown = 60;

export default class mobileValidPage extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            phone: '',
            smscode: '',
            getCodeText: '获取验证码',
            isSmsCodeClick: true, //验证码按钮是否可以点击
            pageType: 1, //1验证手机号  2 换绑手机号
            companyId: '',
            data: {},
            isClickedGetCheckCode: false, // 是否点击过获取验证码按钮 false未点击过 true已经点击过
        }
    }

    componentDidMount() {
        localStorage.setItem('time', '');
        localStorage.setItem('selectDate', '');
        localStorage.setItem('selectDateWithoutText', '');
        localStorage.setItem('openId', getUrlAllParam().openId);
        localStorage.setItem('clientId', getUrlAllParam().clientId);
        localStorage.setItem('urlParas', getUrlHash());
        localStorage.setItem('state','');
        this.getPersonStatus();
        this.getColorConfig();// 获取颜色配置
    }

    // 获取颜色配置
    getColorConfig = () => {
        Api.colorConfig({}, {
            success: function (res) {
                localStorage.removeItem('themeConfig');
                localStorage.setItem('themeConfig', JSON.stringify(res));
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
            this.props.history.push(`/realname?${urlHash}`);
            return;
        }
        if (data.identityStatus == 1) {
            //单独上传身份证
            this.props.history.push(`/idcardrealname?${urlHash}&name=${data.realName}`)
            return;
        }
        if (data.contractSign == 0) {
            //去签约
            this.props.history.push(`/sign?${urlHash}`);
            return;
        }
        if (data.bindCard == 0) {
            //绑卡
            this.props.history.push(`/addcard?${urlHash}&fromsource=1`)
            return;
        }
        this.props.history.push(`/main?${urlHash}`);
    };

    /**
    * 获取当前认证状态
    */
    getPersonStatus = () => {
        var that = this;
        Api.requestPersonStatus({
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
                Api.getCheckCode({ mobile: phone }, {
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
                // 通知后台手机号验证成功
                Api.login({ cid: data.companyId, mobile: phone }, {
                    success: function () {
                        Toast.hide();
                        that.navigateTo({ ...data, register: 1 });
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                });
            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        })

    }

    onCall = () => {
        window.location.href = `tel:4008209911`;
    }


    render() {
        return (
            <div className={style.wrapStyle}>
                <div>
                    <Head title='手机号验证1' parent={this} isHideBack={true}/>
                    {/* {
                        (this.state.pageType == 1) && (
                            <div className={style.topTitleContainer}>
                                <div className={style.topTitle}> <img src={Images.icon_tanhao} />为了保障您的收入及时发放，需要再次验证您的信息</div>
                            </div>
                        )
                    }
                    {
                        (this.state.pageType == 2) && (
                            <div className={style.topInfo}>
                                <div className={style.infoWrap}>
                                    <img src={Images.icon_info} className={style.iconInfo} />
                                    您正在修改账号158*****759的绑定手机，请填写完整手机号码并输入短信验证码，验证通过后账号158*****759的绑定手机将变更为您当前使用的手机号码
                            </div>
                            </div>
                        )
                    } */}

                    <div className={style.formBody}>
                        <div className={style.group_item}>
                            <div className={style.title}><span>手</span><span>机</span><span>号</span></div>
                            <div className={`${style.input} ${style.inputphone}`}>
                                <input type="text" placeholder="请输入手机号" disabled value={mobileSecret(this.state.phone)} onChange={(e) => this.onChange(e, 'phone')} />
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
                            <div className={style.button} value="下一步" onClick={this.onSubmit}>下一步</div>
                        </div>
                    </div>
                </div>
                <div className={style.bottomStyle}>手机号验证出现问题？<span className={style.contactCustomer} onClick={this.onCall}>点击联系客服</span></div>
            </div>
        )
    }
}