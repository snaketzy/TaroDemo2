

import React, { Component } from 'react';
import style from './operatecomplete.less';
import Header from '../../components/Header';
import Alert from '../../components/Alert';
import { Images } from '../../utils/images';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlHash } from '../../utils/commonUtil';
import StepProcess from '../../components/Step';

export default class OperateComplete extends Component {
    state = {
        isShowTips: false,
    }

    onApplication=()=>{
        this.props.history.push(`/main?${getUrlHash()}`)
    }

    render() {
        const { isShowTips } = this.state;
        return (
            <div className={style.container} style={{height:document.documentElement.clientHeight}} >
                <Header title='操作完成' isShowLine={false} parent={this} goBack={this.close} />
                <div className={style.stepWrap}>
                    <StepProcess step={isShowTips === true ? { currentIndex: 3 } : { currentIndex: 4 }} />
                </div>
                <div className={style.nocardList}>
                    <img src={Images.icon_success} />
                    <span>操作完成</span>
                    <div className={style.describe}>您的银行卡已经设置成功，您的佣金会发放到您设置的银行卡中，请您留意查看！</div>
                    <div className={style.btn} onClick={this.onApplication}>进入应用</div>
                </div>
            </div>

        )
    }
}
