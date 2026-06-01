// src/pages/RD/features/System_Administration/components/InternationalConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the International Config tab
const INTERNATIONAL_CONFIG_FIELDS: ConfigField[] = [
  { name: "showCancelOrder", label: "showCancelOrder", type: "yesnoswitch" },
  { name: "showPcsGwVol", label: "Show Pcs&G.W.&VOL", type: "yesnoswitch" },
  { name: "orderApprovalCustomerPoPiDefault", label: "OrderApprovalCustomerPO/PIDefault", type: "yesnoswitch" },
  { name: "orderApprovalEmailCopyToTradeBusiness", label: "OrderApprovalEmailCopyToTradeBusiness", type: "yesnoswitch" },
  { name: "batchUploadOrderCanSelectShipFrom", label: "BatchUploadOrderCanSelectShipFrom", type: "yesnoswitch" },
  { name: "sendShipmentEmail", label: "Send Shipment Email", type: "yesnoswitch" },
  { name: "enableProductCountryWhitelistControl", label: "Enable Product Country Whitelist Control", type: "yesnoswitch" },
  { name: "enabledDocusign", label: "enabledDocusign", type: "yesnoswitch" },
  { name: "overdueDays", label: "Overdue Days", type: "number" },
  { name: "powerConfigExclusiveMaterialGroup", label: "Power Config Exclusive Material Group(comma separate)", type: "text", placeholder: "Please input" },
  { name: "submitMessage", label: "Submit Message", type: "text", placeholder: "Please input" },
  { name: "etaDescription", label: "ETA Description", type: "text", placeholder: "Please input" },
  { name: "domesticShipAddressDescription", label: "Domestic Ship Address Description", type: "text", placeholder: "Please input" },
];

export default function InternationalConfig() {
  // 2. Initialize state with false/empty values as requested
  const [formData, setFormData] = useState<Record<string, unknown>>({
    showCancelOrder: false,
    showPcsGwVol: false,
    orderApprovalCustomerPoPiDefault: false,
    orderApprovalEmailCopyToTradeBusiness: false,
    batchUploadOrderCanSelectShipFrom: false,
    sendShipmentEmail: false,
    enableProductCountryWhitelistControl: false,
    enabledDocusign: false,
    overdueDays: "",
    powerConfigExclusiveMaterialGroup: "",
    submitMessage: "",
    etaDescription: "",
    domesticShipAddressDescription: "",
  });

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting International Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={INTERNATIONAL_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}