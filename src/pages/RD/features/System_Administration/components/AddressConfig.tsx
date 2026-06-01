// src/pages/RD/features/System_Administration/components/AddressConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// Define the schema for the Address Config tab
const ADDRESS_CONFIG_FIELDS: ConfigField[] = [
  { name: "canCustom", label: "canCustom", type: "yesnoswitch" },
  { name: "canShowCountry", label: "canShowCountry", type: "yesnoswitch" },
  { name: "canShowProvince", label: "canShowProvince", type: "yesnoswitch" },
  { name: "canShowCompanyName", label: "canShowCompanyName", type: "yesnoswitch" },
  { name: "canEditCountry", label: "canEditCountry", type: "yesnoswitch" },
  { name: "canEditProvince", label: "canEditProvince", type: "yesnoswitch" },
  { name: "canEditCompanyName", label: "canEditCompanyName", type: "yesnoswitch" },
];

export default function AddressConfig() {
  // Initialize state with booleans to match the YesNoSwitch behavior
  const [formData, setFormData] = useState<Record<string, boolean>>({
    canCustom: false,
    canShowCountry: false,
    canShowProvince: false,
    canShowCompanyName: false,
    canEditCountry: false,
    canEditProvince: false,
    canEditCompanyName: false,
  });

  // Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    // We know value is a boolean here because all fields are 'yesnoswitch'
    setFormData((prev) => ({ ...prev, [name]: value as boolean }));
  };

  // Submit handler
  const handleSubmit = () => {
    console.log("Submitting Address Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Render the robust local table component */}
      <ConfigFormTable 
        fields={ADDRESS_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}