
import React, { Component } from 'react';
import style from './index.less';
import Header from '../../components/Header';
import Alert from '../../components/Alert';
import { Images } from '../../utils/images';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlHash } from '../../utils/commonUtil';

let setTimeoutFun;
export default class BindBank extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isShowBtn: false,
            openId: '',
            data: [],
            currentItem: {},
            cardFlag: false,
            isdelCardModal: false,
            content: '',
            isShowTips: false,
            isCanDeleteCard: false,//是否能删除

        }
        this.lock = false;
    }

    fetchList = () => {
        var that = this;
        var urlHash = getUrlHash();
        Toast.loading();
        Api.getBankCardList({
            success: function (res) {
                Toast.hide();
                that.setState({
                    data: res
                });
                // 判断是否有体现卡，有隐藏tip
                // let flag = false;
                // res && res.map((item) => {
                //     if (item.cardFlag == 1) {
                //         flag = true
                //     }
                // });
                // if (flag) {// 有提现卡
                //     // that.props.history.push(`/main?${urlHash}`)s
                // } else if (res.length > 0) {
                //     that.setState({
                //         isShowTips: true
                //     })
                //     return;
                // } else {
                //     that.props.history.push(`/addcard?${urlHash}`)
                // }
            }
        });
    }

    componentDidMount() {
        if (!this.lock) {
            this.fetchList();
            localStorage.setItem('state', '')
        }
    }


    // 设置为提现卡
    setPayCard = () => {
        var that = this;
        const { currentItem, cardFlag } = this.state;
        if (cardFlag) return;
        Api.setSalaryCard({ bankCardNo: currentItem.bankCardNo }, {
            success: function (res) {
                that.setState({
                    isShowBtn: false
                }, () => {
                    that.fetchList();
                });
            }
        });

    }


    // 删除银行卡
    delCard = () => {
        const { currentItem,data } = this.state;
        if(currentItem.cardFlag == 1){
            //只有1张卡且为提现卡
            if (data.length == 1) {
                this.setState({
                    isShowBtn: false,
                    isdelCardModal: true,
                    isCanDeleteCard: false,
                    content: '当前卡为提现卡,如需删除此提现卡，请先新增新的银行卡.'
                });
            }
            //除提现卡外只有1张卡
            else if (data.length == 2) {
                let otherCard = data[1];
                this.setState({
                    isShowBtn: false,
                    isdelCardModal: true,
                    isCanDeleteCard: true,
                    content: `删除成功后自动设置尾号为${otherCard.bankCardNo.substr(otherCard.bankCardNo.length - 4)}的卡为提现卡,是否确认删除?`
                });
            } else {
                //除提现卡外有多张卡
                this.setState({
                    isShowBtn: false,
                    isdelCardModal: true,
                    isCanDeleteCard: false,
                    content: '当前卡为提现卡,如需删除此提现卡，请先切换其它卡为提现卡'
                });
            }


        }else{
            //非提现卡直接删除
            this.setState({
                isShowBtn: false,
                isdelCardModal: true,
                isCanDeleteCard: true,
                content: `确认删除尾号为${currentItem.bankCardNo.substr(currentItem.bankCardNo.length - 4)}的银行卡吗？`
            });
        }
       
    }

    // 管理
    onSelect = (item) => {
        if (item.cardFlag == 1) {
            this.setState({
                isShowBtn: true,
                currentItem: item,
                cardFlag: true
            });
        } else {
            this.setState({
                isShowBtn: true,
                currentItem: item,
                cardFlag: false
            });
        }
    };

    // 关闭
    onClose = () => {
        this.setState({
            currentItem: {},
            isShowBtn: false
        });
    }
    // 确定
    ok = () => {
        const {isCanDeleteCard } = this.state;
        this.setState({
            isdelCardModal: false
        });


        if(isCanDeleteCard){
            this.onDelCard();
        }
    }

    // 取消
    cancel = () => {
        this.setState({
            isdelCardModal: false
        });
    }

    // 解绑银行卡
    onDelCard = () => {
        var that = this;
        const { currentItem } = this.state;
        Toast.loading('删除中...');
        Api.unbindBankCard({ bankCardNo: currentItem.bankCardNo }, {
            success: function (res) {
                Toast.info('删除成功');
                setTimeoutFun = setTimeout(() => {
                    that.fetchList();
                }, 1000);
            }
        });
    };

    // 添加银行卡
    addCard = () => {
        this.props.history.push(`/addcard?${getUrlHash()}`)
    }

    componentWillUnmount() {
        clearTimeout(setTimeoutFun);
        this.lock = true;
    }


    onRight = () => {
        this.props.history.push(`/addcard?${getUrlHash()}`)
    }

    onTaskList = () => {
        if (!this.state.isShowTips) {
            this.props.history.push(`/operatecomplete?${getUrlHash()}`)
        }
    }


    callTelephone = () => {
        window.location.href = `tel:4008209911`;
    }

    render() {
        document.body.style.backgroundColor = '#f0f0f0';
        const { data, isShowBtn, cardFlag, isShowTips,isCanDeleteCard } = this.state;
        const rightComponent = {
            rightTitle: '添加银行卡',
            rightStyle: {
                color: '#FF5745',
                fontSize: '0.28rem',
                width: '2rem',
                textAlign: 'right',
                paddingRight: '0.3rem',
                height: '100%',
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center'
            },
            leftStyle: {
                width: '2.3rem',
            }
        }

        let alertComponent = null;
        //如果能删除
        if (isCanDeleteCard) {
            alertComponent = <Alert
                isShow={this.state.isdelCardModal}
                onOk={this.ok}
                onCancel={this.cancel}
                content={this.state.content}
                okText='确定'
                cancelText='取消'
            />
        } else {
            alertComponent = <Alert
                isShow={this.state.isdelCardModal}
                onOk={this.ok}
                content={this.state.content}
                okText='确定'
            />
        }

        return (
            <div className={style.container} >
                <Header title='我的银行卡' parent={this} />
                {/* <div className={style.stepWrap}>
                    <StepProcess step={isShowTips === true ? { currentIndex: 3 } : { currentIndex: 4 }} />
                </div> */}
                {isShowTips && <div className={style.topInfo} style={{ marginTop: '0.92rem' }}>
                    <div className={style.infoWrap}>
                        <img src={Images.icon_info} className={style.iconInfo} />
                        为了保障账户安全，请添加一张您的银行卡，用于收入发放和提现收款使用，仅支持储蓄卡。
                    </div>
                </div>}
                <div className={style.cradlistWrap} style={isShowTips == true ? { paddingTop: '0', } : { paddingTop: '0.92rem' }}>
                    {
                        data && data.length == 0 ? (
                            <div className={style.nocardList}>
                                <img src={Images.nocardlist} />
                                <span>您还没有添加银行卡哦</span>
                            </div>) :
                            data && data.map((item, index) => {
                                return (
                                    <div key={index} className={style.cardItem}>
                                        <div className={style.infoWrap}>
                                            <div className={style.leftinfo}>
                                                <img src={item.bankLogo} />
                                            </div>
                                            <div className={style.rightinfo}>
                                                <div className={style.cardTextWrap}>
                                                    <div className={style.title}>
                                                        {item.bankName && item.bankName.substring(0, 10)}
                                                        {item.cardFlag == 1 ? <span className={style.depositCard}>提现卡</span> : null}
                                                    </div>
                                                    <div className={style.rightBottomWrap}>
                                                        <div className={style.rightBottom1}>
                                                            {item.bankName && item.bankName.length > 10 && <div className={style.otherTitle}>{item.bankName && item.bankName.substring(10, item.bankName.length)}</div>}
                                                            <span className={style.card}>储蓄卡</span>
                                                        </div>
                                                        <div className={style.rightBottom2}>
                                                            <div className={style.cardnumber}>**** **** **** {item.bankCardNo && item.bankCardNo.substring(item.bankCardNo.length - 4, item.bankCardNo.length)}</div>
                                                            <div className={style.selectBnt} onClick={() => this.onSelect(item)}>管理</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                    }
                </div>
                <div className={style.bottomStyle}>
                    <div className={style.btn} style={{ opacity: this.state.isShowTips == true ? '0.5' : '1' }} onClick={this.onRight}>+ 添加银行卡</div>
                    {/* <div className={style.helpText}>遇到异常问题？<a href='javascript:void(0)' onClick={this.callTelephone}>点击联系客服</a></div> */}
                </div>
                {isShowBtn && <div className={style.maskContainer}>
                    <div className={style.bottomStyle}>
                        <div className={style.opBtn}>
                            <div className={style.opItem}>选择</div>
                            <div className={`${style.opItem} ${cardFlag == true ? style.disabled : ''}`} onClick={this.setPayCard}>设置为提现卡</div>
                            <div className={style.opItem} onClick={this.delCard}>删除该银行卡</div>
                        </div>
                        <div className={style.close} onClick={this.onClose}>关闭</div>
                    </div>
                </div>}
               {
                   alertComponent
               }
            </div>

        )
    }
}
