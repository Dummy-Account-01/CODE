import { string } from "zod";

export type SidebarItem = {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  children?: SidebarItem[];
};

export type Mode = "RD" | "SRD";



export interface DeleteAccountData extends Record<string, unknown> {
  id: string | number;
  prmId: string;
  email: string;
  company: string;
  source: string;
  submitDate: string;
  country: string;
  submitDeal: string;
  status: string;
}

export interface B2bProductManagaData extends Record<string, unknown> {
  id: number | unknown;
  Picture: string | unknown;
  ProductName: string | unknown;
  MatDescription: string | unknown;
  GoodsName: string | unknown;
  KeyMaterial: string | unknown;
  Category1: string | unknown;
  Category2: string | unknown;
  UnitPrice: string | unknown;
  PriceValidFrom: string | unknown;
  PriceValidTo: string | unknown;
  Stock: string | unknown;
  Stock_7_14_28: string | unknown;
  Locked: string | unknown;
  SRDLocked: boolean | unknown;
  B2B_EOL: boolean | unknown;
  OutOfStock: boolean | unknown;
  Operation?: string | unknown;
}


export interface AccountData extends Record<string, unknown> {
  id: string | number;
  prmId: string;
  email: string;
  company: string;
  source: string;
  submitDate: string;
  country: string;
  submitDeal: string;
  status: string;
}

export interface LoginRecordData extends Record<string, unknown> {
  id: string | number;
  prmId: string;
  companySapId: string;
  companyName: string;
  loginEmail: string;
  region: string;
  branch: string;
  district: string;
  clientIp: string;
  loginTime: string;
  logoutTime: string;
}

export interface CustomerData {
  [key: string]: string | number | boolean;
  companyId: string;
  sapId: string;
  companyName: string;
  userGroup: string;
  createDate: string;
  type: string;
  active: "Yes" | "No"; // Strict typing helps prevent bugs
  specialSupportAvailability: string;
  specialSupportValidPeriod: string;
}


export interface ExtendedCustomerData {
  [key: string]: string | number | boolean;
}

export interface RoleData extends Record<string, unknown> {
  id: string | number;
  roles: string;
  country: string;
  roleType: string;
  description: string;
  creationTime: string;
}

export interface DeleteAccountData extends Record<string, unknown> {
  id: string | number;
  prmId: string;
  email: string;
  company: string;
  source: string;
  submitDate: string;
  country: string;
  submitDeal: string;
  status: string;
}

export interface TableColumnConfig {
  id: string;
  label: string;
  align?: "left" | "right" | "center" | "justify" | "inherit";
  minWidth?: number | string;
  maxWidth?: number | string;
}

export interface RoleData extends Record<string, unknown> {
  id: string | number;
  roles: string;
  country: string;
  roleType: string;
  description: string;
  creationTime: string;
}


export type NodeType = {
  id: number;
  name: string;
  layer: number;
  friendlyName: string;
  abbr: string;
  operation: string;
  children?: NodeType[];
};

export interface RegionTable extends Record<string, unknown> {
  id: number,
  nodeId: string | number;
  nodeName: string;
  preParentName: string;
  subParentName: string;
  createdBy: string;
  creationTime: string;
}



export interface RoleTableRow extends Record<string, unknown> {
  id: number;
  roleId: number;
  roleName: string;
  roleDesc: string;
  addTime: string;
  creator: string;
  updateTime: string;
  lastModify: string;
}

export interface SystemAdminData extends Record<string, unknown> {
  adminId: string | number;
  adminName: string;
  roleNames: string;
  adminEmailCipher: string;
  saleOrgIDs: string;
  userIds: string[];
}


export interface SaleOrganizeData extends Record<string, unknown> {
  id: string;
  no: number;
  factoryId: string;
  factoryName: string;
  salesOrgId: string;
  normalStockLocation: string;
  specialStockLocation: string;
}

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface ProvinceData {
  provinceId: number;
  provinceName: string;
  cityList: CityData[];
}

export interface CityData {
  cityId: number;
  cityName: string;
}

export interface BankData extends Record<string, unknown> {
  id: string | number;
  bankName: string;
  branchBankName: string;
  country: string;
  ifscCode: string;
  branchBankState: string;
  branchBankCity: string;
  branchBankAddress: string;
  province: string;
  city: string;
}

export interface AppVersionData extends Record<string, unknown> {
  id: string | number;
  appType: string;
  clientType: string;
  version: string;
  versionNumber: number | string;
  forceUpdate: string;
  publishDate: string;
  activeStatus: string;
}

export interface ExportRecordData extends Record<string, unknown> {
  id: string;
  exportType: string;
  exportStatus: string;
  progressBar: number;
  failureCause: string;
  startTime: string;
  completeTime: string;
  operator: string;
  usedTime: number;
}


export interface PromotionData extends Record<string, unknown> {
  id: string;
  promotionCode: string;
  promotionName: string;
  promotionType: string;
  status: string;
  createdDate: string;
  startDate: string;
  endDate: string;
  submitDate: string;
  createdUser: string;
  currentApprover: string;
}

export interface SyncRecordData extends Record<string, unknown> {
  id: string;
  userName: string;
  interfaceName: string;
  interfaceDesc: string;
  runStatus: string;
  isSuccess: string;
  failureCause: string;
  startTime: string;
  completeTime: string;
  usedTime: string | number;
}

export interface AppVersionItem {
  versionId: number;
  phoneType: string;          // '1' = Android, '2' = iOS
  version: string;
  versionCode: number;
  mustUpdate: string;         // '0' or '1'
  url: string;
  appType: string;            // '01' = ePartner, '02' = APP
  activeStatus: string;       // '0' or '1'
  createdBy: string | null;
  creationTime: number | null;
  modifiedBy: string | null;
  modificationTime: number | null;
  deleteStatus: string;
  content: string | null;
  appTypeValue: string;       // e.g., "ePartner-APP"
  phoneTypeValue: string;     // "android" / "IOS"
  mustUpdateValue: string;    // "yes" / "no"
  activeStatusValue: string;  // "yes" / "no"
}

export interface GetAppVersionListRequest {
  pagination: {
    current: number;
    pageSize: number;
  };
  condition: {
    appType?: string;
    phoneType?: string;
    version?: string;
    mustUpdate?: string;
    activeStatus?: string;
  };
}

export interface AddAppVersionRequest {
  appType: string;      // '01' or '02'
  phoneType: string;    // '1' or '2'
  version: string;
  versionCode: number;
  mustUpdate: string;   // '0' or '1'
  activeStatus: string; // '0' or '1'
  url: string;
  content?: string;
}

export interface AddAppVersionResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
  data: null;
}

export interface GetAppVersionListResponse {
  code: number;
  message: string;
  success: boolean;
  data: {
    list: AppVersionItem[];
    pageSize: number;
    totalSize: number;
    pageNum: number;
    totalNum: number;
    pagination: {
      current: number;
      pageSize: number;
      total: number;
    };
    // ... other fields
  };
}

export interface AppVersionDetailResponse {
  code: number;
  message: string;
  success: boolean;
  data: AppVersionItem; // same as in the list
}

export interface UpdateAppVersionRequest {
  versionId: number;
  appType: string;      // '01' or '02'
  phoneType: string;    // '1' or '2'
  version: string;
  versionCode: number;
  mustUpdate: string;   // '0' or '1'
  activeStatus: string; // '0' or '1'
  url: string;
  content?: string;
}

export interface UpdateAppVersionResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
  data: null;
}

export interface DeleteAppVersionRequest {
  versionId: number;
}

export interface DeleteAppVersionResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
  data: null;
}

export interface CityItem {
  [key: string]: unknown;
  cityId: number;
  cityName: string;
  countryId: number;
  provinceId: number;
  provinceName: string;
  createdBy: string;
  modifiedBy: string | null;
  creationTime: number;
  modificationTime: number | null;
  deleteStatus: string;
  realCity: string;
  isBlock: string;      // '0' = active, '1' = blocked
  needIndiaCityRemark: string | null;
}

export interface ApiErrorFields {
  failMsg?: string;
  errorMessage?: string;
  failMsgType?: string;
  // ... other fields as needed
}

export interface GetCityListRequest {
  pageNum: number;
  current?: number;     // Some APIs use both; you can just send pageNum
  pageSize: number;
  // Add search filters when needed
  cityName?: string;
  provinceId?: number;
}

export interface GetCityListResponse {
  code: number;
  message: string;
  success: boolean;
  data: {
    pageNum: number;
    pageSize: number;
    size: number;
    total: number;
    pages: number;
    list: CityItem[];
    // ... other pagination fields
  };
}

export interface ProvinceItem {
  provinceId: number;
  provinceName: string;
  countryId: number;
  // other fields if needed
  cityList?: CityItem[]; // optional if you need cities
}

export interface GetProvinceCityListResponse {
  code: number;
  message: string;
  success: boolean;
  data: ProvinceItem[];
}

export interface AddCityRequest {
  cityName: string;
  provinceId: number;
  isBlock: string;  // '0' or '1'
}

export interface AddCityResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
}

export interface EditCityRequest {
  cityId: number;
  cityName: string;
  provinceId: number;
  isBlock: string;  // '0' = active, '1' = inactive
}

export interface EditCityResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
}

export interface RoleItem {
  roleId: number;
  roleName: string;
  roleDesc: string | null;
  createdBy: string | null;
  creationTime: number | null;  // timestamp
  modifiedBy: string | null;
  modificationTime: number | null;
  specialAuthority: string | null;
  specialAuthorityList: string[];
}

export interface ApiErrorFields {
  failMsg?: string;
  errorMessage?: string;
  failMsgType?: string;
  // ... other fields as needed
}

export interface GetAllRolesResponse {
  code: number;
  message: string;
  success: boolean;
  data: RoleItem[];
}

export interface UserOrganizeItem {
  // we can leave as unknown for now
  [key: string]: unknown;
}

export interface GetUserOrganizeListResponse {
  code: number;
  message: string;
  success: boolean;
  data: UserOrganizeItem[];
}

export interface AddOrUpdateRoleRequest {
  roleName: string;
  roleDesc?: string;
  specialAuthorityList: string[];
  permissionIdList?: number[];   // permission IDs (numbers)
  roleId?: number;              // for update
}

export interface AddOrUpdateRoleResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
  data: number;                 // roleId (new for add, existing for update)
}

export interface DeleteRoleRequest {
  roleId: number;
  roleName: string;
}

export interface DeleteRoleResponse extends ApiErrorFields {
  code: number;
  message: string;
  success: boolean;
  // data might be null or empty
}

interface ButtonDTO {
  buttonId: number;
  permissionId: number | null;
}
export interface RoleMenuItem {
  menuId: number;
  permissionId: number | null;
  childMenuDTOList?: RoleMenuItem[];
  buttonDTOList?: ButtonDTO[];
  // other fields are optional for our extraction
}

export interface GetRoleMenusResponse {
  code: number;
  message: string;
  success: boolean;
  data: RoleMenuItem[];
  permissionIdList: number[];
}

export interface FactoryItem {
  saleOrganizeId: string;
  id: string;
  name: string;
  repertorys: string[];
  specialStockLocation: string[] | null;
  parentSaleOrganizeId: string | null;
}

export interface SaleOrganizeEditData {
  saleOrganizeId: string;
  saleOrganizeShort: string;
  saleOrganizeName: string;
  channel: string;
  groups: string;
  priceStyle: string;
  discountStyle: string;
  parentSaleOrganizeId: string | null;
  factoryList: FactoryItem[];
  // other fields as needed (createdBy, creationTime, etc.)
  [key: string]: unknown; // allow spreading
}

export interface SaleOrganizeEditResponse {
  code: number;
  message: string;
  success: boolean;
  data: SaleOrganizeEditData;
}

export interface ParentSaleOrganizeItem {
  saleOrganizeId: string;
  saleOrganizeShort: string;
  saleOrganizeName: string;
}

export interface GetAllParentsResponse {
  code: number;
  message: string;
  success: boolean;
  data: ParentSaleOrganizeItem[];
}

export interface EditSubmitRequest {
  saleOrganizeId: string;
  saleOrganizeShort: string;
  saleOrganizeName: string;
  parentSaleOrganizeId: string | null;
  channel: string;
  groups: string;
  priceStyle: string;
  discountStyle: string;
  factoryList: FactoryItem[];
  factory: string;                // JSON string of factoryList
  // Include other fields from the original edit response
  // The rest will be taken from the original edit data
  // (we'll spread the original data and override only changed fields)
}


export type TreeItems = {
  id: string;
  label: string;
  type?: string | number | "menu" | "button" | "submenu";
  buttonId?: number;
  children?: TreeItems[];
  menuId?: string;
  url?: string;
  code?: string;
  menuRoute?: string;
  productTypeId?:number;
  productSupTypeId?:string | number;
  parentId?:string;
  level?: number;
  goodsId?: number | string;       // first available own/child goodsId
  goodsIdList?: number[]; 
  productSapId?:string
};

export type SelectionMode = 'none' | 'single' | 'multiple';


export type Props = {
  data: TreeItems[];
  isActiveSearch?: boolean;
  selectionMode?: SelectionMode;
  selectedId?: string | null;
  onSelect?: (item: TreeItems) => void;
  checkedIds?: string[];
  onCheck?: (newCheckedIds: string[]) => void;
  showExpandCollapse?: boolean;
  isDisable?: boolean;
};


export interface AddRoleForm {
  roleId?: number;
  roleName: string;
  roleDesc: string;
  specialAuthority: string[];
  permissionIdList: string[];
  specialAuthorityList: string[];
}

export interface AddRoleModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (formData: AddRoleForm) => void;
  initialData?: AddRoleForm | null;
  menuTreeData: TreeItems[];
  menuIdToPermissions: Map<number, number[]>;
  permissionToNodeId: Map<number, string>;
}

export interface ProductType {
  brand?: string;
  brandName?: string;
  productTypeId?: number;
  typeName?: string;
  subProductTypes?: ProductType[] | null;
  parentId?:any;
  [key: string]: any;
}

export interface CTAButtonConfigB2b {
  label: string;
  variant?: "contained" | "outlined" | "text"; // Default is 'contained' if omitted
  onClick?: (event: React.MouseEvent<HTMLButtonElement>, item: TreeItems) => void;
  disabled?: boolean;
  display?: string;
  // Icons
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  // Specific properties for file upload buttons
  isFileUpload?: boolean;
  onFileUpload?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  acceptFiles?: string; // e.g., ".csv,.xlsx,.xls"
}