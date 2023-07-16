import React, { Component, PropsWithChildren } from 'react';
import './index.less';
import { Images } from '../../utils/images';
import PropTypes from 'prop-types';

interface PropsOwn extends PropsWithChildren{
    title: string;
    rightComponent?: any;
    isShowLine?: boolean; 
    isHideBack?: boolean;
    parent?: any;
    goBack?: any;
    onActionRight?: any;
}

export default class Header extends Component<PropsOwn> {

    static propTypes = {
        title: PropTypes.string.isRequired,
        parent: PropTypes.object.isRequired
    }

    goBack = () => {
        if (this.props.isHideBack) {
            return;
        }
        const { parent, goBack } = this.props;
        if (goBack) {
            goBack();
        } else {
            parent && parent.props.history.goBack();
        }
    }

    onRight = () => {
        const { onActionRight } = this.props;
        if (onActionRight) {
            onActionRight();
        }
    }

    render() {
        const { title, rightComponent, isShowLine, isHideBack } = this.props;
        return (
            <div className="containerHeader" style={isShowLine == false ? { borderBottom: 'none' } : { borderBottom: '0.02rem solid #F0F0F0' }}>
                <div className="topHeader"></div>
                <div className="Header" >
                    <div className="headerLeft" style={rightComponent && rightComponent.leftStyle} onClick={this.goBack}>
                        {
                            !isHideBack && (
                                <img src={Images.icon_back_black} />
                            )
                        }
                    </div>
                    <div className="headerTitle">{title}</div>
                    <div className="headerRight" onClick={this.onRight} style={rightComponent && rightComponent.rightStyle}>{rightComponent && rightComponent.rightTitle}</div>
                </div>
            </div>
        )
    }
}