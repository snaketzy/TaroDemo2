
import React, { Component, PropsWithChildren } from 'react';
import { Images } from '../../utils/images';
import axios from 'axios';
import Header from '../../components/Header'
import Toast from '../../components/Toast'
import * as ApiCommon from "../../services/common";
import * as Api from "../../services/realname";
import { getUrlHash, getUrlParam, usernameSecret } from '../../utils/tools';
import Taro from '@tarojs/taro';
import { connect } from "react-redux";
import { ApplicationState } from 'src/models';
import './IdcardRealName.less';


interface OwnState {
  [x:string]: any;
  name: string;
  openId: string;
  /**正面 */
  img1: string;
  /**反面 */
  img2: string;
  /**正面obj */
  IDCards1: { url: string};
  /**反面obj */
  IDCards2: { url: string};
}

@connect(({ appState ,realNameState }: ApplicationState) => {
  return ({
    appState,
    realNameState
  })
})

class IdcardRealName extends Component<PropsWithChildren, OwnState> {
  constructor(props){
    super(props);
    this.state = {
      name: '',
      openId: '',
      img1: '',
      img2: '',
      IDCards1: { url: '' },
      IDCards2: { url: '' },
    }
  }
  

 

  componentDidMount() {
    const name = getUrlParam('name') || "";
    this.setState({
      name
    });

    this.getPersonStatus();


  }

  /**
   * 获取当前认证状态
   */
  getPersonStatus = () => {
    var that = this;
    ApiCommon.requestPersonStatus({
      success: function (data) {
        that.navigateTo(data);
      }
    });
  }
  navigateTo = (data) => {
    var urlHash = getUrlHash();
    if (data.identityStatus == 1) {
      //单独上传身份证
      return;
    }
    if (data.contractSign == 0) {
      //去签约
      Taro.navigateTo({url: `sign?${urlHash}`});
      return;
    }
    if (data.bindCard == 0) {
      //绑卡
      Taro.navigateTo({url:`addcard?${urlHash}&fromsource=1`})
      return;
    }
    // 临时禁用
    // Taro.navigateTo({url:`main?${urlHash}`});
  };


  compressImage = (file, success, error) => {
    console.log(`原图${(file.size / 1024).toFixed(2)}kb`);
    //小于1M不用压缩
    if (file.size < Math.pow(1024, 2)) {
      return success(file);
    }
    const name = file.name; //文件名
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e: any) => {
      const src = e.target.result;
      const img = new Image();
      img.src = src;
      img.onload = (e) => {
        const w = img.width;
        const h = img.height;
        let quality = 1;
        let isEnd = false;
        let base64;
        while (!isEnd) {
          //const quality = ((500*1024)/file.size).toFixed(4);  //以500k为准算出压缩比

          if (quality < 0.2) {
            quality = quality - 0.05;
            if (quality < 0.75) {
              isEnd = true;
            }
          } else {
            quality = quality - 0.1;
          }

          //生成canvas
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          // 创建属性节点
          const anw = document.createAttribute("width");
          anw.nodeValue = w;
          const anh = document.createAttribute("height");
          anh.nodeValue = h;
          canvas.setAttributeNode(anw);
          canvas.setAttributeNode(anh);

          //铺底色 PNG转JPEG时透明区域会变黑色
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, w, h);

          ctx.drawImage(img, 0, 0, w, h);
          // quality值越小，所绘制出的图像越模糊
          base64 = canvas.toDataURL('image/jpeg', quality); //图片格式jpeg或webp可以选0-1质量区间
          let newSize = base64.length;
          if (newSize < 500 * 1024) {
            isEnd = true
          }

        }
        // 返回base64转blob的值
        console.log(`原图${(src.length / 1024).toFixed(2)}kb`, `新图${(base64.length / 1024).toFixed(2)}kb`);
        //去掉url的头，并转换为byte
        const bytes = window.atob(base64.split(',')[1]);
        //处理异常,将ascii码小于0的转换为大于0
        const ab = new ArrayBuffer(bytes.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < bytes.length; i++) {
          ia[i] = bytes.charCodeAt(i);
        }
        file = new Blob([ab], { type: 'image/jpeg' });
        file.name = name;

        success(file);
      }
      img.onerror = (e) => {
        error(e);
      }
    }
    reader.onerror = (e) => {
      error(e);
    }

  }
  // 上传图片
  onChangeIdCard = (e, index) => {
    var that = this;
    var imgFile = e.target.files[0];
    if (imgFile.size <= 0 || imgFile == undefined) return;
    Toast.loading('上传中...');
    this.compressImage(imgFile, function (file) {
      var formdata = new FormData();
      formdata.append('file', file, file.name);
      let config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': getUrlParam('openId'),
          'Mscid': '0',
        },
        timeout: 30000,
      }
      // axios.post(`/filemanager/picupload.jsx`, formdata, config)
      //   //axios.post(`http://preuploadv2.viphrm.com/filemanager/picupload.jsx`, formdata, config)
      //   .then(function (response) {
      //     Toast.hide();
      //     if (response.data.result == 0) {
      //       that.setState({
      //         [index]: response.data.data.url
      //       });
      //       if (index == 'img1') {
      //         that.setState({
      //           IDCards1: response.data.data
      //         });
      //       } else {
      //         that.setState({
      //           IDCards2: response.data.data
      //         });
      //       }

      //     }
      //   }).catch(function () {
      //     Toast.hide();
      //   });;


    }, function (e) {

    });


  }


  onDeleteImg = (type) => {
    switch (type) {
      case 1:
        this.setState({
          IDCards1: { url: '' },// 正面obj
          img1: ''
        })
        break;
      case 2:
        this.setState({
          IDCards2: { url: '' },// 反面obj
          img2: ''
        })
        break;
    }
  }

  onCall = () => {
    window.location.href = `tel:4008209911`;
  }
  // 提交
  onSubmit = () => {
    var that = this;
    const { IDCards1, IDCards2 } = this.state;
    if (IDCards1.url == '' || IDCards2.url == '') {
      Toast.info('请完善信息');
      return;
    }
    let config = {
      headers: {
        'Authorization': getUrlParam('openId'),
      }
    }
    var params = {
      certFrontImg: IDCards1.url,
      certBackImg: IDCards2.url,
      cid: localStorage.getItem('companyId'),
      forceCheckImg: 1
    }
    Toast.loading('认证中...');
    Api.idcardRealName(params, {
      success: function (data) {
        Taro.showToast({title:"更新实名认证成功"})
        that.getPersonStatus();
      },
      info: function (res) {
        that.setState({
          detailInfo: res
        });
        Toast.hide();
      }
    });
  }


  render() {
    document.body.style.backgroundColor = '#fff';

    const { img1, img2, name } = this.state;
    return (
      <div className="idcard-realname">
        <div className="container">
          {/* <Header title='实名认证' parent={this} goBack={this.close} isShowLine={false} /> */}
          <div className="identityCardWrap">
            <div className="title">实名认证</div>
            <div className="identityCard">
              <div className="identityCardText">请上传实名用户“<span style={{ color: '#FF9A22' }}>{usernameSecret(name)}</span>”本人身份证照片</div>
              <div className="identityCarddescribeText">拍照时请确保身份证边框完整、图像清晰、光线均匀</div>

              <div className="imgIdCard">
                <div className="imgIdCardView">
                  <div className="imgIdCard1" style={{ position: 'relative' }}>
                    <input className="uploadStyle" type='file' accept='image/*' onClick={(event) => { (event.target as any).value = null }} onChange={(e) => this.onChangeIdCard(e, 'img1')} />
                    <img src={img1 == '' ? Images.idcard1 : img1} />
                    {img1 != '' && <div onClick={() => this.onDeleteImg(1)}>
                      <img className="deleteupload" src={Images.icon_deleteupload} />
                    </div>}

                  </div>
                  <div className="imgIdCard2" style={{ position: 'relative' }}>
                    <input className="uploadStyle" type='file' accept='image/*' onClick={(event) => { (event.target as any).value = null }} onChange={(e) => this.onChangeIdCard(e, 'img2')} />
                    <img src={img2 == '' ? Images.idcard2 : img2} />
                    {img2 != '' && <div onClick={() => this.onDeleteImg(2)}>
                      <img className="deleteupload" src={Images.icon_deleteupload} />
                    </div>}

                  </div>
                </div>
                <div className="attentionText"><img src={Images.attention} />注意事项</div>
                <div className="example">
                  <div className="idcardexampleWrap">
                    <img src={Images.idcardexample1} />
                    <span>标准</span>
                  </div>
                  <div className="idcardexampleWrap">
                    <img src={Images.idcardexample2} />
                    <span>边框缺失</span>
                  </div>
                  <div className="idcardexampleWrap">
                    <img src={Images.idcardexample3} />
                    <span>照片模糊</span>
                  </div>
                  <div className="idcardexampleWrap">
                    <img src={Images.idcardexample4} />
                    <span>闪光强烈</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bottom">
            <div className="bottomDiv">
              <div className="button" data-value="确认提交" onClick={this.onSubmit}>确认提交</div>
            </div>
            <div className="bottomStyle">实名认证出现问题？<span className="contactCustomer" onClick={this.onCall}>点击联系客服</span></div>
          </div>
        </div>
      </div>
    );
  }
}


export default IdcardRealName;