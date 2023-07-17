import { Component, PropsWithChildren } from 'react'
import { View, Button, Text } from '@tarojs/components';
import { getUrlHash, getUrlAllParam, mobileSecret, usernameSecret } from '../../utils/tools';
import { AtButton, AtMessage, AtToast } from 'taro-ui';
// import "taro-ui/dist/style/components/button.scss" // 按需引入
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';
import * as Api from "../../services/main";
import './Index.less';
import Taro from '@tarojs/taro';
import { SIGN_SUCCESS_PAGE } from '../../common/constants';
import Alert from '../../components/Alert';
import Header from '../../components/Header';
import { Images } from '../../utils/images';


interface OwnState {
  result: any;
  balance: string;
  isShowBalance: boolean;
  isShowBindBank: boolean;
  isShowVoucher: boolean;
  signURL: string;
  voucherData: any;
  /**判断是否要显示返回箭头 */
  isHideBack: boolean;
  showToast: boolean;
}

@connect(({ appState ,mainState }: ApplicationState) => {
  return ({
    appState,
    mainState
  })
})


/**工薪记首页模块 */
export default class Index extends Component<PropsWithChildren, OwnState> {
  lock: boolean;
  
  constructor(props) {
    super(props);
    this.state = {
        result: {},
        balance: '',
        isShowBalance: true,
        isShowBindBank: false,
        isShowVoucher: false,
        signURL: '',
        voucherData: {},
        isHideBack: true,
        showToast: false
    }
    this.lock = false;
}

  componentWillUnmount () { 
    this.lock = true;
  }

  

  componentDidShow () { }

  componentDidHide () { }

  componentDidMount() {
    this.getUserInfo();

    //判断是否要显示返回箭头
    let clientId = localStorage.getItem('clientId');
   
    /**
     * 生产
        公司名称：四川鲸彩世界传媒有限公司
        CID：215151191

        预生产
        公司名称：七十二传媒有限公司
        CID：261651481
     */
    if (clientId == '215151191' || clientId == '261651481' || clientId == '254867433') {
        this.setState({
            isHideBack: false
        })
    }
  }

  /**获取用户信息 */
  public getUserInfo = () => {
    const { mainState } = this.props;
    const that = this;

    this.props.dispatch({
      type: 'appState/updateState',
      payload: {
        selectBankInfo: {}
      }
    })

    if (!this.lock) {
        Api.getMainUserInfo({}, {
            success: function (res) {
                that.setState({
                    result: res,
                    balance: res.amount,
                    isShowBalance: mainState.isShowBalance
                });
                that.props.dispatch({
                  type: 'appState/updateState',
                  payload: {
                    userInfo:res
                  }
                })
                // this.verificationIdentity(res.identityStatus);
            },
            // fail: function() {
            //   // Taro.navigateTo({url:"index"})
            // }
        });
    }
  }

  /**体现 */
  public fetchWithdraw = () => {
    const that = this;
    Api.fetchWithdraw({ returnUrl: `${SIGN_SUCCESS_PAGE}hassign` }, {
        success: function (res) {
            if (res.status > 0) {
                that.setState({
                    voucherData: res,
                    isShowVoucher: res.status > 0,
                });
            } else {
                that.jumpView();
            }
        }
    });
  }

  public jumpView = () => {
    const { result } = this.state;
    if (result.cardNum == 0) {
        this.setState({
            isShowBindBank: true
        });
        return;
    } else {
        Taro.navigateTo({url: `/withdraw?${getUrlHash()}` });
    }
  }

  /**验证实名状态 */
  public verificationIdentity = (identityStatus) => {
    var urlHash = getUrlHash();
    switch (identityStatus) {
        case 0://未实名
            Taro.navigateTo({url:`/realname?${urlHash}`});
            break;
        case 1://已实名，未上传图片
            Taro.navigateTo({url:`/realname?${urlHash}`});
            break;
        case 2://已实名，已上传图片
            break;
        case 3://身份证即将过期
            break;
        case 4://已过期
            break;
        case 5://认证中
            break;
        case 6://认证失败
            break;
    }
  }

  // 余额显示隐藏切换
  public toggleBalance = () => {
    this.setState({
        isShowBalance: !this.state.isShowBalance
    }, () => {
        const { isShowBalance } = this.state;
        // localStorage.setItem("isShowBalance", `${isShowBalance}`);
        this.props.dispatch({
          type: 'mainState/updateState',
          payload: {
            isShowBalance
          }
        })
    });
  }

  /**余额明细 */
  toBalance = () => {
    var urlHash = getUrlHash();
    Taro.navigateTo({url:`/balancelist?${urlHash}`});
  }

  /**银行卡列表 */
  public toBankList = () => {
      var urlHash = getUrlHash();
      Taro.navigateTo({url:`/bindbank?${urlHash}`});
  }

  /**合同列表 */
  public toContract = () => {
      var urlHash = getUrlHash();
      Taro.navigateTo({url:`/contractcountlist?${urlHash}`});
  };

   /**设置支付密码 */
   public toSettingPwd = () => {
    var urlHash = getUrlHash();
    const { result } = this.state;
    if (result.isSettingPayPwd == 1) {
        //已设置
        Taro.navigateTo({url:`/forgetpwdmain?${urlHash}`});

    } else if (result.isSettingPayPwd == 0) {
        //未设置
        Taro.navigateTo({url:`/settingpwd?${urlHash}&mobile=${result.mobile}&type=7`});
    }
  }

  /**打电话 */
  public onCall = () => {
    window.location.href = `tel:4008209911`;
  }

  /**已实名页面 */
  public realnameAction = () => {
    const { result } = this.state;
    var urlHash = getUrlHash();

    if (result.identityStatus == 0) {
        Taro.navigateTo({url:`/realname?${urlHash}`});
    }
    else if (result.identityStatus == 1) {
      Taro.navigateTo({url:`/idcardrealname?${urlHash}`});

    } else {
      Taro.navigateTo({url:`/realnameFinish?${urlHash}&name=${result.realName}&cardNo=${result.identityNumber}`});
    }
  }

  /**换绑手机号 */
  public changeMobileAction = () => {
    const { result } = this.state;
    if (result.mobile) {
        var urlHash = getUrlHash();
        Taro.navigateTo({url:`/changeMobilesure?${urlHash}&mobile=${result.mobile}`});
    }
  }

  /**任务列表 */
  toTask = () => {
    var urlHash = getUrlHash();
    Taro.navigateTo({url:`/tasklist?${urlHash}`});
  }

  /**账单列表 */
  toAccount = () => {
      var urlHash = getUrlHash();
      Taro.navigateTo({url:`/accountlist?${urlHash}`});
  }

  /**提现 */
  onWithdraw = () => {
      this.fetchWithdraw();
  }

  /** 去绑卡 */
  onOk = () => {
      var urlHash = getUrlHash();
      Taro.navigateTo({url:`/addcard?${urlHash}`});
  }

  /**取消 */
  onCancel = () => {
      this.setState({
          isShowBindBank: false
      });
  }
  /**取消 */
  onCancelVoucher = () => {
      this.setState({
          isShowVoucher: false
      });
  }

  /**去签署 */
  onOkVoucher = () => {
      var that = this;
      this.setState({
          isShowVoucher: false,
          signURL: that.state.voucherData.url
      }, () => {
          let signUrl = that.state.signURL;
          if (signUrl.indexOf('openapi.bestsign.info') != -1) {
              signUrl = signUrl.replace('openapi.bestsign.info', 'jdxcx.testweb.viphrm.com');
          } else {
              if (signUrl.indexOf('openapi.bestsign.cn') != -1) {
                  signUrl = signUrl.replace('openapi.bestsign.cn', 'jdxcx.apph5.viphrm.com');
              }
          }
          window.location.href = signUrl;
      });
  }

  renderIdentityStatus = (status) => {
      if (status == 0) {
          return <span style={{ color: "#FF7182", lineHeight: "0.4rem" }}>未实名</span>;
      }
      else if (status == 1) {
          return <span style={{ color: "#FF7182", lineHeight: "0.4rem" }}>请完善实名信息</span>;
      }
      else if (status == 4) {
          return <span style={{ color: "#FF7182", lineHeight: "0.4rem" }}>已过期</span>;
      }
      else {
          return "已实名";
      }
  }

  getBlankNumber = (bankCardNo) => {
      var bankCardNoVal = '';
      for (var i = 0; i < bankCardNo.length - 4; i++) {
          bankCardNoVal = bankCardNoVal + "*"
      }
      return bankCardNoVal + bankCardNo.substring(bankCardNo.length - 4, bankCardNo.length);
  }

  /**返回 */
  goBack = () => {
      wx.miniProgram.switchTab({
          url: '/pages/my/index'
      })
  }

  
  render () {
    const page = document.querySelector(".taro_page");
    page?.setAttribute("style","background:#f2f2f2")
    const { result, isShowBalance, balance, isShowBindBank, isShowVoucher, voucherData, signURL, isHideBack } = this.state;
    const themeConfig = this.props.appState.themeConfig;
    
    return (
      <View>
        <div>
          <Alert isShow={isShowBindBank} onOk={this.onOk} onCancel={this.onCancel} cancelText='取消' okText='去设置' content='您当前暂未绑定银行卡，无法提现，是否前去绑定银行卡？' />
          <Alert isShow={isShowVoucher} onOk={this.onOkVoucher} onCancel={this.onCancelVoucher} cancelText='取消' okText='去签署' content={voucherData.hint} />
          <Header title={themeConfig && themeConfig.title} parent={this} isHideBack={isHideBack} goBack={this.goBack} />
         
          <div className="mainContainer">
              <div className="topInfo" style={{ backgroundColor: themeConfig && themeConfig.theme }}>
                  <div className="nameInfo">
                      <span className="name">{result.realName && usernameSecret(result.realName)}</span>
                      <div className="nameState">{result.isRealNameAuth == 1 ? '已实名' : '未实名'}</div>
                  </div>
                  <div className="balanceInfo">
                      <span className="balanceText">余额（元）</span>
                      <img
                          src={isShowBalance == true ? Images.icon_eye_show : Images.icon_eye_hide}
                          style={{ height: isShowBalance == true ? '0.2rem' : '0.16rem' }}
                          onClick={this.toggleBalance}
                      />
                  </div>
                  <div className="moneyInfo">
                      <span className="money">{isShowBalance == true ? balance : '******'}</span>
                      {/* <span className={style.money}>{balance || '0.00'}</span> */}
                      <div className="btn" onClick={this.onWithdraw}>提现</div>
                  </div>
                  <div className="balanceListBtn" onClick={this.toBalance}>{'余额明细 >'}</div>
                  <div className="bankNumber" >
                      {result.bankName != null && result.bankCardNo != null ? result.bankName + ' ' + (isShowBalance == true ? result.bankCardNo : this.getBlankNumber(result.bankCardNo)) : ''}
                  </div>
              </div>

              <div className="itemWrap">
                  {
                      (themeConfig && themeConfig.taskMenu == 1) && <div className="item" onClick={this.toTask}>
                          <div className="title">任务</div>
                          <div className="rightWrap">
                              <span className="rightTitle"></span>
                              <img src={Images.icon_main_right} />
                          </div>
                      </div>
                  }
                  {
                      (themeConfig && themeConfig.billMenu == 1) && <div className="item" onClick={this.toAccount}>
                          <div className="title">账单</div>
                          <div className="rightWrap">
                              <span className="rightTitle"></span>
                              <img src={Images.icon_main_right} />
                          </div>
                      </div>
                  }
              </div>
              <div className="itemWrap">

                  {(themeConfig && themeConfig.certMenu == 1) && <div className="item" onClick={this.realnameAction}>
                      <div className="title">实名认证</div>
                      <div className="rightWrap">
                          <span className="rightTitle">{this.renderIdentityStatus(result.identityStatus)}</span>
                          <img src={Images.icon_main_right} />
                      </div>
                  </div>
                  }
                  {(themeConfig && themeConfig.contractMenu == 1) && <div className="item" onClick={this.toContract}>
                      <div className="title">电子签约</div>
                      <div className="rightWrap">
                          <span className="rightTitle"></span>
                          <img src={Images.icon_main_right} />
                      </div>
                  </div>
                  }
                  {(themeConfig && themeConfig.mobileMenu == 1) && <div className="item" onClick={this.changeMobileAction}>
                      <div className="title">绑定手机号</div>
                      <div className="rightWrap">
                          <span className="rightTitle">{result.mobile && mobileSecret(result.mobile)}</span>
                          <img src={Images.icon_main_right} />
                      </div>
                  </div>
                  }
                  {(themeConfig && themeConfig.bankcardMenu == 1) && <div className="item" onClick={this.toBankList}>
                      <div className="title">银行卡列表</div>
                      <div className="rightWrap">
                          <span className="rightTitle">{result.cardNum || 0}张</span>
                          <img src={Images.icon_main_right} />
                      </div>
                  </div>
                  }
                  {(themeConfig && themeConfig.payPasswordMenu == 1) && <div className="item" onClick={this.toSettingPwd}>
                      <div className="title">支付密码设置</div>
                      <div className="rightWrap">
                          <span className="rightTitle">{result.isSettingPayPwd == 1 ? '已设置' : '未设置'}</span>
                          <img src={Images.icon_main_right} />
                      </div>
                  </div>
                  }
              </div>
              <div className="itemWrap">
                  <div className="item">
                      <div className="title">联系客服</div>
                      <div className="rightWrap" onClick={this.onCall}>
                          <span className="rightTitle">400-820-9911</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      </View>
    )
  }
}

