export const noConsole = false;

export const baseUrl = "";

export const SIGN_SUCCESS_PAGE = `${process.env.NODE_ENV === "dev" ? "http://0.0.0.0:8088" : (process.env.NODE_ENV === "pre" ? "http://testweb.viphrm.com" : "https://apph5.viphrm.com")}/gxjstandh5/#/`;