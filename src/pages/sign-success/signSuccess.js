import React, { Component } from "react";
import { Images } from "../../utils/images";
import style from "./signSuccess.less";

class SignSuccess extends Component {

  componentDidMount() {
    const taskUrlParams = localStorage.getItem("taskUrlParams");
    let time = 2;
    const t = setInterval(() => {
      if (!time) {
        clearInterval(t);
        window.location.hash = `#/tasklist?${taskUrlParams}`;
      }
      time--;
    }, 1000);
  }

  render() {
    return(
      <div className={style.success} style={{height: document.documentElement.clientHeight || document.body.clientHeight}}>
        <div>
          <img src={Images.hasSign} />
          <p>恭喜你，签约成功！</p>
        </div>
      </div>
    );
  }
}

export default SignSuccess;
