
import React, { Component } from 'react';
import style from './index.less';
import Header from '../../components/Header';
// import StepProcess from '../../components/Step';
import Toast from '../../components/Toast';
import Api from '../../Api/api';
import { getUrlHash,getUrlAllParam,ScalarHeight } from '../../utils/commonUtil';

export default class Contract extends Component {

    state = {
        signUrl: ''
    }

    componentDidMount() {
        this.getPersonStatus();
        localStorage.setItem('openId',getUrlAllParam().openId);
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
                    //去签约
                    let headheight = ScalarHeight(46);
                    document.getElementById("myframe").height = window.innerHeight - headheight;
                    document.getElementById("myframe").width = document.body.clientWidth;
                    Toast.loading('生成中...');
                    Api.getSignUrl({ positionId: data.positionId, cid: data.companyId }, {
                        success: function (res) {
                            Toast.hide();
                            if (res.signURL) {
                                that.setState({
                                    signUrl: res.signURL
                                });

                            } else {
                                Toast.info('暂无合同');
                            }

                        },
                        fail: function (error) {
                            Toast.info('error:' + JSON.stringify(error))
                        }
                    });
                } else{
                    //去绑卡
                    that.props.history.push(`/main?${getUrlHash()}`);
                }
            }
        });
    }

    fatherFunction = () => {
        this.props.history.push(`/bindbank?${getUrlHash()}`);
    }

    render() {
        let { signUrl } = this.state;

        console.log(signUrl);
        if(signUrl.indexOf('openapi.bestsign.info') != -1){
            signUrl = signUrl.replace('openapi.bestsign.info','jdxcx.testweb.viphrm.com');
        }else{
            if(signUrl.indexOf('openapi.bestsign.cn') != -1){
                signUrl = signUrl.replace('openapi.bestsign.cn','jdxcx.testweb.viphrm.com');
            }
        }
        console.log(signUrl);



        return (
            <div>
                <Header title='电子签约' parent={this} />
                {/* <div className={style.stepWrap} >
                    <StepProcess step={{ currentIndex: 2 }} />
                </div> */}
                <iframe id='myframe' src={signUrl} frameBorder={0} scrolling="auto"  style={{ marginTop: '0.92rem' }} ></iframe>
            </div>
        );
    }
}
