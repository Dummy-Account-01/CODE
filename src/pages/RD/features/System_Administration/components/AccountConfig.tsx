// src/pages/RD/features/System_Administration/components/AccountConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the Account Config tab
const ACCOUNT_CONFIG_FIELDS: ConfigField[] = [
  { name: "dataAccessControl", label: "data access control", type: "yesnoswitch" },
  { name: "showLiveChat", label: "showLiveChat", type: "yesnoswitch" },
  { name: "showOwnPromotion", label: "showOwnPromotion", type: "yesnoswitch" },
  { name: "childUserCanOrder", label: "ChildUser CanOrder", type: "yesnoswitch" },
  { name: "addCustomerFromSap", label: "Add Customer from SAP", type: "yesnoswitch" },
  { name: "canUpdateOngoingPromotion", label: "canUpdateOngoingPromotion", type: "yesnoswitch" },
  { name: "activeFreightCharge", label: "Active Freight Charge", type: "yesnoswitch" },
  { name: "addUserAutoInitWallet", label: "addUserAutoInitWallet", type: "yesnoswitch" },
  { name: "enablePromotionStockLimit", label: "enablePromotionStockLimit", type: "yesnoswitch" },
  { name: "enablePromotionMpsFlow", label: "enablePromotionMpsFlow", type: "yesnoswitch" },
  { name: "promotionZpr3FromSap", label: "Promotion ZPR3 From SAP", type: "yesnoswitch" },
  { name: "enableParentSubsidiaryRelationship", label: "Enable Parent/Subsidiary Relationship", type: "yesnoswitch" },
  { name: "createAccountForShipTo", label: "Create account for Ship to", type: "yesnoswitch" },
  { name: "enableShareDiscountPool", label: "Enable Share discount pool", type: "yesnoswitch" },
  // 🟢 Custom radio buttons for Brazil tax calculation
  { name: "brazilTaxCalculation", label: "Brazil tax calculation", type: "radio", options: ["SAP I/F", "B2B calculation"] },
  { name: "eWalletNotesAvailable", label: "E-Wallet Notes Avaliable", type: "yesnoswitch" },
  // 🟢 Standard text inputs for the bottom two fields
  { name: "userGrade", label: "userGrade", type: "text" },
  { name: "userArea", label: "userArea", type: "text" },
];

export default function AccountConfig() {
  // 2. Initialize state with empty/false values as requested
  const [formData, setFormData] = useState<Record<string, unknown>>({
    dataAccessControl: false,
    showLiveChat: false,
    showOwnPromotion: false,
    childUserCanOrder: false,
    addCustomerFromSap: false,
    canUpdateOngoingPromotion: false,
    activeFreightCharge: false,
    addUserAutoInitWallet: false,
    enablePromotionStockLimit: false,
    enablePromotionMpsFlow: false,
    promotionZpr3FromSap: false,
    enableParentSubsidiaryRelationship: false,
    createAccountForShipTo: false,
    enableShareDiscountPool: false,
    brazilTaxCalculation: "", // Empty string for unselected radio
    eWalletNotesAvailable: false,
    userGrade: "", // Empty string for text inputs
    userArea: "",
  });

  // 3. Generic change handler to update state
  // Using `unknown` here correctly satisfies our ConfigFormTable prop types
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting Account Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={ACCOUNT_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}