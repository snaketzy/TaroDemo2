import React from 'react';
import style from './settingpwdinput.less';
import Api from '../../Api/paypwdApi';
import BaseComponent from '../../router/basePage'
import Toast from '../../components/Toast'
import { getUrlAllParam } from '../../utils/commonUtil'

export default class SettingPwdInput extends BaseComponent {
    constructor(props, context) {
        super(props, context);

        this.state = {
            actionStyle: 1, //1第一次输入 2第二次输入
            submitClick: false, //提交按钮控制
            inputList: ['', '', '', '', '', ''],
            largePwd: '',
            pwd: '',
            storePwd: '',
            type: '',
            smscode: ''
        }
    }
    componentDidMount() {
        //actionStyle //1设置支付密码第一次输入密码，2设置支付密码第二次输入密码确认
        //1:设置支付密码，2：忘记支付密码 3修改支付密码
        const { actionStyle, type, smscode } = getUrlAllParam();
        this.setState({
            actionStyle,
            type,
            smscode
        },()=>{
            this.refs.largeInput.focus();
        })


    }

    dealPwd = (password) => {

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

            //console.log('pwd' + this.state.pwd);
            //console.log('pwd' + JSON.stringify(this.state.inputList));

            if (this.state.pwd.length == 6) {
                this.setState({
                    submitClick: true,
                });
                if(this.state.actionStyle == 1){
                    this.onSubmit();
                }
            } else {
                this.setState({
                    submitClick: false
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
    onKeyDown = (e, key) => {
        //console.log(e.keyCode);

        if (e.keyCode == 8) {
            let password = this.state.pwd;
            password = password.substr(0, password.length - 1);
            this.dealPwd(password);
        }
    }
    inputCoverClick = () => {
        this.refs.largeInput.focus();

    }
    onSubmit = () => {
        const { actionStyle, type, smscode,submitClick } = this.state;

        let that = this;
        if (actionStyle == 1) {
            let storePwd = this.state.pwd;
            this.setState({
                actionStyle: 2,
                submitClick: false,
                inputList: ['', '', '', '', '', ''],
                largePwd: '',
                pwd: '',
                storePwd: storePwd
            }, () => {
                this.refs.largeInput.focus();
            })
        }
        if (actionStyle == 2) {

            if (!submitClick) {
                return;
            }
            if (this.state.pwd != this.state.storePwd) {
                Toast.info('两次密码输入不一致');
                this.refs.largeInput.focus();
                return;
            }

            if (type == 3) {
                //修改支付密码
                Toast.loading('提交中...');
                Api.updatePayPwd({ password: this.state.storePwd }, {
                    success: function (res) {
                        Toast.info('修改支付密码成功', 3000, () => {
                            that.msReplace(`/main?${that.urlHash()}`);
                        });
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })

            } else {

                //type 1:设置 2：忘记支付密码
                Toast.loading('提交中...');
                Api.settingPayPwd({ password: this.state.storePwd, type: type, smsCode: smscode }, {
                    success: function (res) {

                        let msg = ''
                        if (type == 2) {
                            msg = '找回密码成功';
                        }else{
                            msg = '设置密码成功';
                        }

                        Toast.info(msg, 3000, () => {
                            that.msReplace(`/main?${that.urlHash()}`);
                        });
                    },
                    fail: function (res) {
                        Toast.info(res.msg);
                    }
                })

            }
        }
    }

    goBack = () => {
        //this.msPop('/forgetpwdmain');
        this.msPopWithIndex(-2);
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        const { inputList, largePwd, actionStyle, type } = this.state;

        let warntitle = '';
        let title = '';

        if (type == 1) {
            title = '设置支付密码';
        }
        if (type == 2) {
            title = '忘记支付密码';
        }
        if (type == 3) {
            title = '修改支付密码';
        }

        if (actionStyle == 2) {
            warntitle = "请再次输入6位支付密码";
        } else {
            warntitle = "请输入6位支付密码";
        }

        return (
            <div className={style.main}>
                {
                    this.loadHead(title)
                }
                <div className={style.container}>
                    <div className={style.title}>{warntitle}</div>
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
                    {
                        actionStyle == 2 && (
                            <div>
                                <div style={{ opacity: this.state.submitClick == true ? '1' : '0.2' }} className={style.button} onClick={this.onSubmit}>提交</div>
                            </div>
                        )
                    }

                </div>

            </div>
        )
    }

}
