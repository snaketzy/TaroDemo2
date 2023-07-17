import { Component, PropsWithChildren } from 'react'
import { Provider } from 'react-redux';
import dva from './utils/dva';
import { getUrlHash, getUrlAllParam } from './utils/tools';
import models from './models';
import "taro-ui/dist/style/index.scss"; // 载入全部taro ui的style
/**原redux模板自带 */
// import configStore from './store'

import './app.less'

/**原redux模板自带 */
// const store = configStore()

const dvaApp = dva.createApp({
  initialState: {},
  models,
});

const store = dvaApp.getStore();
console.log(store.getState())

/**入口模块 */
class App extends Component<PropsWithChildren> {
  constructor(props) {
    super(props);
    
  }
  componentDidMount () {
    /** 对鉴权信息做全局缓存 */
    if(getUrlHash() && getUrlHash().includes("openId") && getUrlHash().includes("clientId")) {
      localStorage.setItem('openId', getUrlAllParam()!.openId);
      localStorage.setItem('clientId', getUrlAllParam()!.clientId);
    }
  }

  componentDidShow () {}

  componentDidHide () {}

  // 在 App 类中的 render() 函数没有实际作用
  // 请勿修改此函数
  render () {
    return (
      <Provider store={store}>
        {this.props.children}
      </Provider>
    )
  }
}

export default App
