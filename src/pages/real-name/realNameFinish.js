import React from 'react';
import style from './realNameFinish.less';
import { Images } from '../../utils/images';
import Head from '../../components/Header'
import {usercardSecret,usernameSecret,getUrlAllParam} from '../../utils/commonUtil'
export default class RealNameFinish extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state={
            name:'',
            cardNo:''
        }
    }
    componentDidMount(){
       const {name,cardNo} = getUrlAllParam();
       this.setState({
        name,
        cardNo
       })
    }

    render(){
        document.body.style.backgroundColor = '#fff';
        return(
        <div className={style.main}>
            <Head title='实名认证' parent={this} isShowLine={false}/>

            <div>
                <img src={Images.icon_realname_finish} className={style.iconInfo} />
            </div>
            <div className={style.firstTitle}>已完成实名认证</div>
            <div className={style.secondTitle}>专享更多安全保障，更多优惠权益</div>
            <div className={style.formBody}>
                <div className={style.content}>
                    <div className={style.title}>
                        <span>姓</span>
                        <span>名</span>

                    </div>
                    <div className={style.value}>{this.state.name && usernameSecret(this.state.name)}</div>
                </div>
                <div className={style.content}>

                    <div className={style.title}>
                        <span>身</span>
                        <span>份</span>
                        <span>证</span>
                        <span>号</span>
                    </div>
                    <div className={style.value}>{usercardSecret(this.state.cardNo)}</div>
                </div>
            </div>
        </div>)
    }
}
