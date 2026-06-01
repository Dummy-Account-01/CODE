// src/pages/RD/features/System_Administration/components/ProductLockedConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the Product Locked Config tab
const PRODUCT_LOCKED_CONFIG_FIELDS: ConfigField[] = [
  { 
    name: "productsLockedSendEmailTo", 
    label: "Products Locked Send Email to:", 
    type: "text", 
    placeholder: "Please input" 
  }
];

export default function ProductLockedConfig() {
  // 2. Initialize state with an empty value
  const [formData, setFormData] = useState<Record<string, unknown>>({
    productsLockedSendEmailTo: "",
  });

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting Product Locked Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={PRODUCT_LOCKED_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}