import React, { Component } from 'react';
import Header from '../../components/Header';
import style from './index.less';
import { Images } from '../../utils/images';
import Api from '../../Api/api';
import Toast from '../../components/Toast'
import { getUrlHash } from '../../utils/commonUtil';
let canFetch = true;
class SalaryList extends Component {

    state = {
        pageIndex: 1,
        pageSize: 10,
        data: [],
        isHasNextPage: true
    }

    renderStateBtn = (state) => {
        switch (state) {
            case 0:
                return <div className={style.stateDealBtn}>处理中</div>;
            case 1:
                return <div className={style.stateSucdessBtn}>成功</div>;
            case 2:
                return <div className={style.stateFailBtn}>失败</div>;
        }
    }

    renderMinuteOrPlus = (item) => {
        if (item.inOutType == 0) {
            return '+';
        } else {
            return '-';
        }
    }


    componentDidMount() {
        this.requestWithLoading();
        window.addEventListener('scroll', this.handleTouchEnd);
    }


    componentWillUnmount(){
        window.removeEventListener('scroll', this.handleTouchEnd);
    }

    requestWithLoading = () => {
        this.fetch(() => {
            window.scrollTo(0, 1);
            window.scrollTo(0, 0);
        });
    }

    fetch = (callback = function () { }) => {
        Toast.loading('加载中...');
        var that = this;
        const { pageIndex, pageSize } = this.state;
        Api.fetchBalanceList({ pageIndex, pageSize }, {
            success: function (res) {
                Toast.hide();
                // console.log(res);
                if (res.length == 0) { //无数据
                    that.setState({
                        data: [...that.state.data, ...res],
                        isHasNextPage: false,
                    });
                } else {
                    that.setState({
                        data: [...that.state.data, ...res],
                        isHasNextPage: true,
                        pageIndex: pageIndex + 1
                    }, () => {
                        canFetch = true;
                        callback();
                    });
                }
            },
            fail: function () {
                canFetch = true;
            }
        });
    }

    onDetail = (item) => {
        var urlHash = getUrlHash();
        this.props.history.push(`/balancedetail?${urlHash}&channelSeq=${item.channelSeq}&inOutType=${item.inOutType}`);
    };

    handleTouchStart=()=>{
    }

    handleTouchEnd = () => {
        const that = this;
        if (this.getScrollTop() + this.getClientHeight() >= this.getScrollHeight()) {
            if (this.state.isHasNextPage) {
                if (canFetch) {
                    canFetch = false;
                    that.fetch();
                }
            }
        }
    }
    //获取滚动条当前的位置 
    getScrollTop = () => {
        var scrollTop = 0;
        if (document.documentElement && document.documentElement.scrollTop) {
            scrollTop = document.documentElement.scrollTop;
        } else if (document.body) {
            scrollTop = document.body.scrollTop;
        }
        return scrollTop;
    }

    //获取当前可视范围的高度 
    getClientHeight = () => {
        var clientHeight = 0;
        if (document.body.clientHeight && document.documentElement.clientHeight) {
            clientHeight = Math.min(document.body.clientHeight, document.documentElement.clientHeight);
        } else {
            clientHeight = Math.max(document.body.clientHeight, document.documentElement.clientHeight);
        }
        return clientHeight;
    }

    //获取文档完整的高度 
    getScrollHeight = () => {
        return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        const { data } = this.state;
        return (
            <div className={style.container} >
                <Header title='明细' parent={this} isShowLine={false} />
                <div style={{ marginTop: '0.62rem' }} onTouchStart={this.handleTouchStart} onTouchEnd={this.handleTouchEnd} >
                    {data && data.length == 0 || data == null ? (
                        <div className={style.noContractWrap}>
                            <img src={Images.salaryNull} />
                            <div className={style.noContractText}>暂无明细</div>
                        </div>
                    ) :
                        data && data.map((item, index) => {
                            return (
                                <div className={style.itemWrap} key={index} onClick={() => this.onDetail(item)} >
                                    <div className={style.describeCostWrap}>
                                        <div className={style.describeText}>{item.businessType}</div>
                                        <div className={style.describeCost}>{this.renderMinuteOrPlus(item)}{item.amount}</div>
                                    </div>
                                    <div className={style.dateStateWrap}>
                                        <div className={style.dateText}>{item.createTime}</div>
                                        {this.renderStateBtn(item.status)}
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }
}
export default SalaryList;
