import React, { Component } from 'react';
import style from './successcontract.less';
import { Images } from '../../utils/images';

let countdown = 1;
class ContractSystemSuccess extends Component {

    componentDidMount() {
        this.settime();
    }
    settime = () => {
        const that = this;
        if (countdown == 0) {
            if (localStorage.getItem('urlParas')) {
                window.location.hash = `#/main?${localStorage.getItem('urlParas')}`;
            }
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
export default ContractSystemSuccess