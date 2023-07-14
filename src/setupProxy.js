const { createProxyMiddleware } = require("http-proxy-middleware");

const env = "pre";

const commonPreUrl = "http://premoss.viphrm.com/"
const commonProUrl = "http://moss.viphrm.com/"

module.exports = function (app) {
  app.use(
    createProxyMiddleware("/permissionServer", {
      target: env === "pro" ? commonProUrl : env === "pre" ? "http://prepermission.viphrm.com" : "http://192.168.2.118:26001/",
      changeOrigin: true
    })
  ),
    app.use(
      createProxyMiddleware("/home-server", {
        target: env === "pro" ? commonProUrl : env === "pre" ? commonPreUrl : "http://192.168.2.118:26005/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/filemanager", {
        target: env === "pro" ? commonProUrl : env === "pre" ? commonPreUrl : "http://192.168.2.118:9077/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/ehr", {
        target: "http://114.67.64.190:6006/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/api", {
        target: env === "pro" ? commonProUrl : env === "pre" ? "http://114.67.95.88:15100/" : "http://192.168.2.124:15100/",
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      })
    ),
    app.use(
      createProxyMiddleware("/salary/calculate/enterprise", {
        target: env === "pro" ? "https://salaryslipmanager.viphrm.com/" : "http://presalarymanager.viphrm.com/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/salaryCpayQy", {
        target: env === "pro" ? "https://salaryweizhi.viphrm.com/" : "http://testsalaryweizhi.viphrm.com/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/auth", {
        target: env === "pro" ? "https://salaryweizhi.viphrm.com/" : "http://testsalaryweizhi.viphrm.com/",
        changeOrigin: true
      })
    ),
    app.use(
      createProxyMiddleware("/econtractCompany", {
        "target": env === "pro" ? "https://econtractcompany.viphrm.com" : "http://testecontractcompany.viphrm.com/",
        changeOrigin: true
      })
    )
};
