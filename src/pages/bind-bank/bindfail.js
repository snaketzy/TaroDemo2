import React, {Component} from 'react';
import style from './bindfail.less';
import Header from '../../components/Header';
import {Images} from '../../utils/images';
import {getUrlAllParam} from "../../utils/commonUtil";

export default class BindFail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            failReasons: '绑卡失败',
            data: [
                {
                    type: '建议您排查一下这些情况',
                    items: [
                        {
                            question: '1.请确认银行卡信息是否输入正确？',
                            answer: '该卡的银行卡号，姓名，银行卡预留手机号，身份证号是否与银行卡信息一致',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '2.是否是近期新办理的银行卡？',
                            answer: '近三个月内办的新卡，有可能存在该卡信息未同步至银联数据库，请更换一张其他非近期新办理的储蓄卡进行绑定。',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '3.该卡是否有开通网银功能？',
                            answer: '若无开通则无法绑定银行卡，请联系发卡行办理开通网银功能。或更换一张其他有开通网银功能的储蓄卡进行绑定。',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '4.您是否有修改过银行卡预留信息？',
                            answer: '您办理银行卡后，是否有修改过身份证姓名或银行卡预留手机号？需输入最新的银行卡预留信息。',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '5.是否为您本人的卡？',
                            answer: '持卡人需与当前实名认证的人员信息一致，才可绑定银行卡。',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '6.是否为支持银行列表中的卡？',
                            answer: '若银行卡为您当前城市的自有银行储蓄卡，有可能暂时无法支持，请绑定四大行（中国银行、中国工商银行、中国农业银行、中国建设银行）的储蓄卡，若无四大行储蓄卡，请在绑定银行卡页面下方查看可绑定银行的支持列表。',
                            icon: 'icon_bottom'
                        },
                        {
                            question: '7.为何一直提示绑卡次数超限？',
                            answer: '同一张银行卡每人每天仅能尝试绑卡3次，若绑卡错误超过3次则当天无法再次进行绑卡操作。该次数由绑卡第三方限制，若您当天在其他地方使用过该卡进行绑卡操作，也可能会占用到当天绑卡次数限制。',
                            icon: 'icon_bottom'
                        }
                    ]
                }
            ]

        }
    }

    init = () => {
        this.setState({
            failReasons: getUrlAllParam().reason || '',
        })
    };

    componentDidMount() {
        this.init();
    }

    //重试
    retry = () => {
        this.props.history.goBack();
    };
    //客服
    call = () => {
        window.location.href = `tel:4008209911`;
    };
    //箭头
    expand = (innerIndex, index) => {
        const newData = [...this.state.data];
        let currentIcon = newData[index].items[innerIndex].icon;
        newData[index].items[innerIndex].icon = currentIcon == 'icon_bottom' ? 'icon_top' : 'icon_bottom'
        this.setState({
            data: newData
        });
    };

    render() {
        const {data, failReasons} = this.state;
        const rightComponent = {
            rightTitle: '重试',
            rightStyle: {
                color: '#0082FF',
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
        return (
            <div className={style.container}>
                <Header title='' parent={this} onActionRight={this.retry} goBack={this.close}
                        rightComponent={rightComponent}
                        isShowLine={false}/>
                <div className={style.bottomContainer}>
                    <div className={style.bottomHint}>仍然解决不了？</div>
                    <div className={style.call} onClick={this.call}>点击联系客服</div>
                </div>
                <div className={style.topContainer}>
                    <div className={style.topContent}>
                        <img src={Images.icon_fail}/>
                        <div className={style.failHint}>绑卡失败</div>
                        <div className={style.failReason}>{failReasons}</div>
                        <div className={style.greyLine}></div>
                    </div>

                </div>
                <div className={style.downContainer}>
                    {
                        data.map((item, index) => {
                            return (
                                <div key={index}>
                                    <div className={style.title}>{item.type}</div>

                                    {
                                        item.items.map((innerItem, innerIndex) => {
                                            return (
                                                <div className={style.contents}>
                                                    <div className={style.titlecontainer} key={innerIndex}
                                                         onClick={() => this.expand(innerIndex, index)}>
                                                        <div className={style.question}>{innerItem.question}</div>
                                                        <img className={style.arrow} src={Images[innerItem.icon]}/>
                                                    </div>
                                                    {innerItem.icon == 'icon_top' && <div className={style.itemContent}>
                                                        <div className={style.answer}>{innerItem.answer}</div>

                                                    </div>}
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }
}