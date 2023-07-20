import fetchApi from "../utils/fetchApi";

/**
 *  获取验证码 手机号验证时type为2
 */
const getCheckCode = (params, {success}) => fetchApi({method:"get", url:`/makerApi/system/sms?mobile=${params.mobile}&type=${params.type ? params.type : 2}`}, {success})


/**
 *  校验验证码
 */
const verifyCode = (params, {success}) => fetchApi({method:"post", url:"/makerApi/system/smsCheck", data: params}, {success})

/**
 * 获取实名，签约，绑卡的状态
 */
const requestPersonStatus = ({success}) => fetchApi({method:"post",url:"/makerApi/person/unionStatus"},{success})

export {
  getCheckCode,
  verifyCode,
  requestPersonStatus
}