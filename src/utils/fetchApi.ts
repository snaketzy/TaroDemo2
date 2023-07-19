import Taro from '@tarojs/taro';
import { baseUrl, noConsole } from "../common/constants";

/**定义option */
interface OptionType {
  method: any;
  url: string;
  data?: any;
}


export default (options: OptionType, callback: {success:any, fail?:any, info?: any}) => {
  let openId = localStorage.getItem('openId');
  let clientId = localStorage.getItem('clientId');

  if (!noConsole) {
    console.log(
      `${new Date().toLocaleString()}【 M=${options.url} 】P=${JSON.stringify(
        options.data
      )}`
    );
  }

  Taro.showLoading({
    title:"数据载入中..."
  })

  return Taro.request({
    url: baseUrl + options.url,
    data: {
      ...options.data ? options.data : {},
      clientId,
      openId
    },
    header: {
      "Content-Type": "application/json",
      "Authorization": openId,

    },
    method: options.method.toUpperCase(),
  }).then(res => {
    Taro.hideLoading()
    const { statusCode, data } = res;
    if (statusCode >= 200 && statusCode < 300) {
      if (!noConsole) {
        console.log(
          `${new Date().toLocaleString()}【 M=${options.url} 】【接口响应：】`,
          res.data
        );
      }
      if(data.result === 0) {
        callback.success(data.data)
      } else if(data.result === 5001) {
        callback.info && callback.info(data.data)
      } else {
        Taro.showToast({
          title: `${data.detail}~`,
          icon: 'none',
          mask: true,
        });
        callback.fail && callback.fail()
        // return;
      }
    } else {
      throw new Error(`网络请求错误，状态码${statusCode}`);
    }
  }).catch(e => {
    Taro.hideLoading()
    Taro.showToast({
      title: `${e.detail || "接口异常"}~`,
      icon: 'none',
      mask: true,
    });
  });
};