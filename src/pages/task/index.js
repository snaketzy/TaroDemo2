
import React, { Component } from 'react';
import style from './index.less';
import Head from '../../components/Header';
import { Images } from '../../utils/images';
import DatePicker from 'react-mobile-datepicker';
import Toast from '../../components/Toast'
import Api from '../../Api/api';
import { getUrlHash,getUrlAllParam } from '../../utils/commonUtil';
let canFetch = true;

export default class TaskList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cardList: [],
      time: new Date(),
      isOpen: false,
      selectDate: this.currentTime(new Date()),
      selectDateWithoutText: this.currentTimeWithoutText(new Date()),
      isShow: false,
      pageIndex: 1,
      pageSize: 10,
      totalSalaryAmount: '',
      salaryAmount: '',
      totalPages: 0,
      location: '0,0'
    };
  }


  // 日历取消选择
  datepickerCancel = () => {
    const that = this;
    this.setState({ isOpen: false }, () => {
      that.onScroll();
    });
  }

  // 日历确定选择
  datepickerSelect = (time) => {
    const that = this;
    // 详情回退时，保持原有日期不变
    localStorage.setItem('time', this.getTime(time));
    localStorage.setItem('selectDate', this.currentTime(time));
    localStorage.setItem('selectDateWithoutText', this.currentTimeWithoutText(time));
    this.setState({
      time: new Date(this.getTime(time)),
      isOpen: false,
      selectDate: this.currentTime(time),
      selectDateWithoutText: this.currentTimeWithoutText(time),
      pageIndex: 1,
      cardList: []
    }, () => {
      that.onScroll();
      that.requestWithLoading();
      that.fetchSalaryAmount();
    });
  }


  // 获取当前时间
  getTime = (now) => {
    var year = now.getFullYear();       //年
    var month = now.getMonth() + 1;     //月
    var clock = year + '-';
    if (month < 10)
      clock += "0";
    clock += month;
    return (clock);
  }


  // 获取当前时间
  currentTime = (now) => {
    var year = now.getFullYear();       //年
    var month = now.getMonth() + 1;     //月
    var clock = year + "年";
    if (month < 10)
      clock += "0";
    clock += month + "月";
    return (clock);
  }


  // 获取当前时间
  currentTimeWithoutText = (now) => {
    var year = now.getFullYear();       //年
    var month = now.getMonth() + 1;     //月
    var clock = year + '';
    if (month < 10)
      clock += "0";
    clock += month;
    return (clock);
  }

  // 显示日历
  showCalendar = () => {
    const that = this;
    this.setState({ isOpen: true }, () => {
      that.preventScroll();
    });
  }


  // 禁止页面滚动
  preventScroll = () => {
    window.removeEventListener('scroll', this.bindScroll); // 禁止上拉加载
  }

  // 启动页面滚动
  onScroll = () => {
    window.addEventListener('scroll', this.bindScroll); // 启动上拉加载
  }




  componentDidMount() {
    // 挂载页面滚动监听
    window.addEventListener('scroll', this.bindScroll);
    // this.getLocation();//位置不显示了
    this.requestWithLoading();
    this.fetchSalaryAmount();
  }

  // 获取经纬度
  getLocation = () => {
    var that = this;
    Toast.loading('定位中...');
    var geolocation = new BMap.Geolocation();
    geolocation.getCurrentPosition(function (r) {
      if (this.getStatus() == BMAP_STATUS_SUCCESS) {
        that.setState({
          location: `${r.point.lng},${r.point.lat}`
        }, () => {
          Toast.info('获取位置成功');
          that.fetch();
        });
      }
      else {
        console.log('failed' + this.getStatus());
        that.fetch();
      }
    }, { enableHighAccuracy: true });
  }

  requestWithLoading = () => {
    this.fetch(() => {
      window.scrollTo(0, 1);
      window.scrollTo(0, 0);
    });
  }

  // 获取数据列表
  fetch = (callback = function () { }) => {
    Toast.loading('加载中...');
    var that = this;
    const { pageIndex, pageSize, location = '0,0', selectDateWithoutText } = this.state;
    Api.getTaskList({openId:getUrlAllParam().openId,pageIndex, pageSize, monthDate: localStorage.getItem('selectDateWithoutText') || selectDateWithoutText, location }, {
      success: function (res) {
        Toast.hide();
        let cardLists = that.state.cardList.concat(res.records);
        that.setState({
          pageIndex: pageIndex + 1,
          cardList: cardLists,
          totalPages: res.totalPages
        }, () => {
          canFetch = true;
          callback();
        });
      },
      fail: function () {
        canFetch = true;
      }
    });
  }
  // 获取收入发放
  fetchSalaryAmount = () => {
    const { selectDateWithoutText } = this.state;
    var that = this;
    Api.fetchSalaryAmount({ openId:getUrlAllParam().openId,monthDate: localStorage.getItem('selectDateWithoutText') || selectDateWithoutText }, {
      success: function (res) {
        console.log(res);
        that.setState({
          totalSalaryAmount: res.totalSalaryAmount,
          salaryAmount: res.salaryAmount,
        });
      }
    });
  }

  componentWillUnmount() {
    // 移除页面滚动监听
    window.removeEventListener('scroll', this.bindScroll);
  }

  bindScroll = () => {
    this.handleTouchEnd();
  }


  handleTouchStart = () => {

  }

  handleTouchMove = () => {
    if (this.getScrollTop() >= 112) {
      this.setState({
        isShow: true
      });
    } else {
      this.setState({
        isShow: false
      });
    }
  }

  handleTouchEnd = () => {

    const that = this;
    if (this.getScrollTop() >= 112) {
      this.setState({
        isShow: true
      });
    } else {
      this.setState({
        isShow: false
      });
    }
    if (this.getScrollTop() + this.getClientHeight() >= this.getScrollHeight()) {
      if (this.state.pageIndex <= this.state.totalPages) {
        if (canFetch) {
          canFetch = false;
          that.fetch();
        }
      }
    }

  }
  //获取滚动条当前的位置 
  getScrollTop = () => {
    var scrollTop = 0;
    if (document.documentElement && document.documentElement.scrollTop) {
      scrollTop = document.documentElement.scrollTop;
    } else if (document.body) {
      scrollTop = document.body.scrollTop;
    }
    return scrollTop;
  }

  //获取当前可视范围的高度 
  getClientHeight = () => {
    var clientHeight = 0;
    if (document.body.clientHeight && document.documentElement.clientHeight) {
      clientHeight = Math.min(document.body.clientHeight, document.documentElement.clientHeight);
    } else {
      clientHeight = Math.max(document.body.clientHeight, document.documentElement.clientHeight);
    }
    return clientHeight;
  }

  //获取文档完整的高度 
  getScrollHeight = () => {
    return Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
  }

  // 查看明细
  onBalanceList = () => {
    var urlHash = getUrlHash();
    this.props.history.push(`/balancelist?${urlHash}`)
  }

  // 查看详情
  onDetail = (item) => {
    const { location } = this.state;
    this.props.history.push(`/taskdetail?taskId=${item.taskID}&taskLogId=${item.taskLogId}&location=${location}&openId=${getUrlAllParam().openId}`)
  }

  renderSalary = (salary) => {
    if (parseFloat(salary) == 0) {
      return '面议'
    } else {
      return '¥ ' + salary;
    }
  }

  render() {
    const dateConfig = {
      'year': {
        format: 'YYYY',
        caption: 'Year',
        step: 1,
      },
      'month': {
        format: 'MM',
        caption: 'Mon',
        step: 1,
      }
    };
    document.body.style.webkitTapHighlightColor = "rgba(255,255,255,0)";
    return (
      <div>
        {this.state.isShow && <div className={style.stickHeader} onClick={this.showCalendar}>
          <div className={style.calendar} >
            <div className={style.time}>{localStorage.getItem('selectDate') || this.state.selectDate}</div>
            <img className={style.imagesanjiao} src={Images.icon_sanjiao_black} />
          </div>
        </div>
        }
        <Head title='任务列表' parent={this} />
        <div className={style.formBody}>
          <div className={style.formTop}>
            <div className={style.balanceList}>
              <div className={style.calendar} onClick={this.showCalendar}>
                <img className={style.imagetime} src={Images.icon_canlendar} />
                <div className={style.time}>{localStorage.getItem('selectDate') || this.state.selectDate}</div>
                <img className={style.imagesanjiao} src={Images.icon_sanjiao} />
              </div>
              <div className={style.balanceBtn} onClick={this.onBalanceList}>查看明细 ></div>
            </div>
            <div className={style.statics}>总收入 {this.state.totalSalaryAmount} <div className={style.line}>|</div> 已发放 {this.state.salaryAmount}</div>
          </div>

          <div className={style.formList} onTouchStart={this.handleTouchStart} onTouchMove={this.handleTouchMove} onTouchEnd={this.handleTouchEnd}>
            {
              this.state.cardList.map((item, index) => {
                return (
                  <div key={index} className={style.wrap} ref={`list${index}`} onClick={() => this.onDetail(item)}>
                    <div className={`${style.detailItem} ${style.detailItemLine}`} style={{ padding: '0.2rem 0' }} >
                      <span className={style.detailItemCost_icon}><span className={style.detailItemCost}>{this.renderSalary(item.salary)}</span></span>
                      <div className={style.diqinText}>{item.positionName}</div>
                    </div>
                    <div className={style.detailItem} style={{ padding: '0.2rem 0 0.1rem 0' }}>
                      <div className={style.detailItemName}>{item.taskName}</div>
                    </div>
                    {
                      item.isAssignLocation == 0 ? (
                        <div className={style.detailItem} style={{ alignItems: 'flex-start', padding: '0.1rem 0 0.2rem 0' }}>
                          <div className={style.taskTitle}>
                            <img src={Images.icon_online} style={{ height: '0.38rem' }} />
                            <span>线上任务</span>
                          </div>
                        </div>
                      ) : (
                          <div className={style.detailItem} style={{ alignItems: 'flex-start', padding: '0.1rem 0 0.2rem 0' }}>
                            <div className={style.taskTitle} style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={Images.icon_location} />
                                <span>{item.detailAddress}</span>
                              </div>
                              {/* <div className={style.taskDuration} style={{minWidth:'1.36rem'}}>{item.distance}</div> */}
                            </div>
                          </div>)
                    }
                    <div className={style.detailItem} style={{ alignItems: 'flex-start', padding: '0.2rem 0 0.3rem 0' }}>
                      <div className={style.taskTime} >
                        <img src={Images.icon_time} />
                        <div>{item.startTime} 至 <br />{item.endTime}</div>
                      </div>
                      <div className={style.taskDuration}>{item.duration}</div>
                    </div>
                    <div className={style.detailItem}>
                      <div className={style.taskStatus} style={item.taskStatus == 450 ? { backgroundColor: "#F2FAE8", color: '#7ED321' } : {}}>{item.taskStatusDescription}</div>
                    </div>
                  </div>
                )
              })
            }
          </div>
          <DatePicker
            theme='default'
            value={localStorage.getItem('time') && new Date(localStorage.getItem('time')) || this.state.time}
            isOpen={this.state.isOpen}
            onSelect={this.datepickerSelect}
            onCancel={this.datepickerCancel}
            dateConfig={dateConfig}
            headerFormat='YYYY/MM'
          />
        </div>
      </div>
    );
  }
}

