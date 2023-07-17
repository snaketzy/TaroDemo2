import React, { Component } from 'react';
import style from './banklist.less';
import { Images } from '../../utils/images';
import Header from '../../components/Header';
import Api from '../../Api/api';

class BankList extends Component {

    state = {
        unSupportCardText: '',
        originDataSource: [],
        datasource: [],
        code: [{ code: 'A', active: false }, { code: 'B', active: false }, { code: 'C', active: false }, { code: 'D', active: false }, { code: 'E', active: false }, { code: 'F', active: false }, { code: 'G', active: false }, { code: 'H', active: false }, { code: 'I', active: false }, { code: 'J', active: false }, { code: 'K', active: false }, { code: 'L', active: false }, { code: 'M', active: false }, { code: 'N', active: false }, { code: 'O', active: false }, { code: 'P', active: false }, { code: 'Q', active: false }, { code: 'R', active: false }, { code: 'S', active: false }, { code: 'T', active: false }, { code: 'U', active: false }, { code: 'V', active: false }, { code: 'W', active: false }, { code: 'X', active: false }, { code: 'Y', active: false }, { code: 'Z', active: false }],
        active: false,
        openId: ''
    }

    componentDidMount() {
        var that=this;
        Api.getSupportBankList({
            success: function (res) {
                that.setState({
                    datasource: res,
                    originDataSource: res
                });
            },
            fail: function (res) {
                Toast.info(res.msg);
            }
        });
    }

    onChange = (e) => {
        const { originDataSource } = this.state;
        const v = e.target.value;
        let newData = [];
        if (v) {
            originDataSource && originDataSource.map((item) => {
                if (item.bankName.includes(v)) {
                    newData.push(item);
                }
            });
        } else {
            newData = originDataSource;
        }
        this.setState({
            datasource: newData
        }, () => {
            if (newData.length == 0) {
                this.setState({
                    unSupportCardText: '没有找到相关银行 请更换其他银行卡',
                })
            } else {
                this.setState({
                    unSupportCardText: '',
                })
            }
        });
    }


    scrollToAnchor = (anchorName, index) => {
        const _code = [...this.state.code];
        _code.map((item, _index) => {
            if (index === _index) {
                item.active = true;
            } else {
                item.active = false;
            }
        });
        this.setState({
            code: _code,
        })
        if (anchorName) {
            let anchorElement = document.getElementById(anchorName);
            if (anchorElement) {
                window.scrollTo({
                    top: anchorElement.offsetTop - 150,
                    behavior: "smooth"
                });
            }
        }
    }

    render() {
        const { datasource, unSupportCardText } = this.state;
        document.body.style.backgroundColor= '#fff';
        return (
            <div className={style.container}>
                <Header title='支持的银行卡列表' parent={this} />
                <div className={style.unSupportCard}>{unSupportCardText}</div>
                <div className={style.searchBarWrap}>
                    <div className={style.searchBar}>
                        <img src={Images.shape} />
                        <input placeholder='搜索银行' onChange={this.onChange} />
                    </div>
                </div>
                <div className={style.content}>
                    {/* <div className={style.searchBar}>
                        <img src={Images.shape} />
                        <input placeholder='搜索银行' onChange={this.onChange} />
                    </div> */}
                    <div className={style.banklistWrap}>
                        {
                            datasource && datasource.map((item, index) => {
                                return (
                                    <div className={style.banklist} key={index}>
                                        <a id={item.initial}></a>
                                        <img src={item.bankLogo} />
                                        <span>{item.bankName}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                <div className={style.codeWrap}>
                    {
                        this.state.code && this.state.code.map((item, index) => {
                            return (
                                <div onClick={() => { this.scrollToAnchor(item.code, index) }} key={index} className={`${style.itemCode} ${item.active && style.active}`}>{item.code}</div>
                            )
                        })
                    }
                </div>
            </div>

        )
    }
}


export default BankList;