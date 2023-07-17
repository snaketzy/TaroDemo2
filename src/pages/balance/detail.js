import React, { Component } from 'react';
import Header from '../../components/Header';
import style from './detail.less';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlAllParam } from '../../utils/commonUtil';

class SalaryDetail extends Component {

    state = {
        data: {}
    }

    componentDidMount() {
        this.fetch()
    }

    fetch = () => {
        if (getUrlAllParam().channelSeq != undefined && getUrlAllParam().inOutType != undefined) {
            Toast.loading('加载中...');
            var that = this;
            Api.fetchBalanceDetail({ channelSeq: getUrlAllParam().channelSeq, inOutType: getUrlAllParam().inOutType,openId:getUrlAllParam().openId }, {
                success: function (res) {
                    // console.log(res);
                    Toast.hide();
                    that.setState({
                        data: res,
                    });
                }
            });
        }
    }

    renderPayState = (data) => {
        switch (data.status) {
            case 0:
                return <div className={style.stateDealBtn}>处理中</div>;
            case 1:
                return <div className={style.stateSucdessBtn}>交易成功</div>;
            case 2:
                return <div className={style.stateFailBtn}>
                    交易失败
                    {data.remark2 && <div style={{ marginTop: '0.15rem',fontSize: '0.24rem' }}>{data.remark2}</div>}
                </div>;
        }
    };

    render() {
        const { data } = this.state;
        return (
            <div className={style.container}>
                <Header title='详情' parent={this} isShowLine={false} />
                <div className={style.costStateWrap} style={{ marginTop: '0.92rem' }}>
                    <div className={style.cost}>{data && data.inOutType == '0' ? '+' : '-'}{data && data.amount}</div>
                    {this.renderPayState(data)}
                </div>
                <div className={style.tradeInfoWrap}>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>支付方式</div>
                        <div className={style.itemValue}>{data && data.payType}</div>
                    </div>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>支付明细</div>
                        <div className={style.itemValue}>{data && data.amount}</div>
                    </div>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>账单类型</div>
                        <div className={style.itemValue}>{data && data.billType}</div>
                    </div>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>交易摘要</div>
                        <div className={style.itemValue}>{data && data.remark}</div>
                    </div>
                    <div className={style.line}></div>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>创建时间</div>
                        <div className={style.itemValue}>{data && data.createTime}</div>
                    </div>
                    <div className={style.tradeInfoItem}>
                        <div className={style.itemTitle}>流水编号</div>
                        <div className={style.itemValue}>{data && data.channelSeq}</div>
                    </div>
                </div>
            </div>
        )
    }
}

export default SalaryDetail;
