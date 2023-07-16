import React, { Component } from 'react'
import style from './index.less';
import { Images } from '../../utils/images';

export default class ToastBox extends Component {
    constructor() {
        super()
        this.transitionTime = 300
        this.state = { notices: [] }
        this.removeNotice = this.removeNotice.bind(this)
    }

    getNoticeKey() {
        const { notices } = this.state
        return `notice-${new Date().getTime()}-${notices.length}`
    }

    addNotice(notice) {
        const { notices } = this.state
        notice.key = this.getNoticeKey()

        // notices.push(notice);//展示所有的提示
        notices[0] = notice;//仅展示最后一个提示

        this.setState({ notices })
        if (notice.duration > 0) {
            setTimeout(() => {
                this.removeNotice(notice.key)
            }, notice.duration)
        }
        return () => { this.removeNotice(notice.key) }
    }

    removeNotice(key) {
        const { notices } = this.state
        this.setState({
            notices: notices.filter((notice) => {
                if (notice.key === key) {
                    if (notice.onClose) setTimeout(notice.onClose, this.transitionTime)
                    return false
                }
                return true
            })
        })
    }

    render() {
        const { notices } = this.state
        const icons = {
            info: 'toast_info',
            success: 'toast_success',
            error: 'toast_error',
            loading: 'toast_loading'
        }
        return (
            <div className="toast">
                {

                    notices.map(notice => (
                        icons[notice.type] == 'toast_loading' ? (
                            <div className={style.container} key={notice.key}>
                                <div className={style.content} style={{ width: '2rem', height: '2rem', padding: 0 }}>
                                    <img src={Images.icon_loading} className={style.iconLoading} />
                                    {/* <div className={style.loadEffect}>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div> */}
                                    <div className={style.text}>{notice.content}</div>
                                </div>
                            </div>
                        ) :
                            (<div className={style.container} key={notice.key}>
                                <div className={style.content}>
                                    <div className={style.text}>{notice.content}</div>
                                </div>
                            </div>)
                    ))
                }
            </div>
        )
    }
}
