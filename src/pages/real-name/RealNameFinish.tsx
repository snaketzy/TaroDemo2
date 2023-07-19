import React, { Component, PropsWithChildren } from 'react';
import './RealNameFinish.less';
import { Images } from '../../utils/images';
import Head from '../../components/Header'
import {usercardSecret,usernameSecret,getUrlAllParam} from '../../utils/tools';
import Taro from '@tarojs/taro';
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';

interface OwnState {
    [x:string]: any;
    name:string;
    cardNo: string;
}


@connect(({ appState ,realNameState }: ApplicationState) => {
    return ({
      appState,
      realNameState
    })
  })

/**实名认证  */
export default class RealNameFinish extends React.Component<PropsWithChildren, OwnState> {
    constructor(props) {
        super(props);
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
            <div className="real-name-finish">
                <div className="main">
                    <Head title='实名认证' parent={this} isShowLine={false}/>

                    <div>
                        <img src={Images.icon_realname_finish} className="iconInfo" />
                    </div>
                    <div className="firstTitle">已完成实名认证</div>
                    <div className="secondTitle">专享更多安全保障，更多优惠权益</div>
                    <div className="formBody">
                        <div className="content">
                            <div className="title">
                                <span>姓</span>
                                <span>名</span>

                            </div>
                            <div className="value">{this.state.name && usernameSecret(this.state.name)}</div>
                        </div>
                        <div className="content">

                            <div className="title">
                                <span>身</span>
                                <span>份</span>
                                <span>证</span>
                                <span>号</span>
                            </div>
                            <div className="value">{usercardSecret(this.state.cardNo)}</div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
