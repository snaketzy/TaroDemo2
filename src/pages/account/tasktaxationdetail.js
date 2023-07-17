import React, { Component } from 'react';
import style from './tasktaxationdetail.less';
import Header from '../../components/Header';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlParam} from '../../utils/commonUtil'

class  TaskTaxationDetail extends Component {
    state = {
        data : {},

      }
  fetchPersonalIncomesList = () => {
    var that = this;
    let requestParam = {
        billId: getUrlParam('billId'),
    };
    Toast.loading();
    Api.getPersonalBillIncomes(requestParam,{
      success: function (res) {
          Toast.hide();
          res.payBillTaxDetail.calcJSON=JSON.parse(res.payBillTaxDetail.calcJSON);
          that.setState({
            data :res,
          });
      },
      fail: function (res) {
          Toast.hide();
      }
    })
  }

  componentDidMount() {
    this.fetchPersonalIncomesList();
  }

    render() {
        const { data } = this.state;
        document.body.style.backgroundColor = '#fff';
        return (
            <div className={style.container}>
                 <Header title='税费明细' parent={this} />
                <div className={style.currentIncome} style={{width:'6.62rem',paddingLeft:'0'}}>
                    当前本月含税收入<span className={style.currentCost}>{data && data.payBillTaxDetail && data.payBillTaxDetail.calcTotalSalary.toFixed(2)}</span>
                </div>
                <div className={style.groupItemWrap}>
                    {
                        Object.keys(data).length>0 && data.payBillTaxDetail && data.payBillTaxDetail.calcJSON.itemTaxFormulaList.map((item, index) => {
                            return (
                                <div key={index} className={style.itemWrap}>
                                    <div className={style.titleWrap}>
                                        <div className={style.tax}>{item.itemName}</div>
                                        <div className={style.taxfee}>{item.tax.toFixed(2)>0?'-'+item.tax.toFixed(2):item.tax.toFixed(2)}</div>
                                    </div>
                                    <div className={style.taxdetail}>{item.calcFormulaStr}</div>
                                </div>)
                        })
                    }
                </div>
                <div className={style.currentIncome} style={{ textAlign: 'right', marginRight: '0.9rem', marginTop: '0.6rem', paddingLeft: '0', width: '100%' }}>
                    当前本月应缴纳税费<span className={style.currentCost}>{data && data.payBillTaxDetail && (data.payBillTaxDetail.calcTotalTax.toFixed(2)>0?'-'+data.payBillTaxDetail.calcTotalTax.toFixed(2):data.payBillTaxDetail.calcTotalTax.toFixed(2))}</span>
                </div>
                <div className={style.countText}>{data && data.payBillTaxDetail && data.payBillTaxDetail.calcJSON.taxCalcFormula}</div>
                <div className={style.tip}>
                    备注：当前本月含税收入为{data && data.payBillTaxDetail && data.payBillTaxDetail.calcTotalSalary.toFixed(2)}，
                    需缴纳税费{data && data.payBillTaxDetail && data.payBillTaxDetail.calcTotalTax.toFixed(2)}，
                    已缴纳税费{data && data.payBillTaxDetail  && data.payBillTaxDetail.calcTotalTaxNoCurrent.toFixed(2)}，
                    本次收入需缴纳税费{data && data.payBillTaxDetail && data.payBillTaxDetail.calcCurrentTax.toFixed(2)}
                </div>
            </div>
        )
    }
}

export default TaskTaxationDetail;