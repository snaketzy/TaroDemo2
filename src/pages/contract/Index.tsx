
import React, { Component,PropsWithChildren } from 'react';
import Taro from '@tarojs/taro';
import * as Api from "../../services/contract";
import * as ApiCommon from "../../services/common";
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';
import { getUrlHash, getUrlAllParam } from '../../utils/tools';
import { SIGN_SUCCESS_PAGE } from "../../common/constants";


interface OwnState {
    [x:string]: any;
    signUrl: string;
}

@connect(({ appState ,realNameState }: ApplicationState) => {
    return ({
      appState,
      realNameState
    })
  })

/**合同签约 */
export default class Contract extends Component<PropsWithChildren,OwnState> {
    constructor(props){
        super(props);
        this.state = {
            signUrl: ''
        }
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
        ApiCommon.requestPersonStatus({
            success: function (data) {
                if (data.contractSign == 0) {
                    Taro.showToast({title:"生成中..."})
                    let successurl = SIGN_SUCCESS_PAGE + 'contractsuccess';
                    Api.getSignUrl({ positionId: data.positionId, cid: data.companyId,returnUrl:successurl}, {
                        success: function (res) {
                            Taro.hideToast();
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
                                Taro.showToast({title: "暂无合同"})
                            }

                        }
                    });
                }
                else if (data.bindCard == 0) {
                    //绑卡
                    Taro.navigateTo({ url: `addcard?${getUrlHash()}&fromsource=1`})
                }
                else {
                    //主页
                    Taro.navigateTo({ url: `/main?${getUrlHash()}`});
                }
            }
        });
    }

    render() {
        return null;
    }
}
