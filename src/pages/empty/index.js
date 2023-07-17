import React, { Component } from 'react';
import style from './index.less';
import { Images } from '../../utils/images';
import Header from '../../components/Header';

export default class EmptyPage extends Component{
    goBack = ()=>{
        this.props.history.goBack();
    }
    render(){
        return(
            <div className={style.empty_main} style={{height:window.screen.height}}>
                <Header title='' parent={this} goBack={this.goBack}/>
                <div className={style.top}>
                    <img src={Images.empty404}></img>
                </div>
               
                <div className={style.button}>点我重试</div>
            </div>
        );
    }

}