import fetchApi from "../utils/fetchApi";

/**
 * 获取实名，签约，绑卡的状态
 */
const requestPersonStatus = ({success}) => fetchApi({method:"post",url:"/makerApi/person/unionStatus"},{success})

/**
 * 获取颜色配置
 */
const colorConfig = (params, {success}) => fetchApi({method:"post",url:"/makerApi/system/page/config", data: params},{success})


/**
 *  手机号，验证码校验
 */
const login = (params, {success}) => fetchApi({method:"post", url: "/makerApi/person/bind", data: params}, {success})


/**
 * 实名认证
 */
const requestRealName = (params, {success}) => fetchApi({method:"post", url: "/makerApi/users/authenticate", data: params}, {success})

export {
    requestPersonStatus,
    colorConfig,
    login,
    requestRealName
}