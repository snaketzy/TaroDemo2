import Tools from "../utils/tools";

export const env = process.env.REACT_APP_ENV

export const LOGIN_URL = "/login";

export const HOME_PAGE = `http://${env !== "pro" ? env : ""}moss.viphrm.com`;

export const ERROR_MESSAGE = "系统维护中，请联系管理员。";

export const LOADING_MESSAGE = "正在查询，请稍后...";

const onGetTokenFromUrl = () => {
  const token = Tools.getUrlParam("token") || Tools.getUrlParam("member_token");
  const cid = Tools.getUrlParam("cid") || Tools.getUrlParam("Mscid");
  if (token && cid) {
    const date = new Date();
    const expiresDays = 7;
    date.setTime(date.getTime() + expiresDays * 24 * 3600 * 1000);
    Tools.setCookie("ms_member_token", token, date, "smarthr.cn");
    Tools.setCookie("ms_cid", cid, date, "smarthr.cn");
    Tools.setCookie("ms_expire", date.toString(), date, "smarthr.cn");
    window.location.href = `${window.location.origin}${window.location.pathname}`;
  }
  return { token, cid }
}

export const CID = onGetTokenFromUrl().token || Tools.getCookie("ms_cid") || "207920455";

export const TOKEN = onGetTokenFromUrl().cid || Tools.getCookie("ms_member_token") || "209157.eyJhbGciOiJIUzI1NiJ9.eyJhcHBpZCI6IjEzMDAxIiwiZXhwIjoxNjg5MzIwOTMwLCJ1c2VyaWQiOiIyMDkxNTcifQ.xhG998BKYm48X5K9i6I7ogW-2tgAZn1SAzWsTgse1dY";

export const preAliUrl = env === "dev" ? "http://192.168.1.181:9077" : env === "pre" ? "https://preuploadv2.viphrm.com" : "https://uploadv2.viphrm.com";

/**附件路径 */
export const aliUrl = preAliUrl + "/filemanager/preview/?path=";

/**延迟时长 */
export const delayTimer = 1000;

export const TAX_CRITIAL_MAX_VALUE_LIMIT = 999999999;

export const acceptPic = "jpg、jpeg、png";
export const ONE_M = 1048576;
export const limitSize = 1;
export const fileUploadUrl = "/filemanager/picupload.jsx";
export const onlyOneAttachmentCode = ["id_card_photo_front", "id_card_photo_back", "personal_photo"];  // 只可以上传一张图片的附件code列表

/**外链来源对应的AppCode */
export const SOURCE_APPCODE = Tools.getUrlParam("sourceAppCode") || "";

