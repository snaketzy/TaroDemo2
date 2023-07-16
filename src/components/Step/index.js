import React, { Component } from 'react';
import style from './index.less';
import { Images } from '../../utils/images'
export default class StepProcess extends Component {
    state = {
        steps: [{ num: 1, text: '实名认证' }, { num: 2, text: '签电子合同' }, { num: 3, text: '设置提现卡' }]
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

        const { step } = this.props;
        if (index < step.currentIndex) {
            return <img src={Images.icon_gou} />;
        } else {
            return index;
        }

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