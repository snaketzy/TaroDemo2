const config = {
  projectName: 'taro-GXJStandardH5',
  date: '2023-7-15',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [],
  defineConstants: {
  },
  copy: {
    patterns: [
    ],
    options: {
    }
  },
  framework: 'react',
  compiler: 'webpack5',
  cache: {
    enable: false // Webpack 持久化缓存配置，建议开启。默认配置请参考：https://docs.taro.zone/docs/config-detail#cache
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {

        }
      },
      url: {
        enable: true,
        config: {
          limit: 1024 // 设定转换尺寸上限
        }
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: 'module', // 转换模式，取值为 global/module
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      }
    }
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: {
        enable: true,
        config: {
        }
      },
      cssModules: {
        enable: false, // 默认为 false，如需使用 css modules 功能，则设为 true
        config: {
          namingPattern: 'module', // 转换模式，取值为 global/module
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      },
      // 根据工薪记源代码设置根fontsize
      pxtransform: {
        enable: true,
        config: {
          maxRootSize: 60 // 默认为40，需修改
        }
      }
    },
    /**
     * 路由模式配置
     * https://taro-docs.jd.com/docs/config-detail#h5routermode
     */
    router: {
      mode: "hash",
      customRoutes: {
        // "页面路径": "自定义路由"
        '/pages/index/Index': '/index',
        '/pages/main/Index': '/main',
        '/pages/privacy/PrivacyAgree': '/privacyagree',
        '/pages/privacy/RegisterProtocol': '/registerprotocol',
        '/pages/login/Login': '/login',
        '/pages/real-name/Index': '/realname',
        '/pages/real-name/MobileValid': '/mobilevalid',
        '/pages/real-name/RealNameFinish': '/realnamefinish',
        '/pages/real-name/IdcardRealName': '/idcardrealname',
        '/pages/account/AccountList': '/accountlist',
        '/pages/contract/Index': '/sign'
      },
    },
    // 经过这一配置之后，代码中引入的处于 `node_modules/taro-ui/` 路径下的样式文件均会经过 postcss 的编译处理。
    esnextModules: ['taro-ui'],
    devServer: {
      proxy: {
        "/makerApi": {
          target: "https://testweb.viphrm.com/",
          changeOrigin: true
        }
      }
    }
  }
}

module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'))
  }
  return merge({}, config, require('./prod'))
}
