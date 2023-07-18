import fetchApi from "../utils/fetchApi";

/**获取主页信息 */
const getMainUserInfo = (data: any, {success}) => fetchApi({method:"post",url:"/makerApi/mainHome/user/info", data: data}, {success})

/**
 *  提现前置判断
 */
const fetchWithdraw = (params, {success}) => fetchApi({method:"post", url:"/makerApi/balances/withdraw/pre", data: params},{success});


export {
    getMainUserInfo,
    fetchWithdraw,
}