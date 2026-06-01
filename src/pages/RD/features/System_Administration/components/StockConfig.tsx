// src/pages/RD/features/System_Administration/components/StockConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the Stock Config tab
const STOCK_CONFIG_FIELDS: ConfigField[] = [
  { name: "showNcmCode", label: "Show NCM Code", type: "yesnoswitch" },
  { name: "showWarranty", label: "Show Warranty", type: "yesnoswitch" },
  { name: "showStock", label: "Show Stock", type: "yesnoswitch" },
  // Custom radio group for stock grade
  { name: "stockGrade", label: "stockGrade", type: "radio", options: ["All Stock", "factoryStock", "Repertory Stock", "Fuzzy Stock"] },
  { name: "showGoodsNameSort", label: "ShowGoodsNameSort", type: "yesnoswitch" },
  { name: "showOnwayStock", label: "Show Onway Stock", type: "yesnoswitch" },
  { name: "showTransportationStock", label: "Show Transportation Stock", type: "yesnoswitch" },
  { name: "showInproducingStock", label: "showInproducingStock", type: "yesnoswitch" },
  { name: "showCustomerStock", label: "Show Customer Stock", type: "yesnoswitch" },
  { name: "showDownStockList", label: "showDownStockList", type: "yesnoswitch" },
  { name: "enableProductAutoLock", label: "Enable Product Auto Lock", type: "yesnoswitch" },
  { name: "enableProductAutoUnlock", label: "Enable Product Auto Unlock", type: "yesnoswitch" },
  { name: "eolActive", label: "EOL Active", type: "yesnoswitch" },
  // Text inputs
  { name: "productEolConfig", label: "Product Eol Config", type: "text" },
  { name: "productEolDes", label: "Product Eol Des", type: "text" },
  // Textarea inputs
  { name: "zmatnrCatecodeNonCctv", label: "Zmatnr_Catecode_non_CCTV", type: "textarea", placeholder: "Please input" },
  { name: "discountPoolUsageExclusiveMaterials", label: "Discount Pool usage exclusive materials", type: "textarea", placeholder: "Please input" },
  // Text input
  { name: "stockNotFromSapMaterialGroup", label: "Stock Not From SAP Material Group(comma separate)", type: "text", placeholder: "Please input" },
];

export default function StockConfig() {
  // 2. Initialize state with empty/false values as requested
  const [formData, setFormData] = useState<Record<string, unknown>>({
    showNcmCode: false,
    showWarranty: false,
    showStock: false,
    stockGrade: "", 
    showGoodsNameSort: false,
    showOnwayStock: false,
    showTransportationStock: false,
    showInproducingStock: false,
    showCustomerStock: false,
    showDownStockList: false,
    enableProductAutoLock: false,
    enableProductAutoUnlock: false,
    eolActive: false,
    productEolConfig: "",
    productEolDes: "",
    zmatnrCatecodeNonCctv: "",
    discountPoolUsageExclusiveMaterials: "",
    stockNotFromSapMaterialGroup: "",
  });

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting Stock Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={STOCK_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}