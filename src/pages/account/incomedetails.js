import React, { Component } from 'react';
import style from './incomedetails.less';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlParam, getUrlHash,changeTwoDecimal_f} from '../../utils/commonUtil'
import Header from '../../components/Header';

class IncomeDetails extends Component{

    state = {
        data : {},
        dataList : []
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
          that.setState({
            data :res,
            dataList:res.supplementFeeList
          });
      },
      fail: function (res) {
          Toast.hide();
          Toast.info(res.msg);
      }
    })
  }

  componentDidMount() {
    this.fetchPersonalIncomesList();
  }
   
    onTaskClick = () => {
        var urlHash = getUrlHash();
        this.props.history.push(`/associatedtaskslist?${urlHash}`);
    }

    onTaxationDetailClick = () => {
        var urlHash = getUrlHash();
        const { data } = this.state;
        if(data == null || data.payBillTaxDetail == null || data.payBillTaxDetail.calcCurrentTax == null || data.payBillTaxDetail.calcCurrentTax == 0){
            return;
        }
        this.props.history.push(`/tasktaxationdetail?${urlHash}`);
    }

    getTextTips = (item) => {
        var cotent = "";
        if(item == null || item.remarkList == null || item.remarkList.length == 0){return cotent;} 
        for(var i = 0; i < item.remarkList.length; i++){
            cotent = cotent + item.remarkList[i];
        }
        return cotent;
    }

    goBack = () => {
        let openId = getUrlParam('openId')|| localStorage.getItem('openId');
        let clientId = getUrlParam('clientId') || localStorage.getItem('clientId');
        this.props.history.push(`/accountlist?date=${getUrlParam('date')}&openId=${openId}&clientId=${clientId}`);
    }
    render(){
        const { data,dataList } = this.state;
        return(
            <div className={style.container}>
                 <Header title='收入明细' parent={this} goBack = {this.goBack}/>
                 <div className={style.paidincome}>
                     <span className={style.paidincomename}>实际支付收入</span>
                    <span className={style.paidincomemoney}>{changeTwoDecimal_f(data.realIncomeAmount)}</span>
                 </div>
                 <div className={style.paidincomedetail}>
                    <span className={style.releasetime}>{'支付时间'+data.salaryPayTime}</span>
                    <div className={style.taskrevenue}>
                        <span className={style.taskrevenuename}>任务收入</span>
                        <span className={style.taskrevenuemoney}>{data.taskTotalSalary == null  ? '0.00' : '+'+changeTwoDecimal_f(data.taskTotalSalary)}</span>
                    </div>
                    <div className={style.associationtask} onClick={this.onTaskClick}>{(data.taskCount == null ? 0 : data.taskCount )+'个关联任务>'}</div>

                    {
                        Object.keys(dataList).length > 0 && dataList.map((item, index) => {
                            return (
                                <div key={index} className={style.itemWrap}>
                                    <div className={style.itemWrapTop}>
                                        <span className={style.itemWrapTopName}>{item.title}</span>
                                        <span className={style.itemWrapTopMoney}>{changeTwoDecimal_f(item.fee)}</span>
                                    </div>
                                    <div className={style.itemWrapTopTips}>{this.getTextTips(item)} </div>
                                </div>
                                
                            )
                    })
                            
                    }
                    <div className={style.tasksupplementarycost}>
                        <span className={style.tasksupplementarycostname}>本次收入需缴纳税费</span>
                        <span className={style.tasksupplementarycostmoney}>{data == null || data.payBillTaxDetail == null || data.payBillTaxDetail.calcCurrentTax == null ||data.payBillTaxDetail.calcCurrentTax == 0? '0.00' : '-'+changeTwoDecimal_f(data.payBillTaxDetail.calcCurrentTax) }</span>
                    </div>
                    <div className={style.associationtask} onClick={this.onTaxationDetailClick}>税费明细 ></div>
                 </div>
            </div>
        );
    }
}
export default IncomeDetails;