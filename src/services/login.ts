import fetchApi from "../utils/fetchApi";

/**
 * 换绑手机号 
 * mobile 手机号
 * verifyCode 验证码
 */
const changeMobile = (params, {success})  => fetchApi({method:"post",url:"/makerApi/system/mobile", data: params},{success})

/**
 *  手机号登录或注册
 */
const registerAndLogin = (params, {success}) => fetchApi({method:"post",url:"/makerApi/system/simulate/unionLogin", data: params},{success})


export {
    changeMobile,
    registerAndLogin
}