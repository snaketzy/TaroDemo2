/**
 * 工具类
 *
 * @export
 * @class Tools
 */
const Tools = {

  /**
   * 数组扁平化
   * 
   * @param arr 
   * @returns 一维数组
   */
  deepFlatten: (array: any[]): any[] => {
    if (!array || array.length === 0) {
      return []
    }
    return [].concat(...array.map((v: any) => Array.isArray(v) ? Tools.deepFlatten(v) : v))
  },

  supportsHistory: () => {
    const ua = window.navigator.userAgent;
    if ((ua.indexOf("Android 2.") !== -1 || ua.indexOf("Android 4.0") !== -1) && ua.indexOf("Mobile Safari") !== -1 && ua.indexOf("Chrome") === -1 && ua.indexOf("Windows Phone") === -1) {
      return false;
    }
    return window.history && "pushState" in window.history;
  },

  /**
   * 地址加上时间戳
   */
  addT: (url: string) => `${url}${url.indexOf("?") < 0 ? "?" : "&"}t=${new Date().getTime()}`,

  /**
   * 对象深拷贝
   *
   * @param {*} obj
   * @returns objCopy
   */
  deepCopy: (obj: any) => {
    return JSON.parse(JSON.stringify(obj));
  },

  /**
   * 清除obj中的undefined，null，"", NAN
   *
   * @param {*} obj
   * @returns 清除空值后的对象
   */
  clearObj: (obj: any) => {
    const o = { ...obj };
    for (const key in o) {
      if (o.hasOwnProperty(key) && !o[key] && o[key] !== 0) {
        delete o[key];
      }
    }
    return o;
  },

  /**
   * 在数组指定位置插入元素
   *
   * @param {*} obj
   * @returns 清除空值后的对象
   */
  insertArray: (array: any[], index: number, item: any) => {
    array.splice(index, 0, item);
  },

  /**
   * 在数组指定位置删除元素
   *
   * @param {*} obj
   * @returns 清除空值后的对象
   */
  deleteArray: (array: any[], index: number) => {
    array.splice(index, 1);
  },

  /**
   * 将json拼接为请求参数字符串
   *
   * @param {*} params 参数对象
   * @returns 参数字符串
   */
  appendParams: (url: string, params: any) => {
    if (!url) {
      return "";
    }

    let str = "";
    for (const key in params) {
      if (params.hasOwnProperty(key)) {
        str += (key + "=" + params[key] + "&");
      }
    }
    if (str) {
      str = url + "?" + str.substr(0, str.length - 1);
    } else {
      str = url;
    }
    return str;
  },

  /**
   * 下载文件
   *
   * @param {*} url 文件地址
   */
  downloadFile: (url: string) => {
    const elemA = document.createElement("a");
    elemA.href = url;
    elemA.download = "";
    document.body.appendChild(elemA);

    elemA.click();
    elemA.onload = () => {
      document.body.removeChild(elemA);
    };
  },

  /**
   * 根据名称过滤下拉列表
   *
   * @param {string} name
   * @returns
   */
  filterOption: (input: string, option: any) => {
    return option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
  },

  /**
   * 根据名称获取cookie
   *
   * @param {string} name
   * @returns
   */
  getCookie: (name: string) => {
    const reg = new RegExp("(^| )" + name + "=([^;]*)(;|$)");
    const arr = document.cookie.match(reg);
    if (arr) {
      return unescape(arr[2]);
    } else {
      return null;
    }
  },

  /**
   * 设置cookie
   *
   * @param {string} name cookie名称
   * @param {string} value cookie值
   * @param {date} 过期时间
   * @returns
   */
  setCookie: (name: string, value: string, date: Date, url: string) => {
    if (Tools.getCookie(name)) {
      Tools.delCookie(name);
    }
    const domain = process.env.REACT_APP_ENV === "local" ? window.location.hostname : url;
    document.cookie = name + "=" + escape(value) + ";expires=" + date.toUTCString() + ";path=/;domain=" + domain;
  },

  /**
   * 删除cookie
   *
   * @param {string} name cookie名称
   * @returns
   */
  delCookie: (name: string) => {
    const date = new Date();
    const value = Tools.getCookie(name);
    date.setTime(date.getTime() - 1);
    if (value != null) {
      const domain = process.env.REACT_APP_ENV === "local" ? window.location.hostname : "smarthr.cn";
      const domainHome = process.env.REACT_APP_ENV === "local" ? window.location.hostname : "viphrm.com";
      document.cookie = name + "=" + value + ";expires=" + date.toUTCString() + ";path=/;domain=" + domain;
      document.cookie = name + "=" + value + ";expires=" + date.toUTCString() + ";path=/;domain=" + domainHome;
    }
  },

  /**
   * 获取初始化分页对象
   *
   * @returns 初始化分页对象
   */
  getInitPagination: () => {
    return {
      pageSize: 25,
      current: 1,
      total: 0
    };
  },

  /**
   * 根据键值获取名称
   *
   * @param {any[]} list 列表
   * @param {string} keyValue 键值
   * @param {string | undefined} keyName 键名
   * @param {string | undefined} valueName 值名
   * @returns
   */
  mappingFilter: (list: any[], keyValue: string | number, keyName?: string, valueName?: string) => {
    if (!list || !list.length) {
      return "";
    }
    const obj = list.find((item: any) => item[(keyName ? keyName : "dataKey")] === keyValue);
    if (obj) {
      return obj[(valueName ? valueName : "dataValue")];
    } else {
      return "";
    }
  },

  /**
   * 事件防抖动事件
   *
   * @param {F} fn type is Arrow Function
   * @param {number} delay
   * @returns
   */
  debounce: <F extends (...params: any[]) => void>(fn: F, delay: number): F => {
    let timeoutId: number;
    return function (this: any, ...args: any[]) {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => fn.apply(this, args), delay);
    } as F;
  },

  /**
 * 事件节流事件
 *
 * @param {F} fn type is Arrow Function
 * @param {number} delay
 * @returns
 */
  throttle: <F extends (...params: any[]) => void>(fn: F, delay: number): F => {
    let timeoutId: number | null;
    return function (this: any, ...args: any[]) {
      if (!timeoutId) {
        timeoutId = window.setTimeout(() => {
          fn.apply(this, args)
          timeoutId = null
        }, delay);
      }
    } as F;
  },

  /**
   * 获取对象数组的每个元素的指定属性值，组成数组返回
   * @param {array} array
   * @param {string} key
   * @returns {Array}
   */
  arrayPluck: (array: any[], key: string) => {
    const rs: any[] = [];
    array.forEach(obj => obj[key] && rs.push(obj[key]));
    return rs;
  },

  // 根据身份证号码计算年龄
  getAgeByIdCard: (cardNo: string) => {
    const len = (cardNo + "").length;
    if (len === 0) {
      return 0;
    } else {
      if ((len !== 15) && (len !== 18)) // 身份证号码只能为15位或18位其它不合法
      {
        return 0;
      }
    }
    let strBirthday = "";
    if (len === 18)  //  处理18位的身份证号码从号码中得到生日和性别代码
    {
      strBirthday = cardNo.substr(6, 4) + "/" + cardNo.substr(10, 2) + "/" + cardNo.substr(12, 2);
    }
    if (len === 15) {
      strBirthday = "19" + cardNo.substr(6, 2) + "/" + cardNo.substr(8, 2) + "/" + cardNo.substr(10, 2);
    }
    // 时间字符串里，必须是“/”
    const birthDate = new Date(strBirthday);
    const nowDateTime = new Date();
    let age = nowDateTime.getFullYear() - birthDate.getFullYear();
    // 再考虑月、天的因素;.getMonth()获取的是从0开始的，这里进行比较，不需要加1
    if (nowDateTime.getMonth() < birthDate.getMonth() || (nowDateTime.getMonth() === birthDate.getMonth() && nowDateTime.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  },

  // 小数相加
  addNum: (num1: number, num2: number) => {
    let sq1 = 0;
    let sq2 = 0;
    try {
      sq1 = num1.toString().split(".")[1].length;
    } catch (e) {
      sq1 = 0;
    }
    try {
      sq2 = num2.toString().split(".")[1].length;
    } catch (e) {
      sq2 = 0;
    }
    const multiple = Math.pow(10, Math.max(sq1, sq2) + 1);
    return (num1 * multiple + num2 * multiple) / multiple;
  },

  /**
   * 金额转千分位格式，带两位小数
   * @param  num   金额
   */
  thousandSeparator: (num: string | number, noFloat?: boolean) => {
    if (isNaN(+num)) {
      return "";
    }
    const str: any = (+num).toFixed(2);
    const arr = str.split(".");
    return `${arr[0].replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, "$&,")}${noFloat ? "" : `.${arr[1]}`}`;
  },

  /**
   * 金额格式化
   * 
   */
  inputNumberMoneyFormatter: (value: any) => `¥ ${value}元`,
  /**
   * 金额转换回数字
   * 
   */
  inputNumberMoneyParser: (value: any) => value.replace(/¥\s?|(,*)/g, "").replace(/元/, ""),
  /**
   * 费率格式化
   * 
   */
  inputNumberRateFormatter: (value: any) => `${value} %`,
  /**
   * 费率转换回数字
   * 
   */
  inputNumberRateParser: (value: any) => value.replace("%", ""),
  /**
   * 获取地址中指定的参数
   * @param   name   参数名称
   */
  getUrlParam: (name: string) => {
    let value = "";
    const url = decodeURIComponent(window.location.href);
    const list = url.split("?");
    if (list[1]) {
      const arr = list[1].split("&");
      for (const ele of arr) {
        const arrs = ele.split("=");
        if (arrs[0] === name) {
          value = arrs[1];
          break;
        }
      }
    }
    return value;
  },
  /**
   * 通过原生ajax下载文件
   * @param    url        地址
   * @param    fileName   文件名
   */
  downloadFileWithXHR: (url: string, fileName?: string) => {
    try {
      if (window.navigator.userAgent.indexOf("MSIE 9.0") > -1) {
        const elemA = document.createElement("a");
        elemA.href = url;
        elemA.download = fileName || "文件下载";
        document.body.appendChild(elemA);
        elemA.click();
        elemA.onload = () => {
          document.body.removeChild(elemA);
        };
      } else {
        const xhr = new XMLHttpRequest();
        const html5Saver = (blob: any, name: string) => {
          const a = document.createElement("a");
          document.body.appendChild(a);
          a.style.display = "none";
          const path = window.URL.createObjectURL(blob);
          a.href = path;
          a.download = name;
          a.click();
          document.body.removeChild(a);
        }
        const saveBlob = (response: any, name: string) => {
          (navigator as any).msSaveBlob ? (navigator as any).msSaveBlob(response, name) : html5Saver(response, name);
        }
        xhr.open("get", url, true);
        xhr.responseType = "blob";
        xhr.onload = (event: any) => {
          const e = event.target || event.srcElement;
          if (e.status === 200) {
            saveBlob(e.response, fileName || "");
          }
        };
        xhr.onerror = (e: any) => {
          console.log(e);
        };
        xhr.send();
      }
    } catch (err) {
      console.log(err);
    }
  },
  
  /**校验全空 */
  validatorAllEmpty: (rule: any, value: any, callback: any) => {
    if (!value || value.trim() == "") {
      callback(rule?.message || "不能为空")
    } else {
      callback()
    }
  },
  /**
   * 查询特定接口的前1000条数据
   * @param {any}     dispatch-查询函数
   * @param {string}  type-查询类型
   * @param {any}     payload-查询入参
   * @param {any}    callback-回调
   */
  fetchAllData: (dispatch: any, type: string, payload: any, callback: any) => {
    dispatch({
      type,
      payload: { ...payload, pageSize: 1000, pageIndex: 1 }
    }).then((res: any) => {
      if (res?.result === 0) {
        callback(res.data.records);
      }
    })
  },
  /**
   * 查询数据是否存在，返回还存在的数据对象
   */
  checkDataAvailable: (source: any, data: any, type = "array") => {
    //
    const availableData: string[] = [];
    data && data.split(",").forEach((item: string) => {
      if (JSON.stringify(source).indexOf(item) > -1) {
        availableData.push(item)
      }
    })
    return availableData.length === 0 ? undefined : (type === "array" ? availableData : `${availableData}`);
  },

  /**
   * 查询数组项中是否有指定值对应的项，如有返回指定值
   * 当前用于 <花名册-发起调动> 业务设置表单select默认值
   */
  checkHasTargetData: (arr: any[], attrName: string, targetAttrVal: any) => {
    if (!targetAttrVal || arr.length === 0) return;
    const hasTarget = arr.some(item => item[attrName] === targetAttrVal);
    return hasTarget ? targetAttrVal : undefined;
  }
}

export default Tools;
