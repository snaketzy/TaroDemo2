
import React, { Component } from 'react';
import style from './index.less';
import Header from '../../components/Header';
import Toast from '../../components/Toast';
import Api from '../../Api/api';
import { getUrlHash, getUrlAllParam, ScalarHeight } from '../../utils/commonUtil';
import { SIGN_SUCCESS_PAGE } from "../../utils/constant";

export default class Contract extends Component {

    state = {
        signUrl: ''
    }

    componentDidMount() {
        this.getPersonStatus();
        localStorage.setItem('openId', getUrlAllParam().openId);
    }
    /**
     * 获取当前认证状态
     */
    getPersonStatus = () => {
        var that = this;
        Api.requestPersonStatus({
            success: function (data) {
                Toast.hide();
                if (data.contractSign == 0) {
                    Toast.loading('生成中...');
                    let successurl = SIGN_SUCCESS_PAGE + 'contractsuccess';
                    Api.getSignUrl({ positionId: data.positionId, cid: data.companyId,returnUrl:successurl}, {
                        success: function (res) {
                            Toast.hide();
                            if (res.signURL) {
                                that.setState({
                                    signUrl: res.signURL
                                });

                                let signUrl = res.signURL;
                                if (signUrl.indexOf('openapi.bestsign.info') != -1) {
                                    signUrl = signUrl.replace('openapi.bestsign.info', 'jdxcx.testweb.viphrm.com');
                                } else {
                                    if (signUrl.indexOf('openapi.bestsign.cn') != -1) {
                                        signUrl = signUrl.replace('openapi.bestsign.cn', 'jdxcx.apph5.viphrm.com');
                                    }
                                }
                                window.location.href = signUrl;


                            } else {
                                Toast.info('暂无合同');
                            }

                        },
                        fail: function (error) {
                            Toast.info('error:' + JSON.stringify(error))
                        }
                    });
                }
                else if (data.bindCard == 0) {
                    //绑卡
                    that.props.history.push(`/addcard?${getUrlHash()}&fromsource=1`)
                }
                else {
                    //主页
                    that.props.history.push(`/main?${getUrlHash()}`);
                }
            }
        });
    }

    render() {
        return null;
    }
}
