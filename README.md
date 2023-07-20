# [node环境]()
```
16.18.0
```

# [目录结构]()
```
项目配置文件
project.config.json


开发配置文件集，包括自定义路由
/config

页面模块集
/pages

各页面模块对应数据状态集
/models

类似小程序的全局定义，定义入口模块
app.config.ts

编译配置
babel.config.js

```

# [测试用账号]()
```
13849025233

后端的再次获取验证码周期为 3m

http://testweb.viphrm.com/gxjstandh5/#/login?token=eyJhbGciOiJIUzI1NiJ9.eyJjcmVhdGVkIjoxNTY3NTYyNzAyNzg0LCJleHAiOjE4Nzg2MDI3MDIsInVzZXJpZCI6IjI2MTE1Mjc3MyIsImp0aSI6IjI2MTE1Mjc3MyIsImNpZCI6IjI2MTE1Mjc3MyJ9.Sr7KwGdsOA2WYH4cqydtRTEpoX3zo8mvfQjuW97qlTM

http://192.168.3.254:10086/#/main?openId=108612369.eyJhbGciOiJIUzI1NiJ9.eyJhcHBpZCI6IjE2MDMiLCJleHAiOjE2OTMxMzcyNDgsInVzZXJpZCI6IjEwODYxMjM2OSJ9.URWFVWpVvP-nrmYK7MOmN1ZBiJ7P88qC28eZVRkrAJE&clientId=261152773
```

# [移植进度]()
```
<Route exact path="/" component={MobileValid} /> 
// doing
<Route path="/realname" component={RealName} />
// done
<Route path="/sign" component={Sign} />
<Route path="/contractsuccess" component={SignSuccess} />
<Route path="/contractsystemsuccess" component={ContractSystemSuccess} />
<Route path="/bindbank" component={BindBank} />
<Route path="/addcard" component={AddCard} />
<Route path="/banklist" component={BankList} />
<Route path="/payagreement" component={payArgeement} />
<Route path="/emptypage" component={EmptyPage} />
<Route path="/operatecomplete" component={OperateComplete} />
//done
<Route path="/mobilevalid" component={MobileValid} /> 
<Route path="/balancelist" component={BalanceList} />
<Route path="/balancedetail" component={BalanceDetail} />
//done
<Route path="/main" component={Main} /> 
// done
<Route path="/realnameFinish" component={RealNameFinish} />
<Route path="/contractcountlist" component={ContractCountList} />
<Route path="/changeMobile" component={ChangeMobile} />
<Route path="/changeMobilesure" component={ChangeMobileSure} />
<Route path="/contractlist" exact component={ContractList} />
<Route path="/contractagreement" component={AgreementDetail} />
<Route path="/contractdetail" exact component={ContractDetail} />
//done
<Route path="/accountlist" component={AccountList} />
<Route path="/settingpwd" component={SettingPwd} />
<Route path="/settingpwdinput" component={SettingPwdInput} />
<Route path="/forgetpwdmain" component={ForgetPwdMain} />
<Route path="/withdraw" component={Withdraw} />
<Route path="/validpaypwd" component={ValidPayPwd} />
<Route path="/forgetbanklist" component={ForgetBankListComponent} />
<Route path="/forgetpwdwithcard" component={ForgetPwdWithCardComponent} />
<Route path="/selectbindbank" component={SelectBindBank} />
<Route path="/bindfail" component={BindFail} />
// doing
<Route path="/idcardrealname" component={IdcardRealName} />
//done
<Route path="/login" component={Login} />
<Route path="/tasklist" component={TaskList} />
<Route path="/taskdetail" component={TaskDetail} />
<Route path="/incomedetails" component={IncomeDetails} />
<Route path="/associatedtasksList" component={AssociatedTasksList} />
<Route path="/tasktaxationdetail" component={TaskTaxationDetail} />
<Route path="/hassign" component={SignContractSuccess} />
//done
<Route path="/registerprotocol" component={RegisterProtocol} />
//done
<Route path="/privacyagree" component={PrivacyAgree} />
```