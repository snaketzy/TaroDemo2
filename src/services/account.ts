import fetchApi from "../utils/fetchApi";

/**
 *  工薪记钱袋—根据月份查询收入账单列表
 */
const getPersonalIncomesList = (params, {success}) => fetchApi({method:"post", url: "/makerApi/personal/funds/incomes/list", data: params}, {success})


export {
    getPersonalIncomesList
}