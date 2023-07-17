import React from 'react';
import style from './forgetbanklist.less';
import BaseComponent from '../../router/basePage'
import { Images } from '../../utils/images';
import { bankCardNoWithFour } from '../../utils/commonUtil'
import Api from '../../Api/api';
import Toast from '../../components/Toast'

export default class ForgetBankListComponent extends BaseComponent {
    constructor(props, context) {
        super(props, context);
        this.state = {
            banklist: []
        }
        this.cacheOpen = true;
    }
    componentDidMount() {
        super.componentDidMount();
        if(this.cacheData){
            if(Object.keys(this.cacheData).length > 0){
                this.setState({
                    ...this.cacheData
                })
            }else{
                this.requestBankList();
            }

        }else{
            this.requestBankList();
        }
        
        
    }
    
    requestBankList = () => {
        let that = this;
        Toast.loading();
        Api.getBankCardList({
            success: function (res) {
                Toast.hide();
                that.setState({
                    banklist: res
                });
            }
        });
    }

    handler = (item) => {
        let path = {
            pathname:`/forgetpwdwithcard`,
            query:item
        }
        this.msPush(path);
        
    }
    render() {
        document.body.style.backgroundColor = '#fff'
        return (
            <div className={style.mainContainer}>
                {
                    this.loadHead('忘记支付密码')
                }
                <div className={style.warnWrap}>
                    <div className={style.title}>重新绑定银行卡找回密码</div>
                </div>
                <div className={style.itemWrap}>
                    {
                        this.state.banklist.length>0 && this.state.banklist.map((item, index) => {
                            return (
                                <div className={style.item} key={index} onClick={() => this.handler(item)}>
                                    <div className={style.title}>
                                        {`${item.bankName} ${item.bankCode} (${bankCardNoWithFour(item.bankCardNo)})`}
                                    </div>
                                    <div className={style.rightWrap}>
                                        <img src={Images.icon_main_right} />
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
