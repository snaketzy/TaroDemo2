/* eslint-disable @typescript-eslint/interface-name-prefix */
export interface IResult {
  result: number;
  detail: string;
  data?: any;
}

export interface IMenu {
  code: string;
  text: string;
  link?: string;
  params?: { [key: string]: any };
  type?: "search" | "hash" | "state";
}

export interface IPagination {
  pageSize: number;
  current: number;
  total?: number;
  totalPages?: number;
}

export interface IMapType {
  dataKey: string;
  dataValue: string;
}

export interface ITargetType {
  dataKey: string;
  dataValue: string;
}

export interface IUser {
  userId: string;
  realName: string;
  picture: string;
  gender: string;
  email: string;
  emailActive: string;
  mobile: string;
  mobileActive: string;
}

export interface ICompany {
  name: string;
  englishName: string;
  shortName: string;
  companyId: string;
  companyLogo: string;
  companyType: string;
  userId: string;
  address: string;
  statusFlag: string;
  roleType: number;
}

export interface IArea {
  areaID: number;
  areaName: string;
}

export interface ICity {
  cityID: number;
  cityName: string;
  areaList?: IArea[];
}

export interface IProvince {
  provinceID: number;
  provinceName: string;
  cityList?: ICity[];
}

export interface MsApp {
  /**
   * appId
   *
   * @type {string}
   * @memberof MsApp
   */
  appId: string;
  /**
   * appCode
   *
   * @type {string}
   * @memberof MsApp
   */
  appCode: string;
  /**
   * 应用名称
   *
   * @type {string}
   * @memberof MsApp
   */
  appName: string;
  /**
   * 应用类型区分
   * 4-平台应用 其他-非平台应用
   *
   * @type {string}
   * @memberof MsApp
   */
  appTypeId?: number;
  /**
   * 应用链接地址
   *
   * @type {string}
   * @memberof MsApp
   */
  appUrl?: string;
  /**
   * 应用文字图标
   *
   * @type {string}
   * @memberof MsApp
   */
  appFontName?: string;
  /**
   * 文字图标颜色
   *
   * @type {string}
   * @memberof MsApp
   */
  appFontColor?: string;
  /**
   * 显示方式 1：内嵌 2：外链
   *
   * @type {("1" | "2")}
   * @memberof MsApp
   */
  displayMode?: "1" | "2";
  /**
   * 是否常用 0：非常用 1：常用
   *
   * @type {("0" | "1")}
   * @memberof MsApp
   */
  settingFlag?: "0" | "1";
  /**
   * 分组 1：右上角 2：其他
   *
   * @type {("1" | "2")}
   * @memberof MsApp
   */
  groupId?: "1" | "2";
}

/**通用对象接口 */
export interface ObjectArray {
  [x: string]: string | number | undefined;
}

export interface ModalPositiion {
  top: number;
  height: number;
}

/**
 * 对象类型
 */
export interface MapType {
  [key: string]: any;
}

/**
 * 菜单类型       
 */
export interface MenuType {
  /** 菜单主键id */
  id: number;
  /** 分组名称（下级菜单的分组） */
  groupName: string;
  /** 分组图标 */
  groupIconName: string;
  /** 功能名称 */
  functionName: string;
  /** 功能编码 */
  functionCode: string;
  /** 图标名称 */
  iconName: string;
  /** 访问地址 */
  visitURL: string;
  /** 外链应用编码（比如A系统要外链B系统，此变量就是A系统的应用编码）*/
  sourceAppCode?: string;
  /** 使用外链的应用编码（比如A系统要外链B系统，此变量就是B系统的应用编码）*/
  targetAppCode?: string;
  /** 外链系统的访问地址 */
  externalUrl?: string;
  /** 路由地址中的额外的参数 */
  params?: string;
  /** 子菜单 */
  children?: MenuType[];
}

/**
 * 分页类型
 */
export interface PaginationType {
  /** 每页条数 */
  pageSize: number;
  /** 当前页 */
  current: number;
  /** 总条数 */
  total?: number;
  /** 总页数 */
  totalPages?: number;
}

/**
 * 树形结构子类型
 */
export interface CommonTreeChildListType {
  dataKey: string;
  dataValue: string;
  level: number;
  parentDataKey: string;
}

/**
 * 省市列表类型
 */
export interface CommonTreeListType extends CommonTreeChildListType {
  items: CommonTreeChildListType[];
}

/** 弹框数据类型 */
export interface ModalDataType {
  /** 是否可见 */
  visible: boolean;
  /** 弹框类型 */
  type: "add" | "edit";
  /** 当前数据 */
  data: any;
}