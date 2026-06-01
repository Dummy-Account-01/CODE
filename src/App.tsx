import { Routes, Route, Navigate } from "react-router-dom";
// import LoginPage from "@/pages/LoginPage";
// import SaleOrganizePage from "@/pages/SaleOrganizePage";
// import HomePage from "@/pages/HomePage";

import AppLayout from "@/layouts/AppLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageLoader from "@/components/PageLoader";

import { Suspense, lazy } from "react";
import ProductManageDetail from "./pages/RD/features/Product_Management/pages/ProductManageDetail";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const TermsofUsePage = lazy(() => import("@/pages/TermsofUsePage"));

const SaleOrganizePage = lazy(() => import("@/pages/SaleOrganizePage"));
const HomePage = lazy(() => import("@/pages/HomePage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"))

// Pages under "Customer Management" Menu
const CustomerManagement = lazy(() => import("@/pages/RD/features/Customer_Management/pages/CustomerManagement"));
const RoleMangaement = lazy(() => import("@/pages/RD/features/Customer_Management/pages/RoleManagement"));
const RoleAddOrEdit = lazy(() => import("@/pages/RD/features/Customer_Management/pages/RoleAddOrEdit"));
const CustomerLoginRecord = lazy(() => import("@/pages/RD/features/Customer_Management/pages/CustomerLoginRecord"));
const CustomerManagementOPT = lazy(() => import("@/pages/RD/features/Customer_Management/pages/CustomerManagementOPT"));
const DeleteAccount = lazy(() => import("@/pages/RD/features/Customer_Management/pages/DeleteAccount"));

//Pages under "Product Management" Menu
const B2Bproductmanagement = lazy(() => import("@/pages/RD/features/Product_Management/pages/B2Bproductmanagement"));
const GoodsManagement = lazy(()=> import("@/pages/RD/features/Product_Management/pages/GoodsManagement"));
const PriceManagement = lazy(()=> import("@/pages/RD/features/Product_Management/pages/PriceManagement"));
const Fullboxmanagement = lazy(()=> import("@/pages/RD/features/Product_Management/pages/Fullboxmanagement"));
const SetCategory = lazy(()=> import("@/pages/RD/features/Product_Management/pages/SetCategory"));
const ProductsTags = lazy(()=> import("@/pages/RD/features/Product_Management/pages/ProductsTags"));
const ProductCategory = lazy(()=> import("@/pages/RD/features/Product_Management/pages/ProductCatergory"));
const OtherProductManagement = lazy(()=> import("@/pages/RD/features/Product_Management/pages/OtherProductManagement"));
const ProductGroup = lazy(()=> import("@/pages/RD/features/Product_Management/pages/ProductGroup"));

// Pages under "System Administration" menu
const SystemAdministrator = lazy(() => import("@/pages/RD/features/System_Administration/pages/SystemAdministrator"));
const SystemRoles = lazy(() => import("@/pages/RD/features/System_Administration/pages/SystemRoles"));
const AppVersion = lazy(() => import("@/pages/RD/features/System_Administration/pages/AppVersion"));
const SystemMenu = lazy(()=> import("@/pages/RD/features/System_Administration/pages/SystemMenu"))
const Region = lazy(()=> import("@/pages/RD/features/System_Administration/pages/Region"))
const PortalMenu = lazy(() => import("@/pages/RD/features/System_Administration/pages/PortalMenu"));
const SystemConfiguration = lazy(() => import("@/pages/RD/features/System_Administration/pages/SystemConfiguration"));
const GlobalConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/GlobalConfig"));
const SubscribePushConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/SubscribePushConfig"));
const IndexConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/IndexConfig"));
const AddressConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/AddressConfig"));
const AccountConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/AccountConfig"));
const StockConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/StockConfig"));
const OrderConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/OrderConfig"));
const UserCenterConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/UserCenterConfig"));
const BaseConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/BaseConfig"));
const InternationalConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/InternationalConfig"));
const ProductLockedConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/ProductLockedConfig"));
const ProductConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/ProductConfig"));
const AttributeConfig = lazy(() => import("@/pages/RD/features/System_Administration/components/AttributeConfig"));
const CityManagement = lazy(() => import("@/pages/RD/features/System_Administration/pages/CityManagement"));
const RegionStructure = lazy(() => import("@/pages/RD/features/System_Administration/pages/RegionStrucuture"));
const BankList = lazy(()=> import("@/pages/RD/features/System_Administration/pages/BankList"))
const ExportRecord = lazy(()=> import("@/pages/RD/features/System_Administration/pages/ExportRecord"))
const MonthReport = lazy(()=> import("@/pages/RD/features/System_Administration/pages/MonthReport"))
const SaleOrganizeManagement = lazy(()=> import("@/pages/RD/features/System_Administration/pages/SaleOrganizeManagement"))

// Pages under "SAP Data Synchronization" menu
const SyncDataFromSAP = lazy(()=> import("@/pages/RD/features/SAP_Data_Synchronization/pages/SyncDataFromSAP"))
const SyncRecord = lazy(() => import("@/pages/RD/features/SAP_Data_Synchronization/pages/SyncRecord"));

// Pages under "Promotion Management" Menu
const PromotionManagement = lazy(() => import("@/pages/RD/features/Promotion_Management/pages/PromotionManagement"));

// Pages under "General Management" Menu
const SellInAdjustment = lazy(() => import("@/pages/RD/features/General_Management/pages/SellInAdjustment"));
const SellInAdjustmentEdit = lazy(() => import("@/pages/RD/features/General_Management/pages/SellInAdjustmentEdit"));
const PolicyManagement = lazy(() => import("@/pages/RD/features/General_Management/pages/PolicyManagement"));
const PolicyEdit = lazy(() => import("@/pages/RD/features/General_Management/pages/PolicyEdit"));
const NoticeManagement = lazy(() => import("@/pages/RD/features/General_Management/pages/NoticeManagement"));
const NoticeCompile = lazy(() => import("@/pages/RD/features/General_Management/pages/NoticeCompile"));
const NoticeSendEmail = lazy(() => import("@/pages/RD/features/General_Management/pages/NoticeSendEmail"));
const HelpCenter = lazy(() => import("@/pages/RD/features/General_Management/pages/HelpCenter"));
const HelpCenterEdit = lazy(() => import("@/pages/RD/features/General_Management/pages/HelpCenterEdit"));
const LocalEmailTemplates = lazy(() => import("@/pages/RD/features/General_Management/pages/LocalEmailTemplates"));
const EmailEdit = lazy(() => import("@/pages/RD/features/General_Management/pages/EmailEdit"));
const ProvinceManagement = lazy(() => import("@/pages/RD/features/General_Management/pages/ProvinceManagement"));
const WindowManagement = lazy(() => import("@/pages/RD/features/General_Management/pages/WindowManagement"));
const MessageRecords = lazy(() => import("@/pages/RD/features/General_Management/pages/MessageRecords"));

// Pages under "Order Management" Menu
const OrderManagement = lazy(() => import("@/pages/RD/features/Order_Management/pages/OrderManagement"));
const InvoiceManagement = lazy(() => import("@/pages/RD/features/Order_Management/pages/InvoiceManagement"));
const OrderReport = lazy(() => import("@/pages/RD/features/Order_Management/pages/OrderReport"));
const WarrantyOrderManagement = lazy(() => import("@/pages/RD/features/Order_Management/pages/WarrantyOrderManagement"));
const FinancialManagement = lazy(() => import("@/pages/RD/features/Order_Management/pages/FinancialManagement"));
const CreditMemoOrder = lazy(() => import("@/pages/RD/features/Order_Management/pages/CreditMemoOrder"));

// Pages under "Report" Menu
const TODAchievementReport = lazy(() => import("@/pages/RD/features/Report/pages/TODAchievementReport"));
const ProductSchemeReport = lazy(() => import("@/pages/RD/features/Report/pages/ProductSchemeReport"));
const SellInAmount = lazy(() => import("@/pages/RD/features/Report/pages/SellInAmount"));

// Pages under "Marketing Management" Menu
const OnlineTrainingList = lazy(() => import("@/pages/RD/features/Marketing_Management/pages/OnlineTrainingList"));


export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>  
      <Routes>  
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/terms-of-use" element={<TermsofUsePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

        {/* Protected routes */}

          <Route element={<ProtectedRoute />}> {/* <--- this wrapper checks auth */}
            <Route path="/saleorganize" element={<SaleOrganizePage />} />

            <Route element={<AppLayout />}>    {/* <--- this layout is for sidebar+header rendering */}
              <Route path="/" element={<HomePage />} />

              {/* ✨ Customer Management pages */}
              <Route path="/userManage/companyAndUser" element={<CustomerManagement />} />
              <Route path="/userManage/RoleManagement" element={<RoleMangaement />} />
              <Route path="/userManage/roleAddOrEdit" element={<RoleAddOrEdit />} />
              <Route path="/userManage/customerLoginRecord" element={<CustomerLoginRecord />} />
              <Route path="/userManage/customerManagementOPT" element={<CustomerManagementOPT />} />
              <Route path="/userManage/deleteAccount" element={<DeleteAccount />} />

              {/* ✨ Product Management pages */}
              <Route path="/product/productManage" element={<B2Bproductmanagement />} />
              <Route path="/product/productManageDetail" element={<ProductManageDetail />} />
              <Route path="/product/goodsManage" element={<GoodsManagement />} />
              <Route path="/product/priceManage" element={<PriceManagement />} />
              <Route path="/product/miniBuyNum" element={<Fullboxmanagement />} />
              <Route path="/product/addCategory" element={<SetCategory />} />
              <Route path="/product/productTags" element={<ProductsTags />} />
              <Route path="/product/productCategory" element={<ProductCategory />} />
              <Route path="/product/otherproductmanagement" element={<OtherProductManagement />} />
              <Route path="/prodct/productGroup" element={<ProductGroup />} />
              
              {/* ✨ System Administration pages */}
              <Route path="/systemManage/adminlist" element={<SystemAdministrator />} />
              <Route path="/systemManage/rolelist" element={<SystemRoles />} />
              <Route path="/systemManage/appVersion" element={<AppVersion />} />
              <Route path="/systemManage/systemMenu" element={<SystemMenu />} />
              <Route path="/systemManage/regionManage" element={<Region />} />
              <Route path="/systemManage/regionStructure" element={<RegionStructure />} />
              <Route path="/systemManage/ResourceManagement" element={<PortalMenu/>}/>
              <Route path="/systemManage/systemCity" element={<CityManagement/>}/>
              <Route path="/systemManage/bankManagement" element={<BankList />}/>
              <Route path="/systemManage/baseConfig" element={<SystemConfiguration />}>
              <Route index element={<Navigate to="subscribePushConfig" replace />} />
              <Route path="subscribePushConfig" element={<SubscribePushConfig />} />
              <Route path="globalConfig" element={<GlobalConfig />} />
              <Route path="indexConfig" element={<IndexConfig />} />
              <Route path="addressConfig" element={<AddressConfig />} />
              <Route path="accountConfig" element={<AccountConfig />} />
                <Route path="stockConfig" element={<StockConfig />} />
                <Route path="orderConfig" element={<OrderConfig />} />
                <Route path="userCenterConfig" element={<UserCenterConfig />} />
                <Route path="contactConfig" element={<BaseConfig />} />
                <Route path="internationalConfig" element={<InternationalConfig />} />
                <Route path="productLockedConfig" element={<ProductLockedConfig />} />
                <Route path="productConfig" element={<ProductConfig />} />
                <Route path="attributeConfig" element={<AttributeConfig />} />
              </Route>
              <Route path="/systemManage/exportRecord" element={<ExportRecord />}/>
              <Route path="/systemManage/monthReport" element={<MonthReport />}/>
              <Route path="/systemManage/salesOrganization" element={<SaleOrganizeManagement />}/>

              {/* ✨ SAP Data Synchronization Pages */}
              <Route path="/sapInfo/interfaceList" element={<SyncDataFromSAP />}/>
              <Route path="/sapInfo/sapSyncRecord" element={<SyncRecord />}/> 

              {/* ✨ Promotion Management Pages */}
              <Route path="/promotion/promotionManage" element={<PromotionManagement />}/> 
              
              {/* ✨ General Management Pages */}
              <Route path="/baseData/sellinAdjustment" element={<SellInAdjustment />}/> 
              <Route path="/baseData/sellinAdjustmentEdit" element={<SellInAdjustmentEdit />}/>
              <Route path="/baseData/legalPolicy" element={<PolicyManagement />}/> 
              <Route path="/baseData/legalPolicyEdit" element={<PolicyEdit />}/>
              <Route path="/baseData/notice" element={<NoticeManagement />}/>
              <Route path="/baseData/noticeComplie" element={<NoticeCompile />}/>
              <Route path="/baseData/noticeSendEmail" element={<NoticeSendEmail />}/>
              <Route path="/baseData/helpCenter" element={<HelpCenter />}/>
              <Route path="/baseData/helpCenterEdit" element={<HelpCenterEdit />}/>
              <Route path="/baseData/emailManage" element={<LocalEmailTemplates />}/>
              <Route path="/baseData/emailEdit" element={<EmailEdit />}/>
              <Route path="/baseData/provinceManage" element={<ProvinceManagement />}/>
              <Route path="/baseData/shopwindowManage" element={<WindowManagement />}/>
              <Route path="/baseData/messageRecord" element={<MessageRecords />}/>

              {/* ✨ General Management Pages */}
              <Route path="/order/orderManagement" element={<OrderManagement />}/>
              <Route path="/order/invoicemanage" element={<InvoiceManagement />}/>
              <Route path="/order/orderreport" element={<OrderReport />}/>
              <Route path="/order/warrantyOrderManage" element={<WarrantyOrderManagement />}/>
              <Route path="/order/financial" element={<FinancialManagement />}/>
              <Route path="/order/creditMemoOrder" element={<CreditMemoOrder />}/>

              {/* ✨ Report Pages */}
              <Route path="/reportManage/todPerformance" element={<TODAchievementReport />}/>
              <Route path="/reportManage/promotionAnyone" element={<ProductSchemeReport />}/>
              <Route path="/reportManage/sellinAmount" element={<SellInAmount />}/>

              {/* ✨ Marketing Management Pages */}
              <Route path="/marketing/onlineTraining" element={<OnlineTrainingList />}/>
              <Route path="/marketing/onsiteTraining" element={<OnlineTrainingList />}/>
              <Route path="/marketing/OnlineTrainingHq" element={<OnlineTrainingList />}/>

              {/* fallback */}
              <Route path="*" element={<NotFoundPage />} />

            </Route> {/* End of App Layout */}
          </Route>   {/* End of Protected Route */}

      </Routes>
    </Suspense>
  );
}