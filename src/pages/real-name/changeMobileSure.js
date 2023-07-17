import React from 'react';
import style from './changeMobileSure.less';
import { getUrlHash, mobileSecret, getUrlAllParam } from '../../utils/commonUtil'
import Head from '../../components/Header'
import StepProcessNew from '../../components/Step/stepNew'
import Toast from '../../components/Toast'
import { isMobile } from '../../utils/regexValid'
import Api from '../../Api/api';


export default class ChangeMobileSure extends React.Component {

    constructor(props, context) {
        super(props, context);
        this.state = {
            mobile: '',
        }
    }

   

    componentWillUnmount() {
       
    }

    componentDidMount() {
        const { mobile } = getUrlAllParam();
        this.setState({
            mobile
        })
    }
    
   
    //按钮点击事件
    onSubmit = () => {
        const { mobile } = this.state;
        var urlHash = getUrlHash();
        //push 同一个页面不起作用
        this.props.history.push(`/changeMobile?${urlHash}&mobile=${mobile}&step=1`);
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        return (
            <div className={style.main}>
                <Head title='手机绑定' parent={this} isShowLine={false} />
                <div className={style.step0Container}>
                    <div className={style.topContent}>
                        <span>您现在绑定的手机号码</span>
                        <span>{this.state.mobile && mobileSecret(this.state.mobile)}</span>
                    </div>
                    <div className={style.button} value="换绑手机号" onClick={this.onSubmit}>换绑手机号</div>
                </div>
            </div>
        )
    }
}