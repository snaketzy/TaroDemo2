import React from 'react';
import style from './forgetpwdmain.less';
import BaseComponent from '../../router/basePage'
import { Images } from '../../utils/images';
import AppGlobal from '../../router/appGlobal';

export default class ForgetPwdMain extends BaseComponent {
    constructor(props, context) {
        super(props, context);
    }
    componentDidMount() {
       
    }
    handler = (type)=>{
        if(type == 'update'){
            this.msPush(`/validpaypwd?${this.urlHash()}&type=2`);
        }
        if(type == 'forget'){

            let userInfo = AppGlobal.userInfo;
            if(parseInt(userInfo.cardNum) > 0){
                //有卡
                this.msPush(`/forgetbanklist?${this.urlHash()}`);
            }else{
                //无卡
                this.msPush(`/settingpwd?mobile=${userInfo.mobile}&type=8`);
            }

        }
    }
    render() {
        document.body.style.backgroundColor = '#F0F0F0'
        return (
            <div className={style.mainContainer}>
                {
                    this.loadHead('支付密码设置')
                }
                <div className={style.itemWrap}>
                    <div className={style.item} onClick={()=>this.handler('update')}>
                        <div className={style.title}>修改支付密码</div>
                        <div className={style.rightWrap}>
                            <img src={Images.icon_main_right} />
                        </div>
                    </div>
                    <div className={style.item} onClick={()=>this.handler('forget')}>
                        <div className={style.title}>忘记支付密码</div>
                        <div className={style.rightWrap}>
                            <img src={Images.icon_main_right} />
                        </div>
                    </div>
                </div>
            </div>

        )
    }


}
