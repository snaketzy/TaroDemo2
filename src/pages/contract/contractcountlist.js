
import React, { Component } from 'react';
import style from './contractcountlist.less';
import Header from '../../components/Header';
import Toast from '../../components/Toast';
import Api from '../../Api/api';
import { getUrlHash } from '../../utils/commonUtil';
import { Images } from '../../utils/images';

class ContractCountList extends Component {

    state = {
        openId: '',
        waiteSign: '',
        soonExpire: '',
        hasSign: '',
        hasEnd: '',
        hasExpire: '',
        promptWaiteSign: ''
    }

    toHasSign = (signState, signTitle) => {
        var urlHash = getUrlHash();
        this.props.history.push(`/contractlist?${urlHash}&signState=${signState}&signTitle=${signTitle}`);
    }


    fetchList = () => {
        var that = this;
        Api.getContractCountList({}, {
            success: function (response) {
                const data = response;
                that.setState({
                    waiteSign: data && data.waiteSign,
                    soonExpire: data && data.soonExpire,
                    hasSign: data && data.hasSign,
                    hasEnd: data && data.hasEnd,
                    hasExpire: data && data.hasExpire,
                    promptWaiteSign: data && data.promptWaiteSign
                });
            }
        });
    }

    componentDidMount() {
        console.log('ContractCountList');
        this.fetchList();
    }

    render() {
        document.body.style.backgroundColor='#f0f0f0';
        const { waiteSign, soonExpire, hasSign, hasEnd, hasExpire, promptWaiteSign } = this.state;
        return (
            <div className={style.container}>
                <Header title='电子签约' parent={this} isShowLine={false}/>
                <div className={style.topCardList}>
                    <div className={style.cardItem} onClick={() => this.toHasSign(1, '待签署')}>
                        <div className={style.title}>待我签署</div>
                        <div className={style.num}>{waiteSign || 0}</div>
                        {
                            promptWaiteSign > 0?(<div className={style.willEnd}>{promptWaiteSign}份合同即将截止签约</div>):null
                        }
                    </div>
                    <div className={style.cardItem} onClick={() => this.toHasSign(2, '即将到期')}>
                        <div className={style.title}>即将到期</div>
                        <div className={style.num}>{soonExpire || 0}</div>
                    </div>
                </div>
                <div className={style.bottomCardList}>
                    <div className={style.cardbottomItem}>
                        <div className={style.imgWrap}>
                            <img src={Images.hasSign} />
                            <div className={style.hasSignWrap}>
                                <div className={style.hasSign}>{hasSign || 0}</div>
                                <div className={style.title}>已签署合同</div>
                            </div>
                        </div>
                        <div className={style.btn} onClick={() => this.toHasSign(3, '已签署')}>查看</div>
                    </div>
                    <div className={style.cardbottomItem}>
                        <div className={style.imgWrap}>
                            <img src={Images.hasEnd} />
                            <div className={style.hasSignWrap}>
                                <div className={style.hasSign}>{hasEnd || 0}</div>
                                <div className={style.title}>已截止合同</div>
                            </div>
                        </div>
                        <div className={style.btn} onClick={() => this.toHasSign(4, '已截止')}>查看</div>
                    </div>
                    <div className={style.cardbottomItem}>
                        <div className={style.imgWrap}>
                            <img src={Images.hasExpire} />
                            <div className={style.hasSignWrap}>
                                <div className={style.hasSign}>{hasExpire || 0}</div>
                                <div className={style.title}>已到期合同</div>
                            </div>
                        </div>
                        <div className={style.btn} onClick={() => this.toHasSign(5, '已到期')}>查看</div>
                    </div>
                </div>
            </div>
        )
    }
}
export default ContractCountList;
