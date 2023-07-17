import React, { Component } from 'react';
import style from './contractdetail.less';
import Header from '../../components/Header';
import Toast from '../../components/Toast';
import Api from '../../Api/api';
import { getUrlAllParam, ScalarHeight } from '../../utils/commonUtil';
import { SIGN_SUCCESS_PAGE } from "../../utils/constant";

export default class ContractDetail extends Component {

    state = {
        signUrl: '',
        statusView: {}
    }

    fetch = () => {
        var that = this;
        var item = getUrlAllParam().item;
        if (item == undefined) {
            return;
        }
        var data = JSON.parse(item);
        var url = '';
        var signId = '';
        var method = '';
        let companyId = '';
        let returnUrl = '';
        if (data.signStatus == '1') {
            url = 'waitsign'; //待签约
            signId = data.signId;
            method = 'post';
            companyId = localStorage.getItem('companyId');
            returnUrl = SIGN_SUCCESS_PAGE + 'contractsystemsuccess';
        } else {
            url = 'sign'; //已签约
            signId = data.contractCode;
            method = 'get'
        }
        // 获取要要跳转的url
        Api.getContractDetailUrl({ url, signId, method, companyId,returnUrl}, {
            success: function (response) {
                if (data.signStatus == '1') {
                    let signUrl = that.exchangeSignUrl(response);
                    window.location.href = signUrl;

                } else {
                    let headheight = ScalarHeight(46);
                    document.getElementById("myframe").height = window.innerHeight - headheight;
                    document.getElementById("myframe").width = document.body.clientWidth;
                    that.showDivStatus(data.signStatus, data.expireDay)
                    that.setState({
                        signUrl: response
                    });
                }
            }
        });
    }

    showDivStatus = (type, expireDay) => {
        let status = parseInt(type);
        if (status == 2) {
            //即将到期 状态
            let title = null;
            if (parseInt(expireDay) > 0) {
                title = '您的合同还有' + expireDay + '天就到期了，请留意续签。';
            } else {
                title = '您的合同今天到期，请留意续签';
            }
            this.setState({
                statusView: {
                    title: title,
                    backColor: '#FF9451',
                    textColor: '#FFFFFF',
                    isShow: '1'
                }
            });
        }
        if (status == 4) {
            //已截止 状态
            this.setState({
                statusView: {
                    title: '签署日期已截止，您无法再进行签署。',
                    backColor: '#FF7651',
                    textColor: '#FFFFFF',
                    isShow: '1'
                }
            });
        }
        if (status == 5) {
            //已到期 状态
            this.setState({
                statusView: {
                    title: '您的合同已到期，感谢您的使用。',
                    backColor: '#47C978',
                    textColor: '#FFFFFF',
                    isShow: '1'
                }
            });
        }
    }

    componentDidMount() {
        this.fetch();
    }

    exchangeSignUrl = (signUrl) => {
        //https://t.bestsign.info/cycQ/4z3d/eEr8     //https://jdxcx.testweb.viphrm.com
        //t.bestsign.cn
        if (signUrl.indexOf('openapi.bestsign.info') != -1) {
            signUrl = signUrl.replace('openapi.bestsign.info', 'jdxcx.testweb.viphrm.com');
        } else {
            if (signUrl.indexOf('openapi.bestsign.cn') != -1) {
                signUrl = signUrl.replace('openapi.bestsign.cn', 'jdxcx.apph5.viphrm.com');
            }
        }
        return signUrl;
    }

    render() {
        let { signUrl, statusView } = this.state;
        var item = getUrlAllParam().item;
        let data = null;
        if(item){
             data = JSON.parse(item);
        }
       
        signUrl = this.exchangeSignUrl(signUrl);
        return data && data.signStatus == '1' ? null : (

            <div>
                <Header title={item != undefined ? JSON.parse(item).contractTitle : ''} parent={this} />
                {
                    statusView.isShow == 1 ? <div style={{ backgroundColor: statusView.backColor, color: statusView.textColor }} className={style.statusViewStyle}>{statusView.title}</div> : null
                }
                <iframe id='myframe' src={signUrl} frameBorder={0} style={{ marginTop: '0.92rem' }}></iframe>
            </div>
        )
    }
}