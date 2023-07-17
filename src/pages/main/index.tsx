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

@connect(({ mainState }: ApplicationState) => {
  return ({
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

  // 余额显示隐藏切换
  toggleBalance = () => {
    this.setState({
        isShowBalance: !this.state.isShowBalance
    }, () => {
        const { isShowBalance } = this.state;
        localStorage.setItem("isShowBalance", `${isShowBalance}`);
    });
  }

  // 余额明细
  toBalance = () => {
    var urlHash = getUrlHash();
    // this.props.history.push(`/balancelist?${urlHash}`);
  }
  // 银行卡列表
  toBankList = () => {
      var urlHash = getUrlHash();
      // this.props.history.push(`/bindbank?${urlHash}`);
  }
  // 合同列表
  toContract = () => {
      var urlHash = getUrlHash();
      // this.props.history.push(`/contractcountlist?${urlHash}`);
  };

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

  getUserInfo = () => {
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
            fail: function() {
              // Taro.navigateTo({url:"index"})
            }
        });
    }
  }

  
  render () {
    
    return (
      <View className='index'>
        <View><AtButton type='primary' circle = { true }>测试main</AtButton></View>
        <Button type='primary'>改变text</Button>
        <View><Text>{ this.props.mainState.text }</Text></View>
        
      </View>
    )
  }
}

