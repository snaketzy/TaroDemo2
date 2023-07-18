
import React, { Component, PropsWithChildren } from 'react';
import Header from '../../components/Header';
import { Images } from '../../utils/images';
import DatePicker from 'react-mobile-datepicker';
import { formatDate , getUrlHash ,getUrlParam} from '../../utils/tools';
import * as Api from "../../services/account";
import Taro from '@tarojs/taro';
import Toast from '../../components/Toast';
import './AccountList.less';
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';


interface OwnState {
  [x:string]: any;
  time: any;
  isOpen: boolean;
  pageNo: number;
  isNext: boolean;
  dataList: any[];
  data: any;
  scrollTop: number;
}

@connect(({ appState ,realNameState }: ApplicationState) => {
  return ({
    appState,
    realNameState
  })
})

/**
 * 账单
 */
class AccountList extends Component<PropsWithChildren, OwnState> {
  scrollObj = {};  
  constructor(props) {
    super(props);
    this.state = {
      time: new Date(),
      isOpen: false,
      pageNo: 0,
      isNext:true,
      dataList: [],
      data : {}, 
      scrollTop: 0,
    }
  }
  
  // 显示日历
  showCalendar = () => {
    this.setState({ isOpen: true });
  }


  // 日历确定选择
  datepickerSelect = (time) => {
    var that = this;
    let dom = window.document.querySelector(".list-account");
    if(dom != null && dom.scrollTop != null){
      dom.scrollTop = 0;
    }
    this.setState({
      time: new Date(time),
      isOpen: false,
      pageNo: 0,
      dataList :[],
    },() => {
      that.fetchPersonalIncomesList();
    });
  }


  // 日历取消选择
  datepickerCancel = () => {
    this.setState({ isOpen: false });
  }
  

  fetchPersonalIncomesList = () => {
    var that = this;
    let { dataList,pageNo,time} = this.state;
    let requestParam = {
      monthDate: formatDate(time,'YYYYmm'),
      pageNo: pageNo+1,
      pageSize:20,
    };
    if(pageNo == 0){
      Taro.showLoading()
    }
    Api.getPersonalIncomesList(requestParam,{
      success: function (res) {
          if(res == null){
            return;
          }
          that.setState({
            data :res,
          }); 
          if(res.salaryList == null || res.salaryList.length == 0){
            return;
          }
          that.setState({
            pageNo: res.salaryList!=null ? (res.salaryList.length == 20 ? pageNo + 1 : pageNo):1,
            isNext:res.salaryList!=null ? res.salaryList.length == 20 : false,
            dataList: [...dataList, ...res.salaryList],
          }); 
      }
    })
  }

  componentWillUnmount() {
    document.documentElement.style.overflow = "auto";
  }
  componentDidMount() {
    document.documentElement.style.overflow = "hidden";
    if(getUrlParam('date') != null){
      this.setState({
        time:new Date(getUrlParam('date'))
      },() => {
        this.fetchPersonalIncomesList();
        this.onSetScroll();
      }); 
    }else{
      this.fetchPersonalIncomesList();
      this.onSetScroll();
    }
    
  }

  getDate = () =>{
    var nowDate = formatDate(new Date(),"YYYY年mm月");
    var selectedDate = formatDate(this.state.time,"YYYY年mm月");
    return nowDate == selectedDate ? '本月' : selectedDate;
  }


    getMoney = (item) => {
      switch (item.status) {
          case 2://支出
              return '-'+item.salaryAmount;
          case 1://收入
          case 3://红包
              return '+'+item.salaryAmount;
          default:
            return '+'+item.salaryAmount;  
      }
  }

  moneyStatus = (item) => {
    switch (item.status) {
        case 2://支出
            return '[支出]';
        case 1://收入
            return '[收入]';
        case 3://红包
            return '[红包]';
        default:
            return '[收入]';
    }
    
}

onItemClick = (item) => {
  let openId = getUrlParam('openId')|| localStorage.getItem('openId');
    let clientId = getUrlParam('clientId') || localStorage.getItem('clientId');
  this.props.history.push(`/incomedetails?billId=${item.billId}&date=${this.state.time}&openId=${openId}&clientId=${clientId}`);
}

 /**
   * 设置列表滚动条的滚动方法
   */
  onSetScroll = () => {
    const { scrollTop } = this.state;
    const t = setInterval(() => {
    const dom = document.querySelector(".list-account");
      if (dom) {
        dom.scrollTop = scrollTop;        
        dom.onscroll = this.onScroll;
        this.scrollObj = dom;
        clearInterval(t);
      }
    }, 10);
  }

 /**
   * 滚动条方法
   * 瀑布加载
   */
  onScroll = (e) => {
    const dom = e.srcElement ? e.srcElement : e.target;
    const { isNext } = this.state;
    if ((dom.scrollHeight === dom.scrollTop + dom.clientHeight) && isNext) {
      this.fetchPersonalIncomesList();
    }
  }

  goBack = () => {
    let openId = getUrlParam('openId')|| localStorage.getItem('openId');
    let clientId = getUrlParam('clientId') || localStorage.getItem('clientId');
    Taro.navigateTo({url: `main?openId=${openId}&clientId=${clientId}`});
  }

  render() {
    const { data,dataList } = this.state;
    document.body.style.backgroundColor = '#fff';
    const dateConfig = {
      'year': {
        format: 'YYYY年',
        caption: 'Year',
        step: 1,
      },
      'month': {
        format: 'MM月',
        caption: 'Mon',
        step: 1,
      }
    };
    const listHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 116;

    return (
      <div className="accountContainer">
        <Header title='账单' parent={this} goBack = {this.goBack}/>
        <div className="dateFilterWrap">
          <div className="dateWrap" onClick={this.showCalendar}>
            <img className="iconDate" src={Images.icon_date} />
            <span>{this.getDate()}</span>
            <img className="iconBlueBottom" src={Images.icon_sanjiao_blue_bottom} />
          </div>
          <div className="incomeWrap">
            <span>{ data.totalSalaryAmount ==  null ? '收入 0.00' : '收入 ' + data.totalSalaryAmount}</span>
          </div>
        </div>

        {dataList == null || dataList.length == 0 ? (
              <div className="noAccountWrap">
                <img src={Images.icon_empty} />
                <span>您还没有账单</span>
              </div> 
          ) :(  <div className="listItemWrap list-account" ref='accountList' style={{height: listHeight}}>{
                    Object.keys(dataList).length > 0 && dataList.map((item, index) => {
                      return (
                        <div key={index} className="itemWrap" onClick={this.onItemClick.bind(this, item)}>
                          <div className="leftContent">
                            <div className="companyName">{item.companyName}</div>
                            <div className="incomeType">{this.moneyStatus(item)}</div>
                            <div className="incomeDate">{item.salaryPayTime}</div>
                          </div>
                          <div className="rightContent">{this.getMoney(item)}</div>
                        </div>                     
                      )
                  })
                  }
                </div>)
          }
       
        <DatePicker
          theme='default'
          value={this.state.time}
          isOpen={this.state.isOpen}
          onSelect={this.datepickerSelect}
          onCancel={this.datepickerCancel}
          dateConfig={dateConfig}
          max={new Date(new Date().getFullYear(), new Date().getMonth()+1)}
          headerFormat='YYYY年MM月'
        />
      </div>
    );
  }
}


export default AccountList;