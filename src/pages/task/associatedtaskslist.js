import React, { Component } from 'react';
import style from './associatedtaskslist.less';
import Header from '../../components/Header';
import Timeline from './timeline'
import { Images } from '../../utils/images';
import Api from '../../Api/api';
import Toast from '../../components/Toast';
import { getUrlParam ,getUrlHash} from '../../utils/commonUtil'

class AssociatedTasksList extends Component {
  scrollObj = {}; 
    state = {
        dataList : [],
        pageIndex : 0,
        totalPages : 0,
        scrollTop: 0,
      }
    queryRelationTaskDetailByBill = () => {
        var that = this;
        let { dataList,pageIndex} = this.state;
        let requestParam = {
          billId: getUrlParam('billId'),
          pageNo: pageIndex+1,
          pageSize:25,
        };
        if(pageIndex == 0){
          Toast.loading();
        }
        Api.queryRelationTaskDetailByBill(requestParam,{
          success: function (res) {
              Toast.hide();
              that.setState({
                pageIndex:res.pageIndex,
                totalPages:res.totalPages,
                dataList: [...dataList, ...res.records],
              }); 
          },
          fail: function (res) {
              Toast.hide();
          }
        })
      }
    
      componentDidMount() {
        document.documentElement.style.overflow = "hidden";
        this.queryRelationTaskDetailByBill();
        this.onSetScroll();
      }

      onItemClick = (item) => {
        var urlHash = getUrlHash();
        this.props.history.push(`/tasklist?${urlHash}&taskId=${item.taskID}`);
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

  componentWillUnmount() {
    document.documentElement.style.overflow = "auto";
  }
 /**
   * 滚动条方法
   * 瀑布加载
   */
  onScroll = (e) => {
    const dom = e.srcElement ? e.srcElement : e.target;
    const { pageIndex,totalPages } = this.state;
    if ((dom.scrollHeight === dom.scrollTop + dom.clientHeight) && pageIndex < totalPages) {
      this.queryRelationTaskDetailByBill();
    }
  }

  goBack = () => {
    let openId = getUrlParam('openId')|| localStorage.getItem('openId');
    let clientId = getUrlParam('clientId') || localStorage.getItem('clientId');
    this.props.history.push(`/incomedetails?&billId=${getUrlParam('billId')}&date=${getUrlParam('date')}&openId=${openId}&clientId=${clientId}`);
  }

      render(){
        const { dataList } = this.state;
        const listHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 46;
        return (
            <div className={style.container}>
                <Header title='关联任务' parent={this} goBack = {this.goBack}/>
                {dataList == null || dataList.length == 0 ? (
                    <div className={style.noAccountWrap}>
                        <img src={Images.icon_empty} />
                        <span>您还没有关联任务</span>
                    </div> 
                ):(  <div className={`${style.listItemWrap} list-account`} style={{height: listHeight}}>{
                            Object.keys(dataList).length > 0 && dataList.map((item, index) => {
                      return (
                        <div className = {style.itemView} onClick={this.onItemClick.bind(this, item)} key = {index}>
                            <div className = {style.showMoneyItem} >
                                <span className = {style.money}>{'¥'+item.salary}</span>
                                <span className = {style.category}>{item.positionName}</span>
                            </div>
                            <div className = {style.taskName}> {item.taskName} </div>
                            {
                              (item.detailAddress)
                              ?<div className = {style.userLocation}>
                                <img src={Images.icon_location} />
                                <span >{item.detailAddress}</span>
                              </div>
                              :<div className = {style.onLineTask}>
                                <img src={Images.icon_online} />
                                <span >{"线上任务"}</span>
                              </div>
                            }
                            
                            <div className = {style.userDate}>
                                <div className = {style.dateLeft}>
                                    <img src={Images.icon_time} />
                                    <span >{item.startTime} 至 <br />{item.endTime}</span>
                                </div>
                                <div className = {style.dateRight}>{item.duration}</div>
                            </div>
                            <div className = {style.companyName}>{item.companyName}</div>
                            <div className = {style.statusTextTips}>
                              {item.taskStatusDescription}
                            </div>
                        </div>                   
                      )
                  })
                  }
                </div>)
              
          }
            </div>
    )
    }
}
export default AssociatedTasksList;