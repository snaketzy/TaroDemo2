import React from 'react';
import style from './changeMobile.less';
import { getUrlHash, mobileSecret, getUrlAllParam } from '../../utils/commonUtil'
import Head from '../../components/Header'
import StepProcessNew from '../../components/Step/stepNew'
import Toast from '../../components/Toast'
import { isMobile } from '../../utils/regexValid'
import Api from '../../Api/api';

let setTimeoutFun;
let countdown = 60;

/**
 * 修改手机号 
 */
export default class ChangeMobile extends React.Component {

    constructor(props, context) {
        super(props, context);
        this.state = {
            mobile: '',
            smscode: '',
            step: 0,
            headTitle: '',
            getCodeText: '获取验证码',
            submitClick: false //提交按钮控制

        }
        this.isClickedGetCheckCode = false;// 是否点击过获取验证码按钮 false未点击过 true已经点击过
        this.isSmsCodeClick = true; //验证码按钮是否可以点击
    }

    //进入绑定新手机号页面数据重置
    step2InitData = () => {
        clearTimeout(setTimeoutFun);
        countdown = 60;
        this.isClickedGetCheckCode = false;
        this.isSmsCodeClick = true;
        this.setState(
            {
                mobile: '',
                smscode: '',
                step: 2,
                headTitle: '验证新手机号',
                getCodeText: '获取验证码',
                submitClick: false
            });



    }

    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        countdown = 60;
    }

    componentDidMount() {
        const { mobile, step } = getUrlAllParam();
        let headTitle = '';
        if (step == 1) {
            headTitle = '验证原手机号'
        }
        if (step == 0) {
            headTitle = '手机绑定'
        }
        this.setState({
            mobile,
            step,
            headTitle
        })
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
    //获取验证码 校验手机号码
    requestCode = () => {
        const { mobile, step } = this.state;
        var that = this;
        if (isMobile(mobile)) {
            if (this.isSmsCodeClick) {
                this.settime();
                Api.getCheckCode({ mobile: mobile, type: 9 }, {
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
    //按钮点击事件
    onSubmit = () => {
        const { step, mobile, smscode } = this.state;
        let that = this;
        if (step == 0) {
            var urlHash = getUrlHash();
            //push 同一个页面不起作用
            this.props.history.replace(`/changeMobile?${urlHash}&mobile=${mobile}&step=1`);
            
        }
        if (step == 1) {
            if (this.validInput()) {
                Toast.loading('提交中...');
                Api.verifyCode({ mobile: mobile, verifyCode: smscode, type: 9 }, {
                    success: function (res) {
                        //原来手机号校验成功
                        Toast.hide();
                        that.step2InitData();
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })

            }
        }
        if (step == 2) {
            if (this.validInput()) {
                Toast.loading('提交中...');
                Api.changeMobile({ mobile: mobile, verifyCode: smscode }, {
                    success: function (res) {
                        Toast.hide();
                        Toast.info('换绑成功！', 2000, () => {
                            let urlHash = getUrlHash();
                            that.props.history.replace(`/main?${urlHash}`);

                        })
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })
            }
        }
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        return (
            <div className={style.main}>
                <Head title={this.state.headTitle} parent={this} isShowLine={false} />
                {
                    (this.state.step == 0) && (
                        <div className={style.step0Container}>
                            <div className={style.topContent}>
                                <span>您现在绑定的手机号码</span>
                                <span>{this.state.mobile && mobileSecret(this.state.mobile)}</span>
                            </div>
                            <div className={style.button} value="换绑手机号" onClick={this.onSubmit}>换绑手机号</div>
                        </div>
                    )
                }
                {
                    (this.state.step == 1 || this.state.step == 2) && (
                        <div className={style.step1Container}>
                            <StepProcessNew step={{ currentIndex: this.state.step }} />
                            {
                                this.state.step == 2 && (<div className={style.header}><div className={style.content}>更换手机号，下次登录可使用新手机号登录</div></div>)
                            }
                            {
                                this.state.step == 1 ? (
                                    <div className={style.gropItem} style={{ marginTop: '1rem' }}>
                                        <div className={style.title}>
                                            {this.state.mobile && mobileSecret(this.state.mobile)}
                                        </div>
                                    </div>
                                ) : (
                                            <div className={style.gropItem} style={{ marginTop: '0.2rem' }}>
                                                <div className={style.input}>
                                                    <input type="number" placeholder="请输入您要绑定的手机号码" onChange={(e) => this.onChange(e, 'mobile')} />
                                                </div>
                                            </div>

                                    )
                            }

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
                                <div style={{ opacity: this.state.submitClick == true ? '1' : '0.2' }} className={style.button} onClick={this.onSubmit}>{this.state.step == 1 ? '验证' : '完成'}</div>
                            </div>
                        </div>

                    )


                }


            </div>
        )
    }
}