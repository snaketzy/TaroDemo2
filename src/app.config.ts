export default defineAppConfig({
  pages: [
    'pages/index/Index',
    'pages/main/Index',
    'pages/privacy/PrivacyAgree',
    'pages/privacy/RegisterProtocol',
    'pages/login/Login',
    'pages/real-name/Index',
    'pages/real-name/MobileValid',
    'pages/real-name/RealNameFinish',
    'pages/real-name/IdcardRealName',
    'pages/account/AccountList',
    'pages/contract/Index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  }
})
