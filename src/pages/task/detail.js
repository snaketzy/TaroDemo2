import React from 'react';
import Header from '../../components/Header';
import style from './detail.less';
import { Images } from '../../utils/images';
import Api from '../../Api/api';
import { getUrlAllParam } from '../../utils/commonUtil';
import Toast from '../../components/Toast'

class TaskDetail extends React.Component {

  state = {
    direction: false,
    scrollHeight: '0.8rem',
    data: {}
  }

  onDirection = () => {
    const that = this;
    this.setState({
      direction: !this.state.direction
    }, () => {
      if (that.state.direction) {
        that.setState({
          scrollHeight: 'auto'
        });
      } else {
        that.setState({
          scrollHeight: '0.8rem'
        });
      }
    });
  }

  componentDidMount() {
    Toast.loading('加载中...');
    this.fetch();
  }


  fetch = () => {
    var that = this;
    if (getUrlAllParam().taskId != undefined) {
      Api.fetchTaskDetail({ ...getUrlAllParam() }, {
        success: function (res) {
          that.setState({
            data: res
          },()=>{
            Toast.hide();
          });
        }
      });
    }
  }

  renderSalary = (salary) => {
    if (parseFloat(salary) == 0) {
      return '面议'
    } else {
      return '¥ '+salary;
    }
  }




  render() {
    document.body.style.backgroundColor = '#fff';
    document.body.style.webkitTapHighlightColor = "rgba(255,255,255,0)";
    const { data } = this.state;
    return (
      <div className={style.detailContainer}>
        <Header title='任务详情' parent={this} />
        <div className={style.detailWrap}>
          <div className={style.detailItem}>
            <div className={style.detailItemTitle}>
              任务名称
            </div>
            <div className={style.detailItemContent}>
              {data.taskName}
            </div>
          </div>
          <div className={style.detailItem} style={{ marginTop: '0.36rem', alignItems: 'flex-end' }}>
            <div className={style.detailItemTitle}>
              预计费用
            </div>
            <div className={style.detailItemContent} style={{ alignItems: 'flex-end' }}>
              <span className={style.detailItemCost_icon}><span className={style.detailItemCost}>{data.salary && this.renderSalary(data.salary)}</span></span>
              <div className={style.diqinText}>{data.positionName}</div>
            </div>
          </div>
          <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={style.detailItemTitle}>
              任务时长
            </div>
            <div className={style.detailItemContent} style={{ alignItems: 'flex-start' }}>
              {data.startTime} 至<br></br> {data.endTime}
              <div className={style.timeText}>{data.duration}</div>
            </div>
          </div>
          {data.isAssignLocation==0?(
          <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={`${style.detailItemContent} ${style.detailItemContentOnlineIcon}`} style={{ alignItems: 'flex-start' }}>
              <span>线上任务</span>
            </div>
          </div>):(
            <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={`${style.detailItemContent} ${style.detailItemContentIcon}`} style={{ alignItems: 'flex-start' }}>
              <span>{data.detailAddress}</span>
            </div>
            {/* <div style={{color:'#333',fontSize: '0.28rem',fontWeight:600,textAlign:'right',minWidth:'1.36rem'}}>{data.distance}</div> */}
          </div>)}
          <div className={`${style.detailItem} ${style.detailItemLine}`} style={{ alignItems: 'flex-start' }}>
            <div className={style.detailItemTitle}>
              任务描述
            </div>
            <div className={`${this.state.direction && style.detailItemContent} ${!this.state.direction && style.taskDescriptionStyle}`} style={{ height: this.state.scrollHeight, overflow: 'auto',paddingRight:'0.1rem' }}>
            {data.taskDescription}
            </div>
            <div className={style.iconDirectio0n} onClick={this.onDirection}>
              {this.state.direction ? (<img src={Images.icon_top} />) : (<img src={Images.icon_bottom} />)}
            </div>
          </div>
          <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={style.detailItemTitle}>
              任务来源
            </div>
            <div className={style.detailItemContent} style={{ alignItems: 'flex-start' }}>
              {data.companyName}
            </div>
          </div>
          <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={style.detailItemTitle}>
              任务编号
            </div>
            <div className={style.detailItemContent} style={{ alignItems: 'flex-start' }}>
              {data.taskCode}
            </div>
          </div>
          <div className={`${style.detailItem} ${style.detailItemLine}`}>
            <div className={style.detailItemTitle}>
              任务状态
            </div>
            <div className={style.detailItemContent} style={{ alignItems: 'flex-start' }}>
              {data.taskStatusDescription}
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default TaskDetail;