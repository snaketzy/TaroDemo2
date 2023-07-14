import { ERROR_MESSAGE, TOKEN, CID, LOGIN_URL } from "../common/constants";
import Tools from "./tools";
// import { message, Modal } from "antd";

/**提示弹框 */
let showModalFlag: boolean = false

export default function fetchApi(method: string, url: string, data?: any) {

  /**对字符串类型入参进行trim操作 */
  for (const key in data) {
    if (typeof (data[key]) === "string") {
      data[key] = data[key].trim();
    }
  }

  /**遇到异常错误是否要隐藏 错误modal */
  let hideError = false;


  // 当前访问来自【外部地址引用】且 传入鉴权数据，则使用外部鉴权数据
  const token = TOKEN;
  const cId =CID;
  const path = `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;

  // 是否不处理error
  if (data && data.hideError === true) {
    hideError = true;
    delete data.hideError;
  }

  // header设置
  const headers: any = {
    "Accept": "application/json",
    "Content-Type": "application/json",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
    "Authorization": "Bearer " + token,
    "Mscid": cId
  }

  // CID和token check
  if (!token) {
    delete headers.Authorization;
  }
  if (!cId) {
    delete headers.Mscid;
  }

  // 发出请求
  return fetch(path + "/" + url, {
    method,
    headers: { ...headers },
    body: ["post", "delete"].includes(method) && data ? JSON.stringify(data) : undefined
  }
  ).then(res => {
    return res.json()
  }).then(value => {
    return value;
  })
}