/**
 * 获取url里特定参数的值
 * string
 */

const getUrlPath = (path) => {

    if (path.indexOf("?") != -1) {

        return path.split("?")[0];

    } else {
        return path;
    }
}

const getUrlParam = (name) => {
    let url = decodeURIComponent(window.location.href);
    let data = url.split("?");
    if (!data[1]) {
        return
    }
    let vars = data[1].split("&");
    for (let i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        if (pair[0] == name) {
            return pair[1];
        }
    }
    return null;
}
/**
 * 获取url里所有参数
 * {}
 */

const getUrlAllParam = (): any => {
    let url = decodeURIComponent(window.location.href);
    let data = url.split("?");
    if (!data[1]) {
        return
    }
    let params = {}
    let vars = data[1].split("&");
    for (let i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        params[pair[0]] = pair[1]
    }
    return params;
}

/**
 * 获取parenturl里所有参数
 * {}
 */

const getParentUrlAllParam = () => {
    let url = decodeURIComponent(window.parent.location.href);
    let data = url.split("?");
    if (!data[1]) {
        return
    }
    let params = {}
    let vars = data[1].split("&");
    for (let i = 0; i < vars.length; i++) {
        let pair = vars[i].split("=");
        params[pair[0]] = pair[1]
    }
    return params;
}



const getUrlHash = () => {
    const hash = window.location.hash;
    return hash.split('?')[1]
};

/**
 * 银行卡加密
 */

const usercardSecret = (name) => {
    if (name && name.length > 0) {
        let firstname = name.slice(0, 1);
        let lastname = name.slice(name.length - 1);
        let str = '';
        for (let i = 0; i < name.length - 2; i++) {
            str = str + '*';
        }
        return firstname + str + lastname;
    }
    return '';
}
const bankCardNoWithFour = (cardno) => {
    if (cardno.length > 4) {
        return cardno.substr(cardno.length - 4, 4);
    }
    return '';
}

/**
 * 姓名加密
 */

const usernameSecret = (name) => {
    if (name != null && name.length > 0) {
        if (name.length > 2) {
            let lastname = name.slice(name.length - 1);
            let firstname = name.slice(0, 1);
            let str = '';
            for (let i = 1; i < name.length - 1; i++) {
                str = str + '*';
            }
            return firstname + str + lastname;
        } else if (name.length == 2) {
            //名字两个字，只显示最后一个
            let lastname = name.slice(name.length - 1);
            return '*' + lastname;
        } else {
            return name;
        }
    }
    return '';
}

/**
 * 手机号
 */

const mobileSecret = (mobile) => {
    if (mobile && mobile.length >= 11) {
        let firstname = mobile.slice(0, 3);
        let lastname = mobile.slice(mobile.length - 4);
        return firstname + '****' + lastname;
    }
    return '';
}


/**
 * 是否为手机号
 * Boolean
 */

const isMobile = (poneInput) => {
    if (poneInput) {
        if(poneInput.length==11 && poneInput.substr(0, 1)==1){
            return true;
        }
    }
    return false;
}

/**
 * 测试专用
 */

const TestAccount = () => {
    return {
        xurong: '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyMzQyMjk4LCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg3NDIsInVzZXJpZCI6IjE1MzAzMTU1NSJ9.1jKO6cc75R1SIv37MNhpAwcdvwxImx8I89aDQ1J4zkY&companyId=257815673',
        '许蓉': '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyMzQyMjk4LCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg3NDIsInVzZXJpZCI6IjE1MzAzMTU1NSJ9.1jKO6cc75R1SIv37MNhpAwcdvwxImx8I89aDQ1J4zkY&companyId=257815673',
        zhaomeiwei: '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyMzY5NzkyLCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg3NjksInVzZXJpZCI6IjE1NzgyOTc1MiJ9.O6zVNkapr9ANlJvMFZARzLq07tmNDLZlFom15wppcg4&companyId=257815673',
        '赵美维': '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyMzY5NzkyLCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg3NjksInVzZXJpZCI6IjE1NzgyOTc1MiJ9.O6zVNkapr9ANlJvMFZARzLq07tmNDLZlFom15wppcg4&companyId=257815673',
        zhangrui: '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyNDA4MTIzLCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg4MDgsInVzZXJpZCI6IjE1NDQxNDY2MSJ9.OwRXuj3HyEDunRAE0vY46VkEkYKQfSdH2-_pPtCQY_Y&companyId=257815673',
        '张锐': '?openId=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTQ2OTQyNDA4MTIzLCJhcHBpZCI6IjE2MDMiLCJleHAiOjE1NDcwMjg4MDgsInVzZXJpZCI6IjE1NDQxNDY2MSJ9.OwRXuj3HyEDunRAE0vY46VkEkYKQfSdH2-_pPtCQY_Y&companyId=257815673',
    }
}
/**
 * 计算高度比率 以设计稿 667为基准
 */
const ScalarHeight = (height) => {
    let rate = height / 667.0;
    return window.screen.height * rate;
}

/**
 *回到微信
 */
const closeWx = () => {
    let themeConfig = localStorage.getItem('themeConfig');
    if (themeConfig) {
        themeConfig = JSON.parse(themeConfig)
    }
    wx.miniProgram.switchTab({ url: themeConfig.urlPath });
    // wx.miniProgram.switchTab({ url: '/pages/home-page/home-page' });
}

const changeTwoDecimal_f = (x) => { 
　　var f_x = parseFloat(x); 
　　if (isNaN(f_x)) 
　　{ 
　　　　return 0; 
　　} 
　　var f_x = Math.round(x*100)/100; 
　　var s_x = f_x.toString(); 
　　var pos_decimal = s_x.indexOf('.'); 
　　if (pos_decimal < 0) 
　　{ 
　　　　pos_decimal = s_x.length; 
　　s_x += '.'; 
　　} 
　　while (s_x.length <= pos_decimal + 2) 
　　{ 
　　　　s_x += '0'; 
　　} 
　　return s_x; 
}

const formatDate = (date, fmt) => {
    let ret;
    const opt = {
        "Y+": date.getFullYear().toString(),        // 年
        "m+": (date.getMonth() + 1).toString(),     // 月
        "d+": date.getDate().toString(),            // 日
        "H+": date.getHours().toString(),           // 时
        "M+": date.getMinutes().toString(),         // 分
        "S+": date.getSeconds().toString()          // 秒
        // 有其他格式化字符需求可以继续添加，必须转化成字符串
    };
    for (let k in opt) {
        ret = new RegExp("(" + k + ")").exec(fmt);
        if (ret) {
            fmt = fmt.replace(ret[1], (ret[1].length == 1) ? (opt[k]) : (opt[k].padStart(ret[1].length, "0")))
        };
    };
    return fmt;
}



export {
    getUrlParam,
    getParentUrlAllParam,
    getUrlAllParam,
    usercardSecret,
    usernameSecret,
    TestAccount,
    getUrlHash,
    mobileSecret,
    isMobile,
    ScalarHeight,
    bankCardNoWithFour,
    getUrlPath,
    closeWx,
    formatDate,
    changeTwoDecimal_f
}