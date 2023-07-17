import React, { Component } from "react";
import { Images } from '../../utils/images';
import { getUrlAllParam, getUrlHash } from '../../utils/commonUtil';
import { SIGN_SUCCESS_PAGE } from "../../utils/constant";
import Api from "../../Api/api";
import Toast from "../../components/Toast";
import Alert from '../../components/Alert';
import Timeline from "./timeline";
import Head from '../../components/Header';
import TaskDetail from "./taskDetail";
import style from "./taskList.less";

class TaskList extends Component {

  tabList = ["待接单", "进行中", "已完成", "已取消"];         // 标签内容
  scrollObj = {};                                         // 滚动条元素

  /**
   * 初始化变量
   */
  constructor(props) {
    super(props);
    this.state = {
      taskID: 0,                    // 当前任务id，大于0时显示详情页面，需要传入详情组件查询任务信息
      taskLogId: 0,                 // 当前任务是否已取消，大于0说明已取消，需要传入详情组件查询已取消任务的信息
      isFaker: 0,                   // 是否真实信息，接单按钮需要用到
      status: 0,                    // 当前标签下标（任务的状态: 0.待接单  1.进行中  2.已完成  3.已取消）
      positionId: 0,                // 职位id
      autoOrder: 0,                 // 自动接单状态 1.已开启  0.未开启
      showModal: 0,                 // 显示提示弹窗 2.开启自动接单  3.关闭自动接单  4.需要签约
      scrollTop: 0,                 // 滚动条位置，详情页面返回后需要重新设置滚动条位置
      taskList: [],                 // 任务列表
      pageIndex: 0,                 // 当前页
      pageSize: 10,                 // 每页条数
      totalPages: 0,                // 总页数
      fromAssociatedPage: false,    // 从关联任务页面进来的直接显示详情页面
      econtractCheck: 0,            // 检查签合同的状态  为2需要再调接口显示签合同页面
      econtractText: "",            // 检查签合同的文案
      imageList: [],                // 点击查看图片预览
      detailKey: 0,                 // 详情页面的key值，具体作用详见onDealTask注释
      companyId: 0,                 // 每个任务中的公司id
      showEmpty: false,             // 是否显示无数据内容
    }
  }

  /**
   * 设置自动接单方法
   * 该方法要传入弹窗中的确认按钮
   */
  onSetAutoOrder = () => {
    const { autoOrder } = this.state;
    Toast.loading("正在设置");
    Api.setAutoOrder(autoOrder ? "off" : "open", {
      success: res => {
        Toast.hide();
        Toast.success(`已${autoOrder ? "关闭" : "开启"}自动抢单`);
        this.onGetUserInfo();
      }
    });
  }

  /**
   * 查询任务列表
   * 查询用户信息（主要获取自动接单状态）
   * 存储openId
   * 设置滚动方法
   * 如果地址中有taskId，说明是从关联任务页面进来的，直接显示详情页面，
   * 并且详情中的返回按钮是调用onGoBackToAssociatedtaskslist方法返回关联任务页面
   */
  componentDidMount() {
    document.documentElement.style.overflow = "hidden";
    const urlParam = getUrlAllParam();
    if (urlParam && Object.keys(urlParam).indexOf("taskId") > -1) {
      this.onChangeState({
        taskID: urlParam.taskId,
        fromAssociatedPage: true
      })
      return;
    }
    let openId = urlParam && urlParam.openId ? urlParam.openId : "";
    if (openId) {
      localStorage.setItem("openId", openId || "");
    }
    this.onSearchTaskList();
    this.onGetUserInfo(); 
    this.onSetScroll();
  }

  componentWillUnmount() {
    document.documentElement.style.overflow = "auto";
  }

  /**
   * 查询任务列表
   */
  onSearchTaskList = () => {
    const that = this;
    Toast.loading();
    let { taskList, pageIndex, pageSize, status } = this.state;
    Api.getTaskList({
      pageIndex: pageIndex + 1,
      pageSize,
      status,
      lon: 0,
      lat: 0,
      source: 0,
      totalType: 0,
      clientId: 0
    }, {
      success: res => {
        Toast.hide();
        let list = res.records ? res.records : [];
        that.onChangeState({
          pageIndex: res.pageIndex || 0,
          taskList: [...taskList, ...list],
          totalPages: res.totalPages || 0,
          showEmpty: !list.length
        });
      }
    });
  }
  
  /**
   * 查询当前用户信息，主要获取是否自动接单
   */
  onGetUserInfo = () => {
    const that = this;
    Api.getUserInfo({
      success: res => {
        that.onChangeState("autoOrder", res && res.autoGetTask !== null && res.autoGetTask !== undefined ? res.autoGetTask : 0)
      }
    });
  }

  /**
   * 设置列表滚动条的滚动方法
   */
  onSetScroll = () => {
    const { scrollTop } = this.state;
    const t = setInterval(() => {
      const dom = document.querySelector(".list-task");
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
    const { pageIndex, totalPages } = this.state;
    if ((dom.scrollHeight === dom.scrollTop + dom.clientHeight) && pageIndex < totalPages) {
      this.onSearchTaskList();
    }
  }

  /**
   * 改变状态变量
   * @param   type   变量名
   * @param   value  值
   * 当type为字符串时，状态改变逻辑：
   * status:    改变标签状态，同时清空列表、当前页、滚动条位置； 改变完成后重新设置滚动条、重新查询列表
   * autoOrder: 改变是否自动接单，同时关闭弹窗
   * taskID:    改变任务id，在值改变后，也就是在详情页返回（执行goBack，此时value传0，关闭详情页），重新设置滚动条
   */
  onChangeState = (type, value = "") => {
    if (typeof(type) === "string") {
      this.setState({
        [type]: value,
        ...(type === "status" ? {taskList: [], pageIndex: 0, scrollTop: 0, showEmpty: false} : null),
        ...(type === "autoOrder" ? {showModal: 0} : null),
      }, () => {
        if (type === "status") {
          this.onSetScroll();
          this.onSearchTaskList();
        } else if (type === "taskID" && !value) {
          this.onSetScroll();
        }
      })
    } else {
      this.setState(type);
    }    
  }

  /**
   * 打开接单弹窗
   * 注：
   * 1. 由于需要把接单方法传入弹窗中，所以必须要改变taskID，
   * 但此时不能打开详情页面，所以这里把taskID设为负数即可避免打开详情页面。
   * 2. 此方法在列表页使用，同时也要传入详情页使用，在详情页面点击时，不更新taskID
   * @param   record     单条任务对象
   * @param   clickFrom  是列表页点击还是详情页点击，0.列表页（需要更新taskID）  1.详情页(taskID已有值，不需要再更新)
   */
  onClickGetTask = (record, clickFrom, e) => {
    e.stopPropagation();
    this.setState({
      isFaker: record.isFaker,
      positionId: record.positionID,
      companyId: record.companyID,
      ...(!clickFrom ? {taskID: -record.taskID}: null)
    }, () => {
      this.onTaskCheck();
    });
  }

  /**
   * 接单前校验用户是否需要签合同
   * econtractCheck === 2 时查询第三方的合同地址，并显示该地址
   */
  onTaskCheck = () => {
    const that = this;
    Toast.loading();
    const { positionId, companyId } = this.state;
    Api.taskCheck({
      positionId,
      companyId
    }, {
      success: res => {
        Toast.hide();
        if (res && res.econtractCheck !== null && res.econtractCheck !== undefined) {
          if (res.econtractCheck === 2) {
            that.onChangeState({
              showModal: 4,
              econtractCheck: res.econtractCheck,
              econtractText: res.econtractText
            });
          } else {
            that.onGetTast();
          }
        }
      }
    })
  }

  /**
   * 查询合同地址，并显示
   */
  onMakeContract = () => {
    const that = this;
    Toast.loading();
    const { positionId, companyId } = this.state;
    localStorage.setItem("taskUrlParams", getUrlHash());
    Api.makeContract({
      positionId,
      cid: companyId,
      returnUrl: `${SIGN_SUCCESS_PAGE}hassign`
    }, {
      success: res => {
        that.onChangeState({
          showModal: 0
        });
        Toast.hide();
        let url = res.signURL;
        if (url.indexOf('openapi.bestsign.info') > -1) {
          url = url.replace('openapi.bestsign.info', 'jdxcx.testweb.viphrm.com');
        } else {
          if (url.indexOf('openapi.bestsign.cn') > -1) {
            url = url.replace('openapi.bestsign.cn', 'jdxcx.apph5.viphrm.com');
          }
        }
        window.location.href = url;        
      }
    })
  }

  /**
   * 点击接单按钮
   * 并重新设置滚动条，此方法在onChangeState中
   */
  onGetTast = () => {
    const { taskID, isFaker } = this.state;
    this.onDealTask(
      "getTask", 
      {
        taskId: Math.abs(taskID), 
        isFaker
      },
      1
    );  
  }

  /**
   * 执行列表中的接单、详情中的接单、确认完成、取消任务的方法。
   * 不仅在列表中使用此方法，同时要传入详情组件使用。
   * 注：
   * 如果在详情页面，由于taskID不会改变，所以完成操作后需要更新detailKey，才会重新渲染详情页面，从而触发查询详情的方法。
   * @param     apiName      执行接口的名称
   * @param     parms        入参
   * @param     nextStatus   下一个需要查询的任务状态:  接单完成后查询进行中列表；  完成任务后查询已完成列表；  取消完成后查询已取消列表
   */
  onDealTask = (apiName, params, nextStatus) => {
    const that = this;
    Toast.loading("正在处理中");
    Api[apiName](params, {
      success: res => {
        Toast.hide();
        if (!res || res.code === undefined || res.code === null) {
          Toast.success(apiName === "finishTask" ? "任务确认完成" : (apiName === "cancelTask" ? "任务取消成功" : "操作完成"));
        } else {
          if (res.code === 0) {
            Toast.success(res.msg || (apiName === "finishTask" ? "任务确认完成" : (apiName === "cancelTask" ? "任务取消成功" : "操作完成")));
          } else {
            Toast.info(res.msg || "操作失败");
            return;
          }
        }
        setTimeout(() => {
          that.setState({
            showModal: 0,
            status: nextStatus,
            taskList: [], 
            pageIndex: 0, 
            scrollTop: 0,
            taskID: params.taskId,
            taskLogId: nextStatus === 3 ? +res : 0,
            detailKey: new Date().getTime()
          }, () => {
            that.onSearchTaskList();
          });
        }, 2000);        
      }
    })
  }

  /**
   * 点击任务详情
   * @param    record   当前任务对象
   */
  onOpenDetail = (record) => {
    this.onChangeState({
      taskID: record.taskID, 
      taskLogId: record.taskLogId, 
      scrollTop: this.scrollObj.scrollTop || 0
    });
  }

  /**
   * 返回关联账单页面
   */
  onGoBackToAssociatedtaskslist = () => {
    this.props.history.push(`/associatedtaskslist?${getUrlHash()}`);
  }

  /**
   * 显示图片预览
   * @param    imageList    图片数组
   */
  onShowPic = (imageList, e) => {
    e.stopPropagation();
    this.onChangeState("imageList", imageList);
  }

  /**
   * 返回首页
   */
  onGoBack = () => {
    this.props.history.push(`/main?${getUrlHash()}`);
  }
  
  /**
   * 详情页返回，要等待键盘回收时页面高度恢复后再返回
   */
  onDetailGoback = () => {
    setTimeout(() => {
      this.onChangeState("taskID", 0);
    }, 300);
  }

  /**
   * 主要变量说明
   * setBtnDom:    根据不同任务状态设置底部按钮元素
   * taskListDom:  任务列表元素
   * modalTitle:   传入弹窗中的标题
   * modalContent: 传入弹窗中的内容
   */
  render() {
    const { status, autoOrder, taskList, showModal, taskID, taskLogId, fromAssociatedPage, econtractText, signURL, imageList, detailKey, showEmpty } = this.state;
    const tabListDom = this.tabList.map((ele, i) =>
      <div key={i} onClick={this.onChangeState.bind(this, "status", i)} className={i === status ? style.current : ""}>{ele}</div>     
    );    
    const setBtnDom = (record) => {
      let btnDom = null;
      switch (status) {
        case 0: {
          btnDom =
            <div className={style.btn}>
              <button onClick={this.onClickGetTask.bind(this, record, 0)}>接单</button>
            </div>;        
          break;
        }
        case 1: {
          const arr = record.projectFiles ? record.projectFiles.split(",") : [];
          let picListDom = null;
          if (arr.length) {
            picListDom = arr.map((ele) => 
              <div key={ele}>
                <img src={ele} onClick={this.onShowPic.bind(this, arr)} />
              </div>
            );
          }
          btnDom = <div className={style.pic}>{picListDom}</div>
          break;
        }
        case 2: {
          btnDom = <Timeline currentStep={record.taskStatus} />;
          break;
        }
        case 3: {
          btnDom = 
            <div className={style.cancel}>
              <div>取消原因：{record.cancelReason}</div>
              <div>取消时间 {record.cancelTime}</div>
            </div>
          break;
        }
      }
      return btnDom;
    };    
    const taskListDom = taskList.map((ele, i) =>
      <div className={style.order} key={i} onClick={this.onOpenDetail.bind(this, ele)}>
        <div className={style.title}>
          {!+ele.salary
          ? <div>面议</div>
          : <div><span>¥ </span>{ele.salary}</div>
          }          
          <div>{ele.positionName}</div>
        </div>
        <div className={style.taskName}>{ele.taskName}</div>
        {[0,3].indexOf(ele.extendType) > -1
        ? ele.isAssignLocation
          ? <div className={style.taskAddr}>
              <div>
                <div><img src={Images.addr} /></div>
                <div>
                  {ele.detailAddress}
                </div>
              </div>
            </div>
          : <div className={style.taskType}>
              <img src={Images.taskType} />
              <span>线上任务</span>
            </div>  
        : <div>
            <div className={style.taskAddr}>
              <div>
                <div><img src={Images.addr} /></div>
                <div>
                  {ele.taskLogId 
                  ? ""
                  : (ele.extendType === 1 ? "始发地：" : "场所：")
                  }
                  {ele.taskLogId 
                  ? ele.detailAddress
                  : ele.leaveDetailAddress
                  }
                </div>
              </div>
            </div>
            {!ele.taskLogId && ele.extendType === 1
            ? <div className={style.taskAddr}>
                <div>
                  <div><img src={Images.addr_g} /></div>
                  <div>
                    目的地：
                    {ele.arriveDetailAddress}
                  </div>
                </div>
              </div>
            : null
            }        
          </div>
        }
        <div className={style.taskTime}>
          <div>
            <img src={Images.icon_time} />
          </div>            
          <div>
            <p>{ele.startTime} 至</p>
            <p>{ele.endTime}</p>
          </div>
          <div>{ele.duration}</div>
        </div>
        <div className={style.company}><span>{ele.companyName}</span></div>
        {setBtnDom(ele)}
      </div>
    );
    const okText = showModal === 2 ? "同意并开启" : (showModal === 4 ? "去签约" : "确定");
    const btnType = showModal === 2 || showModal === 4 ? "col" : null;
    const modalTitle = showModal === 2 ? "开启自动抢单" : (showModal === 4 ? "接单前需要完成以下要求" : null);
    const modalContent = [2, 4].indexOf(showModal) > -1
    ? (showModal === 2
      ? <div>
          <div>• “自动抢单”功能针对您关注的及关注您的需求方订单。</div><br />
          <div>• 如您有待签约合同、未缴纳的押金、未缴纳的会员保障服务费等未完成操作，则部分订单将无法使用该功能。</div><br />
          <div>• 如“多人抢单”的，则平台将通过抢单者过往的接单行为等，自动提示是否抢单成功。</div>
        </div>
      : <div className={style.signText}>
          <span>
            <img src={Images.hasSign} />
          </span>
          <div>
            <p>电子签约</p>
            <p>{econtractText}</p>
          </div>          
        </div>
      )
    : "您是否确认关闭自动抢单功能？关闭后需手动进行接单"

    return (
      <div>
        {taskID < 1
        ? <div className={style.taskList} style={{ height: document.documentElement.clientHeight || document.body.clientHeight }}>
            <Head title="任务" isShowLine={false} parent={this} goBack={this.onGoBack} />
            <div className={style.tab}>
              {tabListDom}
            </div>
            {!status
            ? <div className={style.autoOrder}>
                <div>自动抢单</div>
                <div onClick={this.onChangeState.bind(this, "showModal", autoOrder ? 3 : 2)} className={`${autoOrder ? style.auto : ""}`}><span /></div>
              </div>
            : null
            }
            {taskList.length
            ? <div className={`${style.listArea} list-task`}>
                {taskListDom}
              </div>
            : (showEmpty
              ? <div className={style.noData}>
                  <img src={Images.icon_empty} />
                  <div>暂无数据</div>
                </div>
              : null
              )
            }
          </div>
        : <TaskDetail
            goBack={fromAssociatedPage ? this.onGoBackToAssociatedtaskslist : this.onDetailGoback}
            taskID={taskID}
            taskLogId={taskLogId}
            dealTask={this.onDealTask}
            clickGetTask={this.onClickGetTask}
            showPic={this.onShowPic}
            key={detailKey}
          />
        }
        {showModal
        ? <Alert
            isShow={true}
            onOk={[2, 3].indexOf(showModal) > -1 ? this.onSetAutoOrder : this.onMakeContract}
            onCancel={this.onChangeState.bind(this, "showModal", 0)}
            cancelText="取消"
            okText={okText}
            title={modalTitle}
            content={modalContent}
            btnType={btnType}
          />
        : null
        }
        {imageList.length
        ? <Alert
            isShow={true}
            imageList={imageList}
            onCancel={this.onChangeState.bind(this, "imageList", [])}
          />
        : null
        }
      </div>
    );
  }
}

export default TaskList;
