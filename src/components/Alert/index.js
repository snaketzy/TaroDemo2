import React, { Component } from 'react';
import Carousel from "../Carousel/carousel";
import Head from '../../components/Header';
import style from './index.less';

/**
 * 主要入参说明：
 * isShow:			是否显示弹窗
 * content:			弹窗中内容
 * onOk:				确定按钮方法
 * onCancel:		取消按钮方法
 * okText:			确认按钮文案
 * cancelText:	取消按钮文案
 * title:				标题，传此变量会显示弹窗标题
 * btnType:     按钮的排版样式，row:横向排列；col:竖向排列；不传就是默认样式
 */
export default class Alert extends Component {

	render() {
		const { isShow, content, onOk, onCancel, okText, cancelText, title, btnType, imageList } = this.props;
		if (isShow) {
			return (
				<div className={`${style.container} ${imageList && imageList.length ? style.prevPic : ""}`}>
					{imageList && imageList.length
					?	<div className={style.w100}>
							<Head title="查看图片" parent={this} goBack={onCancel} />
							<Carousel images={imageList} />
						</div> 
					
					:	<div className={`${style.alertInfoWrap} ${btnType ? style.expand : ""} ${btnType === "row" ? style.form : ""}`}>
							{title
							? <div className={style.title}>{title}</div>
							: null
							}
							<div className={style.content}>
								<div className={style.contentText}>
									{content}
								</div>
							</div>
							{btnType
							? (btnType === "col"
								? <div className={style.btnCol}>
										<button onClick={onOk}>{okText}</button>
										<p onClick={onCancel}>{cancelText}</p>
									</div>
								: <div className={style.btnRow}>
										<button onClick={onCancel}>{cancelText}</button>
										<button onClick={onOk}>{okText}</button>
									</div>
								)
							: <div className={style.btns}>
									{onCancel && <div className={style.itemBtn} onClick={onCancel}>{cancelText}</div>}
									{onOk && <div className={`${style.itemBtn} ${style.fontStyle}`} onClick={onOk}>{okText}</div>}
								</div>
							}
						</div>
					}					
				</div>
			)
		} else {
			return null;
		}
	}
}
