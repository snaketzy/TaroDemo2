import React from 'react';
import { Images } from '../../utils/images';
import { TIME_LINE_MAP } from "../../utils/constant";
import Api from "../../Api/api";
import Toast from "../../components/Toast";
import Alert from '../../components/Alert';
import Timeline from "./timeline";
import Head from '../../components/Header';
import style from "./taskDetail.less";

class TaskDetail extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      showModal: 0,               // 1.确认完成弹窗  2.取消任务弹窗
      cancelValue: "",            // 取消输入框值
      detail: {
        taskID: 0,                // 任务id
        taskName: "",             // 任务名称
        salary: "",               // 薪水
        positionName: "",         // 职位
        startTime: "",            // 开始时间
        endTime: "",              // 结束时间
        duration: "",             // 时长
        isAssignLocation: 0,      // 类型  0：线上任务 1：地址任务
        taskDescription: "",      // 任务描述
        companyName: "",          // 任务来源
        taskCode: "",             // 任务编码
        contactName: "",          // 联系人
        contactTel: "",           // 联系人电话
        projectFiles: "",         // 附件
        taskStatus: 0,            // 任务状态 100：未发布，150：待接单，200：进行中，250：待确认，300：待生成账单，350：待结算，400：已结算完成，450：平台已支付
        cancelReason: "",         // 取消原因
        cancelTime: "",           // 取消时间
        detailAddress: "",        // 地址
        leaveDetailAddress: "",   // 始发地地址
        arriveDetailAddress: "",  // 目的地地址
        extendType: 0,            // 岗位扩展属性类型 0：无，1：始发地-目的地，2：场所，3：物品
        extendProperty1: "",      // 物品对应的值
        taskLogId: 0,             // 取消的任务id
        payerCompanyName: "",     // 发包方
        salaryPayTime: "",        // 发放时间
        taskStatusDescription: "" // 任务完成状态描述
      }
    }
  }

  /**
   * 改变状态变量
   * @param   type   变量名
   * @param   value  值
   */
  onChangeState = (type, value) => {
    const currentModal = {...this.state.showModal};
    this.setState({
      [type]: value,
      ...(type === "showModal" ? {cancelValue: ""} : null)
    }, () => {
      if (type === "showModal" && !value && currentModal === 2) {
        window.scrollTo(0, 0);
      }
    });
  }

  /**
   * 取消输入框值改变方法
   */
  onValueChange = (e) => {
    const cancelValue = e.target.value;
    this.onChangeState("cancelValue", cancelValue);
  }

  /**
   * 查询详情
   */
  componentDidMount() {
    this.onSearchTaskDetail();
  }

  /**
   * 查询详情方法
   */
  onSearchTaskDetail = () => {
    const { taskID, taskLogId } = this.props;
    const that = this;
    Toast.loading();
    Api.getTaskDetail({
      taskID,
      taskLogId,
      lat: 0,
      lon: 0
    }, {
      success: res => {
        Toast.hide();
        const detail = res || that.state.detail;
        detail.taskDescription = detail.taskDescription.replace(/\\r/g, "<br />").replace(/\\n/g, "<br />");
        that.onChangeState("detail", detail);        
      }
    });
  }

  /**
   * 确认完成/取消任务
   * 接单调用的是列表中的onClickGetTask方法
   * showModal: 1.完成任务 2.取消任务
   */
  onSave = () => {
    const { detail: {taskID}, showModal, cancelValue } = this.state;
    const { dealTask } = this.props;
    const param = {taskId: taskID};
    if (showModal === 1) {
      dealTask(
        "finishTask",
        param,
        2,
      );
    } else if (showModal === 2) {
      if (!cancelValue.trim()) {
        Toast.info("请输入取消原因");
        return;
      }
      if (cancelValue.trim().length < 5) {
        Toast.info("请输入取消原因（不少于5个字）");
        return;
      }
      if (cancelValue.trim().length > 30) {
        Toast.info("不能大于30个字");
        return;
      }
      dealTask(
        "cancelTask",
        {
          ...param, 
          cancelReason: cancelValue.trim()
        },
        3,
      );
    }
    this.onChangeState("showModal", 0);
  }

  /**
   * 关闭弹窗
   * 注：
   * 关闭取消任务弹窗，先延时，作用是先让输入框失去焦点，键盘会回收，此时页面恢复，
   * 否则某些浏览器会键盘区域会有空白。
   */
  onCloseMOdal = () => {
    const { showModal } = this.state;
    if (showModal === 2) {
      setTimeout(() => {
        this.onChangeState("showModal", 0)
      }, 300);
      return;
    }
    this.onChangeState("showModal", 0)
  }
  
  /**
   * 主要变量说明：
   * picDom: 图片元素
   * addrDom: 地址元素
   * footerDom: 底部按钮元素
   * 
   * addrDom的逻辑：
   * extendType === 0,3
   *   |—— 是地址任务——显示任务地址，取detailAddress
   *   |—— 是线上任务——显示线上任务
   * extendType === 1,2
   *   |—— 状态已取消——显示任务地址，取detailAddress
   *   |—— 状态非取消
   *          |—— extendType === 1显示始发地，取leaveDetailAddress，同时显示目的地，取arriveDetailAddress
   *          |—— extendType === 2显示场所，取leaveDetailAddress
   * 
   */
  render() {
    const { detail, showModal, cancelValue } = this.state;
    const { goBack, taskLogId } = this.props;
    let picDom = null;  
    if (detail.projectFiles) {
      const arr = detail.projectFiles.split(",");
      const picListDom = arr.map((ele) =>
        <div key={ele}>
          <img src={ele} onClick={this.props.showPic.bind(this, arr)} />
        </div>
      );
      picDom = 
        <div className={style.pic}>
          {picListDom}
        </div>
    }
    const addrDom = [0,3].indexOf(detail.extendType) > -1
    ? detail.isAssignLocation
      ? <div className={`${style.row} ${style.long} ${style.addr}`}>
          <div>任务地址</div>
          <div>
            <div><img src={Images.addr} /></div>
            <div>
              {detail.detailAddress}
            </div>
          </div>
        </div>
      : <div className={`${style.row} ${style.type}`}>
          <img src={Images.taskType} />
          <span>线上任务</span>
        </div>  
    : <div>
        <div className={`${style.row} ${style.long} ${style.addr}`}>
          <div>
            {detail.taskLogId 
            ? "任务地址" 
            : (detail.extendType === 1 ? "始发地" : "场所")
            }
          </div>
          <div>
            <div><img src={Images.addr} /></div>
            <div>
              {detail.taskLogId 
              ? detail.detailAddress
              : detail.leaveDetailAddress
              }
            </div>
          </div>
        </div>
        {!detail.taskLogId && detail.extendType === 1
        ? <div className={`${style.row} ${style.long} ${style.addr}`}>
            <div>目的地</div>
            <div>
              <div><img src={Images.addr_g} /></div>
              <div>
                {detail.arriveDetailAddress}
              </div>
            </div>
          </div>
        : null
        }        
      </div>;
    let footerDom = null;
    if (detail.taskStatus === 150 && !detail.taskLogId) {
      footerDom =
        <div className={style.footer}>
          <button onClick={this.props.clickGetTask.bind(this, detail, 1)}>接单</button>
        </div>      
    } else if (detail.taskStatus === 200 && !detail.taskLogId) {
      footerDom = 
        <div className={style.footer}>
          <button onClick={this.onChangeState.bind(this, "showModal", 1)}>确认完成</button>
          <button onClick={this.onChangeState.bind(this, "showModal", 2)}>取消任务</button>
        </div>
    }
    const modalContent = showModal
    ? (showModal === 2
      ? <div className={style.cancelForm}>
          <textarea placeholder="输入取消原因（不少于5个字）" onChange={this.onValueChange} autoComplete="off" maxLength={30} />
          <div>{cancelValue.length} / 30</div>
        </div>
      : "您确认完成任务吗？"
      )
    : null   
    
    const height = (document.documentElement.clientHeight || document.body.clientHeight) + (showModal === 2 ? 500 : 0);

    return (
      <div className={style.taskDetail} style={{height}}>
        <Head title="任务详情" isShowLine={false} parent={this} goBack={goBack} />
        {!detail.taskLogId && detail.taskStatus > 200
        ? <div className={style.timeline}>
            <Timeline currentStep={detail.taskStatus} />
          </div>
        : null
        }
        <div className={style.detailContent}>
          <div className={style.row}>
            <div>任务名称</div>
            <div>{detail.taskName}</div>
          </div>
          <div className={`${style.row} ${style.salary}`}>
            <div>预计费用</div>
            {!+detail.salary
            ? <div>面议</div>
            : <div><span>¥ </span>{detail.salary}</div>
            }            
            <div><span>{detail.positionName}</span></div>
          </div>
          <div className={`${style.row} ${style.durationTime}`}>
            <div>任务时长</div>            
            <div>
              <p>{detail.startTime} 至</p>
              <p>{detail.endTime}</p>
            </div>
            <div>{detail.duration}</div>
          </div>
          {addrDom}
          <div className={`${style.row} ${style.multiRow}`}>
            <div>任务描述</div>
            <div dangerouslySetInnerHTML={{__html: detail.taskDescription}} />
          </div>
          {detail.extendType === 3
          ? <div className={`${style.row} ${style.item}`}>
              <div>物品</div>
              <div>{detail.extendProperty1}</div>
            </div>
          : null
          }
          <div className={`${style.row} ${style.multiRow}`}>
            <div>任务来源</div>
            <div>{detail.companyName}</div>
          </div>
          <div className={style.row}>
            <div>任务编号</div>
            <div>{detail.taskCode}</div>
          </div>
          {!detail.taskLogId && detail.taskStatus === 200
          ? <div className={`${style.row} ${style.contactName}`}>
              <div>联系人</div>
              <div>
                {detail.contactName}           
              </div>
              {detail.contactTel
              ? <a href={`tel:${detail.contactTel}`}><img src={Images.tel} /></a>
              : null
              }    
            </div>
          : null
          }
          {!detail.taskLogId && detail.taskStatus > 200
          ? <div className={style.row}>
              <div>任务状态</div>
              <div>{detail.taskStatusDescription}</div>
            </div>
          : null
          }          
          {detail.taskLogId
          ? [
              <div className={`${style.row} ${style.multiRow}`} key="cancel-reason">
                <div>取消原因</div>
                <div>{detail.cancelReason}</div>
              </div>,
              <div className={style.row} key="cancel-time">
                <div>取消时间</div>
                <div>{detail.cancelTime}</div>
              </div>
            ]
          : null
          }
          {!detail.taskLogId && detail.taskStatus === 450
          ? <div className={style.row}>
              <div>发放时间</div>
              <div>{detail.salaryPayTime}</div>
            </div>
          : null
          }
          <div className={`${style.row} ${style.multiRow} ${style.payCompany}`}>
            <div>任务发包方</div>
            <div>{detail.payerCompanyName || "--"}</div>
          </div>
          {!detail.taskLogId && detail.taskStatus === 200
          ? picDom
          : null
          }
        </div>
        {footerDom}
        {showModal 
        ? <Alert
            isShow={true} 
            onOk={this.onSave} 
            onCancel={this.onCloseMOdal} 
            cancelText="取消" 
            okText={showModal === 2 ? "提交" : "确定"} 
            title={showModal === 2 ? "申请取消任务" : null}
            btnType={showModal === 2 ? "row" : null}
            content={modalContent}
          />
        : null
        }        
      </div>
    )
  }
}
export default TaskDetail;
