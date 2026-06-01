// src/pages/RD/features/System_Administration/components/IndexConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// Define the schema for the Index Config tab based on the reference image
const INDEX_CONFIG_FIELDS: ConfigField[] = [
  { 
    name: "showMarketPrice", 
    label: "showMarketPrice", 
    type: "yesnoswitch", 
  },
  { 
    name: "displayMaterialDescription", 
    label: "displayMaterialDescription(SAP)", 
    type: "yesnoswitch",
  },
  { 
    name: "timeZone", 
    label: "timeZone", 
    type: "select", 
    options: [
      { label: "+5.5,(Delhi,India)", value: "IST" },
      { label: "+0, (London, U.K.)", value: "GMT" },
      { label: "+8, (Beijing, China)", value: "CST" }
    ] 
  },
  { 
    name: "indexSearchPromotionTypes", 
    label: "indexSearchPromotionTypes", 
    type: "multiselect", 
    // Providing a few mock options; the component handles rendering them as chips
    options: ["Clearance", "Smart Try", "Product Scheme", "Discount"] 
  },
  { 
    name: "showLocalLanguage", 
    label: "Show Local Language For Product Specification", 
    type: "yesnoswitch",
  }
];

export default function IndexConfig() {
  // Initialize state
  const [formData, setFormData] = useState<Record<string, unknown>>({
    showMarketPrice: "",
    displayMaterialDescription: "",
    timeZone: "",
    indexSearchPromotionTypes: [],
    showLocalLanguage: "",
  });

  // Generic change handler to update state when the user interacts with any field
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit handler
  const handleSubmit = () => {
    console.log("Submitting Index Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Render your robust local component */}
      <ConfigFormTable 
        fields={INDEX_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}