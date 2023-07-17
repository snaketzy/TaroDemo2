import React, { Component } from 'react';
import style from './agreementdetail.less';
import Header from '../../components/Header';
import { getUrlAllParam } from '../../utils/commonUtil';

export default class AgreementDetail extends Component {

    getCompanyDesc = () => {
        return getUrlAllParam().companyDesc || ''
    }

    render() {
        document.body.style.backgroundColor = '#fff';
        return (
            <div className={style.container}>
                <Header title='签约方信息' parent={this} isShowLine={false} />
                <div style={{ marginTop: '0.92rem' }}>
                    {this.getCompanyDesc()}
                </div>
            </div>

        )
    }
}