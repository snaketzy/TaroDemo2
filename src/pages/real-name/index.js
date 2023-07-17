import React, { Component } from 'react';
import axios from 'axios';
import style from './index.less';
import Head from '../../components/Header'
import Toast from '../../components/Toast'
import Api from '../../Api/api';
import { getUrlHash, getUrlParam } from '../../utils/commonUtil';
import { Images } from '../../utils/images';

var bottomBtnHeight = (document.documentElement.clientHeight || document.body.clientHeight) - 90

/**
 * 实名
 */
export default class RealName extends Component {
    state = {
        name: '',// 姓名
        idCard: '',// 身份证号码
        isEditCard: true,
        isEditName: true,
        isCall: false,
        telephone: '4008209911',
        type1: false,
        type2: false,
        detailInfo: '',
        img1: '',// 正面
        img2: '',// 反面
        IDCards1: { url: '' },// 正面obj
        IDCards2: { url: '' }// 反面obj
    }

    compressImage = (file, success, error) => {
        console.log(`原图${(file.size / 1024).toFixed(2)}kb`);
        //小于1M不用压缩
        if (file.size < Math.pow(1024, 2)) {
            return success(file);
        }
        const name = file.name; //文件名
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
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
                        if(quality < 0.75){
                            isEnd = true;
                        }
                    }else{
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
            axios.post(`/filemanager/picupload.jsx`, formdata, config)
                //axios.post(`http://preuploadv2.viphrm.com/filemanager/picupload.jsx`, formdata, config)
                .then(function (response) {
                    Toast.hide();
                    if (response.data.result == 0) {
                        that.setState({
                            [index]: response.data.data.url
                        });
                        if (index == 'img1') {
                            that.setState({
                                IDCards1: response.data.data
                            });
                        } else {
                            that.setState({
                                IDCards2: response.data.data
                            });
                        }

                    }
                }).catch(function () {
                    Toast.hide();
                });;


        }, function (e) {

        });


    }



    onChange = (e, key) => {
        // const value = e.target.value.replace(/\s+/g, "");
        this.setState({
            [key]: e.target.value
        });
    }

    componentDidMount() {
        this.getPersonStatus();

    }

    onSubmit = () => {
        var that = this;
        if (this.state.name.trim() == '') {
            Toast.info('请输入姓名');
            return;
        }
        if (this.state.idCard.trim() == '') {
            Toast.info('请输入身份证号');
            return;
        }
        if (this.state.idCard.replace(/\s+/g, "").length != 15 && this.state.idCard.replace(/\s+/g, "").length != 18) {
            Toast.info('请输入正确身份证号');
            return;
        }
        if (this.state.IDCards1.url == '') {
            Toast.info('请上传身份证照片');
            return;
        }
        if (this.state.IDCards2.url == '') {
            Toast.info('请上传身份证照片');
            return;
        }
        this.setState({
            detailInfo: ''
        });
        Toast.loading();
        Api.requestRealName({
            cid: localStorage.getItem('companyId'),
            certNo: this.state.idCard.replace(/\s+/g, "").toUpperCase(),
            realName: this.state.name.replace(/\s+/g, ""),
            certFrontImg: this.state.IDCards1.url,
            certBackImg: this.state.IDCards2.url,
            forceCheckImg: 1
        }, {
            success: function (data) {
                Toast.info('实名认证成功');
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

    /**
     * 上一步
     */
    preStep = () => {
        this.setState({
            type1: false,
            type2: false
        });
    }

    /**
     * 获取当前认证状态
     */
    getPersonStatus = () => {
        var that = this;
        Api.requestPersonStatus({
            success: function (data) {
                that.setState({
                    name: data.realName || '',
                    idCard: data.cardCode || '',
                    isEditCard: data.cardCode != null,
                    isEditName: data.realName != null,
                    detailInfo: ''
                });
                Toast.hide();
                that.navigateTo(data);
            }
        });
    }


    navigateTo = (data) => {
        var urlHash = getUrlHash();
        if (data.identityStatus == 0) {
            return;
        }
        if (data.identityStatus == 1) {
            //单独上传身份证
            this.props.history.push(`/idcardrealname?${urlHash}&name=${data.realName}`)
            return;
        }
        if (data.contractSign == 0) {
            //去签约
            this.props.history.push(`/sign?${urlHash}`);
            return;
        }
        if (data.bindCard == 0) {
            //绑卡
            this.props.history.push(`/addcard?${urlHash}&fromsource=1`)
            return;
        }
        this.props.history.push(`/main?${urlHash}`);
    };




    onCall = () => {
        window.location.href = `tel:4008209911`;
    }

    cancel = () => {
        this.setState({
            isCall: false
        })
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



    render() {
        document.body.style.backgroundColor = '#fff';
        const { img1, img2 } = this.state;
        return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    {/* <Head title='实名认证' parent={this} isShowLine={false} /> */}
                    <div className={style.title}>实名认证</div>
                    <div className={style.formBody} >
                        <div className={style.group_item}>
                            <div className={style.title}><span>姓</span><span>名</span></div>
                            <div className={style.input}>
                                <input type="text" placeholder="请输入真实姓名" value={this.state.name} disabled={this.state.isEditName} onChange={(e) => this.onChange(e, 'name')} />
                            </div>
                        </div>
                        <div className={style.group_item}>
                            <div className={style.title}>
                                <span>身</span>
                                <span>份</span>
                                <span>证</span>
                                <span>号</span>
                            </div>
                            <div className={style.input}>
                                <input type="text" placeholder="请输入身份证号" value={this.state.idCard} disabled={this.state.isEditCard} onChange={(e) => this.onChange(e, 'idCard')} />
                            </div>
                        </div>
                        {this.state.detailInfo != '' && <div className={style.warnTip}>
                            {this.state.detailInfo}
                        </div>
                        }
                        <div className={style.space}></div>
                        <div className={style.identityCard}>
                            <div className={style.identityCardText} style={{ marginTop: '0.44rem' }}>请上传身份证照片（必填）</div>
                            <div className={style.imgIdCard}>
                                <div className={style.imgIdCardView}>
                                    <div className={style.imgIdCard1} style={{ position: 'relative', marginTop: '0.4rem' }}>
                                        <input className={style.uploadStyle} type='file' accept='image/*' onClick={(event) => { event.target.value = null }} onChange={(e) => this.onChangeIdCard(e, 'img1')} />
                                        <img src={img1 == '' ? Images.idcard1 : img1} />
                                        {img1 != '' && <div onClick={() => this.onDeleteImg(1)}>
                                            <img className={style.deleteupload} src={Images.icon_deleteupload} />
                                        </div>}

                                    </div>
                                    <div className={style.imgIdCard2} style={{ position: 'relative', marginTop: '0.4rem' }}>
                                        <input className={style.uploadStyle} type='file' accept='image/*' onClick={(event) => { event.target.value = null }} onChange={(e) => this.onChangeIdCard(e, 'img2')} />
                                        <img src={img2 == '' ? Images.idcard2 : img2} />
                                        {img2 != '' && <div onClick={() => this.onDeleteImg(2)}>
                                            <img className={style.deleteupload} src={Images.icon_deleteupload} />
                                        </div>}

                                    </div>
                                </div>
                                <div className={style.attentionText}><img src={Images.attention} /><div>注意事项</div></div>
                                <div className={style.example}>
                                    <div className={style.idcardexampleWrap}>
                                        <img src={Images.idcardexample1} />
                                        <span>标准</span>
                                    </div>
                                    <div className={style.idcardexampleWrap}>
                                        <img src={Images.idcardexample2} />
                                        <span>边框缺失</span>
                                    </div>
                                    <div className={style.idcardexampleWrap}>
                                        <img src={Images.idcardexample3} />
                                        <span>照片模糊</span>
                                    </div>
                                    <div className={style.idcardexampleWrap}>
                                        <img src={Images.idcardexample4} />
                                        <span>闪光强烈</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className={style.bottom}>
                    <div className={style.bottomDiv}>
                        <div className={style.button} value="认证" onClick={this.onSubmit}>认证</div>
                    </div>
                    <div className={style.bottomStyle}>实名认证出现问题？<span className={style.contactCustomer} onClick={this.onCall}>点击联系客服</span></div>
                </div>

            </div>
        )
    }
}

