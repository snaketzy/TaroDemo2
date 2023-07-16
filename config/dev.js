module.exports = {
  env: {
    NODE_ENV: '"development"'
  },
  defineConstants: {
  },
  mini: {},
  /**
   * 路由模式配置
   * https://taro-docs.jd.com/docs/config-detail#h5routermode
   */
  h5: {
    router: {
      mode: "hash",
      customRoutes: {
        // "页面路径": "自定义路由"
        '/pages/default/index': '/index'
      },
    }
  }
}
