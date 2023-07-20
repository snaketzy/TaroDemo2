import fetchApi from "../utils/fetchApi";


/**
 * 获取签约合同url
 */
const getSignUrl = (params, {success}) => fetchApi({method:"post", url:"/makerApi/econtract", data: params},{success})

export {
    getSignUrl
}