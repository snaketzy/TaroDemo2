
import React, { Component } from 'react';
import style from './index.less';
import { hot } from 'react-hot-loader';
import Alert from '../../components/Alert';
import { TestAccount } from '../../utils/commonUtil';

class Home extends Component {
  state = {
    isShowAlert: false,
    val: ''
  }

  componentDidMount() {
    // Toast.loading();
    // Toast.info('银行卡不能为空');
    // Toast.success('保存成功');
    // Toast.error('保存失败');
    // Toast.hide();
  }

  ok = () => {
    this.setState({
      isShowAlert: false
    });
  }

  cancel = () => {
    this.setState({
      isShowAlert: false
    });
  }

  onChange = (e) => {
    this.setState({
      val: e.target.value
    });
  }

  login = () => {
    const { val } = this.state;
    if (val) {
      localStorage.setItem('name',val);
      this.props.history.push(`/realname${TestAccount()[val]}`);

    }
  }


  render() {
    return (
      <div >
        <Alert
          isShow={this.state.isShowAlert}
          onOk={this.ok}
          onCancel={this.cancel}
          content='退回押金会影响您正常接单，确定要继续吗？'
          okText='确定'
          cancelText='再想想'
        />
        {/* <div className={style.stepContainer}>
          <div className={style.top}>
            <div className={style.item}>1</div>
            <div className={style.item}>2</div>
            <div className={style.item}>3</div>
          </div>
          <div className={style.bottom}>
            <div className={style.item}>实名认证</div>
            <div className={style.item}>电子签约</div>
            <div className={style.item}>添加银行卡</div>
          </div>
        </div> */}
        <div className={style.container}>
          {/* <div className={style.item} onClick={() => this.props.history.push('/realname')}>实名认证</div>
          <div className={style.item} onClick={() => this.props.history.push('/sign')}>创建合同</div>
          <div className={style.item} onClick={() => this.props.history.push('/contractsuccess')}>签约成功</div>
          <div className={style.item} onClick={() => this.props.history.push('/bindbank')}>绑卡</div> */}
          {/* <input onChange={this.onChange} style={{ height: '0.8rem', fontSize: '0.32rem', width: '90%', marginLeft: '2%', borderRadius: '0.3rem', border: 'none', marginTop: '2rem', paddingLeft: '0.4rem', outline: 'none' }} placeholder='请输入姓名' /> */}
          {/* <div onClick={this.login} style={{ backgroundColor: '#F08300', height: '0.8rem', fontSize: '0.4rem', width: '95%', marginLeft: '2%', borderRadius: '0.3rem', border: 'none', marginTop: '0.6rem', color: '#fff', textAlign: 'center', lineHeight: '0.8rem' }}>确定</div> */}
          <div onClick={() => this.props.history.push('/realname')} style={{ backgroundColor: '#F08300', height: '0.8rem', fontSize: '0.4rem', width: '95%', marginLeft: '2%', borderRadius: '0.3rem', border: 'none', marginTop: '0.6rem', color: '#fff', textAlign: 'center', lineHeight: '0.8rem' }}>实名认证</div>

        </div>
      </div>
    );
  }
}


export default hot(module)(Home);