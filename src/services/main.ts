import fetchApi from "../utils/fetchApi";

/**获取主页信息 */
const getMainUserInfo = (data: any, {success: any}) => fetchApi({method:"post",url:"/makerApi/mainHome/user/info", data: data}, {success: any})


export {
    getMainUserInfo
}