import React, { Component } from 'react';
import style from './stepNew.less';
import { Images } from '../../utils/images'
export default class StepProcessNew extends Component {
    state = {
        steps: [{ num: 1, text: '验证原手机号' }, { num: 2, text: '验证新手机号' }]
    }
    renderStyle = (index) => {
        let styledic = {
            'circleStyle': '',
            'textStyle': '',
        };
        const { step } = this.props;
        if (index == step.currentIndex) {
            styledic.circleStyle = style.circleNormal;
            styledic.textStyle = style.contentTextNormal;

        } else if (index < step.currentIndex) {
            styledic.circleStyle = `${style.circleNormal} ${style.circleFinish}`;
            styledic.textStyle = `${style.contentTextNormal} ${style.contentTextFinish}`;

        } else {
            styledic.circleStyle = `${style.circleNormal} ${style.circleDisable}`;
            styledic.textStyle = `${style.contentTextNormal} ${style.contentTextDisable}`;;

        }
        return styledic;
    }
    renderContent = (index) => {

        // const { step } = this.props;
        // if (index < step.currentIndex) {
        //     return <img src={Images.icon_gou} />;
        // } else {
        //     return index;
        // }

        return index;

    }
    render() {
        return (
            <div className={style.container}>
                <div className={style.top}>
                    {
                        this.state.steps.map((obj, index) => {
                            return (<div key={index} className={style.item}><div className={this.renderStyle(obj.num)['circleStyle']}>{this.renderContent(obj.num)}</div></div>)
                        })
                    }
                </div>
                <div className={style.bottom}>
                    {
                        this.state.steps.map((obj, index) => {
                            return (<div key={index} className={this.renderStyle(obj.num)['textStyle']}>{obj.text}</div>
                            )
                        })
                    }
                </div>
            </div>

        )
    }
}