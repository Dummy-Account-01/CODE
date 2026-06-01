// src/pages/RD/features/System_Administration/components/OrderConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the Order Config tab
const ORDER_CONFIG_FIELDS: ConfigField[] = [
  { name: "promotionAccumulative", label: "Promotion Accumulative", type: "yesnoswitch" },
  { name: "showNotafiscalNumber", label: "Show Notafiscal Number", type: "yesnoswitch" },
  { name: "showDeliveryLock", label: "showDeliveryLock", type: "yesnoswitch" },
  { name: "canUploadOrder", label: "canUploadOrder", type: "yesnoswitch" },
  { name: "sendOrderCancelMail", label: "sendOrderCancelMail", type: "yesnoswitch" },
  { name: "showCancelOrder", label: "showCancelOrder", type: "yesnoswitch" },
  { name: "showCdcCheckBox", label: "Show CDC CheckBox", type: "yesnoswitch" },
  { name: "showClearanceCheckBox", label: "Show Clearance CheckBox", type: "yesnoswitch" },
  { name: "showPcsGwVol", label: "Show Pcs&G.W.&VOL", type: "yesnoswitch" },
  { name: "showTax", label: "Show Tax", type: "yesnoswitch" },
  { name: "showDifferentPaymentTerms", label: "Show Different Payment Terms", type: "yesnoswitch" },
  { name: "canWallet", label: "canWallet", type: "yesnoswitch" },
  { name: "checkEWallet", label: "Check E-wallet", type: "yesnoswitch" },
  { name: "checkTermsAndConditions", label: "checkTermsAndConditions", type: "yesnoswitch" },
  { name: "showDownOrderBtn", label: "ShowDownOrderBtn", type: "yesnoswitch" },
  { name: "showDownInvoiceBtn", label: "showDownInvoiceBtn", type: "yesnoswitch" },
  { name: "showChangeAddressBtn", label: "showChangeAddressBtn", type: "yesnoswitch" },
  { name: "showDefaultOrderIdCustomPO", label: "showDefaultOrderIdCustomPO", type: "yesnoswitch" },
  { name: "orderSapEmailTrigger", label: "orderSapEmailTrigger", type: "yesnoswitch" },
  { name: "canUpcCode", label: "canUpcCode", type: "yesnoswitch" },
  { name: "enableWarrantyExtendSales", label: "enable warranty extend sales", type: "yesnoswitch" },
  { name: "postsalesExtendEnable", label: "Postsales Extend Enable", type: "yesnoswitch" },
  { name: "enableResourceGroup", label: "enableResourceGroup", type: "yesnoswitch" },
  { name: "enabledDocusign", label: "enabledDocusign", type: "yesnoswitch" },
  { name: "showOrderDetailNpd", label: "Show Order Detail NPD", type: "yesnoswitch" },
  { name: "enableOrderBillForPayment", label: "enableOrderBillForPayment", type: "yesnoswitch" },
  { name: "orderBillForPaymentEmail", label: "orderBillForPaymentEmail", type: "yesnoswitch" },
  { name: "showRusSpecificationStatus", label: "Show RUS Specification Status", type: "yesnoswitch" },
  { name: "showHandlingFee", label: "Show Handling Fee", type: "yesnoswitch" },
  { name: "showExchangeRate", label: "Show Exchange Rate", type: "yesnoswitch" },
  { name: "enableCoverSinglePromotion", label: "Enable Cover Single Promotion", type: "yesnoswitch" },
  { name: "openRddTime", label: "Open RDD Time", type: "yesnoswitch" },
  { name: "sendNoSapOrderRemindEmail", label: "Send No Sap Order Remind Email", type: "yesnoswitch" },
  { name: "showShippingCost", label: "Show Shipping Cost", type: "yesnoswitch" },
  { name: "submitMessage", label: "Submit Message", type: "text", placeholder: "Please input" },
  { name: "upcCodeOrderEmail", label: "upcCodeOrderEmail", type: "text", placeholder: "Please input" },
  { name: "orderUpdateEmailCcConf", label: "orderUpdateEmailCcConf(The other one is comma separated.)", type: "text", placeholder: "Please input" },
  { name: "orderSapErrorRemindEmail", label: "orderSapErrorRemindEmail(The other one is comma separated.)", type: "text", placeholder: "Please input" },
  { name: "vat", label: "VAT", type: "text", placeholder: "Please input" },
  { name: "biggestDiscount", label: "biggestDiscount", type: "number", placeholder: "Please input" },
  { name: "distributionMode", label: "distributionMode", type: "text", placeholder: "Please input" },
  { name: "walletManager", label: "walletManager", type: "text", placeholder: "Please input" },
  { name: "enablePaymentTermsSelectable", label: "EnablePaymentTermsSelectable(Domestic only)", type: "yesnoswitch" },
  { name: "clearanceCdcTitle", label: "Clearance CDC Title", type: "text", placeholder: "Please input" },
  { name: "cdcDescription", label: "CDC Description", type: "text", placeholder: "Please input" },
  { name: "clearanceCdcContent", label: "Clearance CDC Content", type: "text", placeholder: "Please input" },
  { name: "todBatchMaxCountLimit", label: "TOD Batch MaxCount Limit", type: "number", placeholder: "Please input" },
  { name: "anyonePricingType", label: "Anyone Pricing Type", type: "text", placeholder: "Please input" },
  { name: "singlePromotionPricingType", label: "Single Promotion Pricing Type", type: "text", placeholder: "Please input" },
  { name: "clearancePricingType", label: "Clearance Pricing Type", type: "text", placeholder: "Please input" },
  { name: "orderDiscountPricingType", label: "Order Discount Pricing Type", type: "text", placeholder: "Please input" },
  { name: "smartTryPricingType", label: "Smart Try Pricing Type", type: "text", placeholder: "Please input" },
  { name: "lightningDealType", label: "Lightning Deal Type", type: "text", placeholder: "Please input" },
  { name: "additionalPricingType", label: "Additional Pricing Type", type: "text", placeholder: "Please input" },
  { name: "productComboType", label: "Product Combo Type", type: "text", placeholder: "Please input" },
  { name: "grossValuePricingType", label: "Gross Value Pricing Type", type: "text", placeholder: "Please input" },
  { name: "orderType", label: "Order Type", type: "text", placeholder: "Please input" },
  { name: "freeExchangeMaterialGroup", label: "Free Exchange Material Group(comma separate)", type: "text", placeholder: "Please input" },
  { name: "enablePramaBrand", label: "Enable Prama Brand", type: "yesnoswitch" },
  { name: "showBackOrder", label: "Show Back Order", type: "yesnoswitch" },
];

export default function OrderConfig() {
  // 2. Initialize state with false/empty string defaults as requested
  const [formData, setFormData] = useState<Record<string, unknown>>({
    promotionAccumulative: false,
    showNotafiscalNumber: false,
    showDeliveryLock: false,
    canUploadOrder: false,
    sendOrderCancelMail: false,
    showCancelOrder: false,
    showCdcCheckBox: false,
    showClearanceCheckBox: false,
    showPcsGwVol: false,
    showTax: false,
    showDifferentPaymentTerms: false,
    canWallet: false,
    checkEWallet: false,
    checkTermsAndConditions: false,
    showDownOrderBtn: false,
    showDownInvoiceBtn: false,
    showChangeAddressBtn: false,
    showDefaultOrderIdCustomPO: false,
    orderSapEmailTrigger: false,
    canUpcCode: false,
    enableWarrantyExtendSales: false,
    postsalesExtendEnable: false,
    enableResourceGroup: false,
    enabledDocusign: false,
    showOrderDetailNpd: false,
    enableOrderBillForPayment: false,
    orderBillForPaymentEmail: false,
    showRusSpecificationStatus: false,
    showHandlingFee: false,
    showExchangeRate: false,
    enableCoverSinglePromotion: false,
    openRddTime: false,
    sendNoSapOrderRemindEmail: false,
    showShippingCost: false,
    submitMessage: "",
    upcCodeOrderEmail: "",
    orderUpdateEmailCcConf: "",
    orderSapErrorRemindEmail: "",
    vat: "",
    biggestDiscount: "",
    distributionMode: "",
    walletManager: "",
    enablePaymentTermsSelectable: false,
    clearanceCdcTitle: "",
    cdcDescription: "",
    clearanceCdcContent: "",
    todBatchMaxCountLimit: "",
    anyonePricingType: "",
    singlePromotionPricingType: "",
    clearancePricingType: "",
    orderDiscountPricingType: "",
    smartTryPricingType: "",
    lightningDealType: "",
    additionalPricingType: "",
    productComboType: "",
    grossValuePricingType: "",
    orderType: "",
    freeExchangeMaterialGroup: "",
    enablePramaBrand: false,
    showBackOrder: false,
  });

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting Order Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={ORDER_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}