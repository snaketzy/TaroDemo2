import React, { Component } from 'react';
import { TIME_LINE_MAP } from "../../utils/constant";
import style from './timeline.less';

/**
 * 时间轴
 * 需要的参数：
 * currentStep： 当前状态，传入的是数字，转换后变成对应的名称
 */
class Timeline extends Component {

  timelineList = ["已完成", "需求方确认", "收入待发放", "收入已发放"];

  render() {
    let { currentStep } = this.props;
    currentStep = TIME_LINE_MAP[currentStep];
    
    const dom = this.timelineList.map((ele, i) =>
      <div className={`${style.oneStep} ${currentStep === ele ? style.active : ""}`} key={i}>
        <div className={style.content}>
          <div>{ele}</div>
        </div>
        <div className={style.line}><div /><div /></div>
        <div className={style.dot}><div /></div>
      </div>
    );

    return (
      <div className={style.timeline}>
        {dom}
      </div>
    )
  }
}

export default Timeline;
