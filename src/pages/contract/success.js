import React, { Component } from 'react';
import style from './success.less';
import { Images } from '../../utils/images';
import Api from '../../Api/api';

let countdown = 1;
class ContractSuccess extends Component {

    state = {
        openId: '',
        signId: '',
        signStatus: '',
        contractType: ''
    }


    componentDidMount() {
        var that = this;
        that.settime();
    }

    /**
       * 获取当前认证状态
       */
    getPersonStatus = () => {
        var that = this;
        Api.requestPersonStatus({
            success: function (data) {
                let urlHash = localStorage.getItem('urlParas');
                if (data.bindCard == 0) {
                    window.location.hash = `/addcard?${urlHash}&fromsource=1`;
                }
                else {
                    window.location.hash = `/main?${urlHash}`;
                }
            }
        });
    }


    settime = () => {
        const that = this;
        if (countdown == 0) {
            // if (localStorage.getItem('urlParas')) {
            //     window.location.hash = `#/main?${localStorage.getItem('urlParas')}`;
            // }
            that.getPersonStatus();
        } else {
            countdown--;
            setTimeout(function () {
                that.settime()
            }, 1000)
        }
    }

    render() {

        return (
            <div className={style.container} style={{ height: window.screen.height }}>
                <div className={style.noContractWrap}>
                    <img src={Images.icon_success} />
                    <div className={style.noContractText}>签约成功</div>
                </div>
            </div>
        )
    }
}
export default ContractSuccess