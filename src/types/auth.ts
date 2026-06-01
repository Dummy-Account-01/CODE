// src/types/auth.ts

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface BusinessUnit {
  id: number;
  name: string;
  friendlyName: string;
  countryCode: string | null;
  layer: number;
  parentId: number;
  deleteStatus: string;
  createdBy: string;
  creationTime: number;
  modifiedBy: string | null;
  modificationTime: number | null;
  saleOrganizeId: string | null;
  buId: number;
  buAdminId: number | null; 
  adminId: null;
  children: BusinessUnit[] | null; 
  permissionName: null;
  permissionValue: null;
  salesOrgnizes: null;
  userConfigDTO: null;
  specialSupportTimeStart: null;
  specialSupportTimeEnd: null;
}

export interface AdminInfoData {
  adminId: string;
  buList: BusinessUnit[];
}

// Generic API response wrapper (common structure)
export interface ApiResponse<T> {
  code: number;
  message: string;
  errorMessage: string | null;
  expMsg: string | null;
  data: T;
  success: boolean;
  failed: boolean;
  error: boolean;
  failData: null;
  failMsgType: null;
  failMsg: null;
  voClass: null;
  dtoClass: null;
  genericsClass: null;
  sysConfig: null;
}

export interface SelectOrganizationRequest {
  buAdminId: number;
  id: number;
  layer: number;
  buId: number;
}

export interface SalesOrganization {
  saleOrganizeId: string;
  saleOrganizeShort: string;
  saleOrganizeName: string;
  channel: string | null;
}

export interface SelectOrganizationResponse {
  code: number;
  message: string;
  errorMessage: string | null;
  expMsg: string | null;
  data: SalesOrganization[];
  success: boolean;
  failed: boolean;
  error: boolean;
  failData: null;
  failMsgType: null;
  failMsg: null;
  voClass: null;
  dtoClass: null;
  genericsClass: null;
  sysConfig: null;
}

// ========== SetSaleOrganize Response ==========
export interface SysConfig {
  // ... only the fields you might use (or keep as `any` for now)
  saleorganizeId: string;
  accountConfig: string; // etc.
}
export interface SaleOrganize {
  saleOrganizeId: string;
  saleOrganizeShort: string;
  saleOrganizeName: string;
  // ... others
}
export interface SetSaleOrganizeData {
  sysConfig: SysConfig;
  saleOrganize: SaleOrganize;
  setting: unknown; // very large object – you can type it later if needed
}

// ========== getAllMenusByRoles Response ==========
export interface MenuItem {
  menuId: number;
  menuName: string | null;
  menuDesc: string | null;
  menuUrl: string | null;
  parentMenuId: number;
  menuRoute: string;
  mName: string;
  mSort: number;
  permissionId: number | null;
  childMenuDTOList?: MenuItem[];
  buttonDTOList?: unknown[];
  icons:string;
}

// ========== Admin Detail Response ==========
export interface AdminDetailData {
  adminId: string;
  adminName: string;
  roleIds: number[];
  roleNames: string[];
  loginPermissions: {
    menuId: number;
    menuName: string | null;
    menuUrl: string | null;
    permissionId: number;
    parentMenuId: number;
    menuRoute: string;
    mName: string;
  }[];
  // ... other fields
}