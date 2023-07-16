import React,{Component} from 'react';
import style from './carousel.less';

/**
 * 工薪记归一项目新增功能
 * 只需传入图片数组即可
 */
class Carousel extends Component{

  startPst = 0;                     // 存储滑动开始位置
  endPst = 0;                       // 存储滑动结束位置

  constructor(props) {
    super(props);
    this.state = {
      index: 0                      // 首张图片索引
    }
  }
  
  /**
   * 页面切换
   * 第一张不能往前翻，最后一张不能往后翻
   * @param   pageIndex   要跳转的页面数量，目前就两个值： 1.下一张  -1.前一张
   */
  onTurnPage = (pageIndex) => {
    let { index } = this.state;
    const { images } = this.props;
    if ((index === images.length - 1 && pageIndex > 0) || (!index && pageIndex < 0)) {
      return;
    }
    index += pageIndex;
    this.setState({index});
  };

  /**
   * 触摸动作开始，取起始位置
   */
  onTouchStart = (e) => {
    this.startPst = e.touches[0].pageX;
  }

  /**
   * 触摸动作结束，取结束位置，
   * 结束位置减开始位置大于50，执行页面切换。
   */
  onTouchEnd = (e) => {
    this.endPst = e.changedTouches[0].pageX;
    const num = this.endPst - this.startPst;
    if (Math.abs(num) > 50) {
      this.onTurnPage(num < 0 ? 1 : -1);
    }
  }

  render() {
    const { images } = this.props;
    const { index } = this.state;
    const width = document.documentElement.clientWidth || document.body.clientWidth;
    let ulStyle = {
      width: images.length * width,
      left: index * -width,
    };
    const picDom = images.map((ele, i) =>
      <li className={style.onePic} key={i} style={{width}}>
        <img src={ele} />
      </li>
    );

    return (
      <div className={style.previewPic}>
        <p>{index + 1} / {images.length}</p>
        <div className={style.carousel} onTouchStart={this.onTouchStart} onTouchEnd={this.onTouchEnd}>
          <ul className={style.allPic} style={ulStyle}>
            {picDom}
          </ul>
          <div className={`${style.arrow} ${style.arrowLeft}`} onClick={this.onTurnPage.bind(this, -1)}>
            <span>＜</span>
          </div>
          <div className={`${style.arrow} ${style.arrowRight}`} onClick={this.onTurnPage.bind(this, 1)}>
            <span>＞</span>
          </div>
        </div>
      </div>      
    );
  }
};

export default Carousel;
