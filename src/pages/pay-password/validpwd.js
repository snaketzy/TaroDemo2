import React from 'react';
import style from './validpwd.less';
import BaseComponent from '../../router/basePage'
import Api from '../../Api/paypwdApi';
import Toast from '../../components/Toast'


export default class ForgetPwdMain extends BaseComponent {
    constructor(props, context) {
        super(props, context);

        this.state = {
            submitClick: false, //提交按钮控制
            inputList: ['', '', '', '', '', ''],
            largePwd: '',
            pwd: ''
        }


    }
    componentDidMount() {
        this.refs.largeInput.focus();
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
        console.log(e.keyCode);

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
        const {submitClick} = this.state;
        if (!submitClick) {
            return false;
        }

        let that = this;
        let urlhash = this.urlHash();
        Toast.loading();
        Api.validPayPwd({ password: this.state.pwd }, {
            success: function (res) {
                Toast.hide();
                that.msPush(`/settingpwdinput?${urlhash}&actionStyle=1&type=3`);

            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        })
    }
    render() {
        document.body.style.backgroundColor = '#fff';
        const { inputList, largePwd} = this.state;

        return (
            <div className={style.main}>
                {
                    this.loadHead('验证支付密码')
                }
                <div className={style.container}>
                    <div className={style.title}>请输入6位原支付密码</div>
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

                    <div>
                        <div style={{ opacity: this.state.submitClick == true ? '1' : '0.2' }} className={style.button} onClick={this.onSubmit}>提交</div>
                    </div>
                </div>

            </div>
        )
    }
}