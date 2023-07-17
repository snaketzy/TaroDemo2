import { Component, PropsWithChildren } from 'react'
import { View, Button, Text } from '@tarojs/components'
import { AtButton } from 'taro-ui';
// import "taro-ui/dist/style/components/button.scss" // 按需引入
import './index.less'
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';


@connect(({ indexState }: ApplicationState) => {
  return ({
    indexState
  })
})

/**初始化测试模块 */
export default class Index extends Component<PropsWithChildren> {
  componentWillReceiveProps (nextProps) {
    console.log(this.props, nextProps)
  }

  componentWillUnmount () { }

  componentDidShow () { }

  componentDidHide () { }

  componentDidMount(): void {
    
  }

  public updateText = () => {
    this.props.dispatch({
      type: 'defaultState/test',
      payload: {
        text: "Hello Dva"
      }
    })
  }
  
  render () {
    return (
      <View className='index'>
        <View><AtButton type='primary' circle = { true } onClick={ this.updateText }>认证</AtButton></View>
        <Button type='primary'>改变text</Button>
        <View><Text>{ this.props.indexState.text }</Text></View>
      </View>
    )
  }
}

