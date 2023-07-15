import { Component, PropsWithChildren } from 'react'
import { View, Button, Text } from '@tarojs/components'
import './index.less'
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';

@connect(({ defaultState }: ApplicationState) => {
  return ({
    defaultState
  })
})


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
        <Button type='primary' onClick={ this.updateText }>改变text</Button>
        <View><Text>{ this.props.defaultState.text }</Text></View>
      </View>
    )
  }
}

