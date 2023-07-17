import React, { Component } from 'react';
import style from './contractlist.less';
import Header from '../../components/Header';
import Toast from '../../components/Toast';
import Api from '../../Api/api';
import { getUrlHash, getUrlAllParam } from '../../utils/commonUtil';
import { Images } from '../../utils/images';

class ContractStateList extends Component {
    state = {
        signState: '',
        openId: '',
        data: null
    }

    // 获取合同列表
    getContractList = () => {
        var that = this;
        Api.getContractDetail({}, {
            success: function (response) {
                that.setState({
                    data: response
                });
            }
        });
    }

    componentDidMount() {
        this.getContractList();
    }

    renderContractStatus = (item) => {
        switch (item.signStatus) {
            case '1':
                return <div className={style.stateWillSignBtn}>待签</div>
            case '2':
                return (<div className={style.endDateWrap}>
                    <div className={style.endDate}>{item.expireDay == '0' ? '已到期' : item.expireDay + '天后到期'}</div>
                    <div className={style.stateHasSignBtn}>已签</div>
                </div>)
            case '3':
                return <div className={style.stateHasSignBtn}>已签</div>
            case '4':
                return <div className={style.stateEndSignBtn}>已截止</div>
        }
    };

    onDetail = (item) => {
        if (item.signStatus == '4') {// 已经截止不允许看
            return;
        }
        var urlHash = getUrlHash();
        this.props.history.push(`/contractdetail?${urlHash}&item=${JSON.stringify(item)}`);
    }



    onPromptMsg = (item) => {
        var urlHash = getUrlHash();
        this.props.history.push(`/contractagreement?${urlHash}&companyDesc=${item.companyDesc}`);
    }

    renderText = (item) => {
        if (item.signStatus == '4' || item.signStatus == '1') {// 已截止的
            return '合同签订截止日期';
        } else {
            return '合同签订日期';
        }
    }

    renderSignTime = (item) => {
        if (item.signStatus == '4' || item.signStatus == '1') {// 已截止的
            return item.lastSigningTime;
        } else {
            return item.signTime;
        }
    }

    render() {
        const { data } = this.state;
        if (data && data.records && data.records.length == 0) {
            document.body.style.backgroundColor = '#fff';
        } else {
            document.body.style.backgroundColor = '#f0f0f0';
        }
        return (
            <div className={style.container}>
                <Header title={getUrlAllParam().signTitle || ''} parent={this} isShowLine={false} />
                {data && data.records && data.records.length == 0 ? (
                    <div className={style.noContractWrap}>
                        <img src={Images.noContract} />
                        <div className={style.noContractText}>暂无合同数据</div>
                    </div>
                ) : data && data.records && data.records.map((item, index) => {
                    return (
                        <div key={index} className={style.listItemWrap}>
                            <div className={style.topStyle}>
                                <span className={style.titleText}>{item.contractTitle}</span>
                                {this.renderContractStatus(item)}
                            </div>
                            <div className={style.bodyStyle} onClick={() => this.onDetail(item)}>
                                <div className={style.contractInfo}>
                                    <div className={style.itemWrap}>
                                        <div className={style.titleText}>{this.renderText(item)}</div>
                                        {item.signStatus != '4' ? <div className={style.titleText}>合同有效期</div> : ''}
                                        <div className={style.titleText}>合同编号</div>
                                    </div>
                                    <div className={style.itemWrap}>
                                        {/* <div className={style.valueText}>{item.lastSigningTime}</div> */}
                                        <div className={style.valueText}>{this.renderSignTime(item)}</div>
                                        {item.signStatus != '4' ? <div className={style.valueText}>请查看合同详情</div> : ''}
                                        <div className={style.valueText}>{item.contractCode}</div>
                                    </div>
                                </div>
                                {item.signStatus == '4' ? '' : <img style={{ width: '0.4rem', height: '0.4rem' }} src={Images.right_direction} />}
                            </div>
                            <div className={style.line}></div>
                            <div className={style.bottomStyle} onClick={() => this.onPromptMsg(item)}>{item.promptMsg}</div>
                        </div>
                    )
                })}
            </div>

        )
    }
}

export default ContractStateList;