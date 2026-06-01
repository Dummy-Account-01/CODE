// src/pages/RD/features/System_Administration/components/GlobalConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";

// 1. Define the schema for the Global Config tab based on the reference image
const GLOBAL_CONFIG_FIELDS: ConfigField[] = [
  { 
    name: "cancelUserApproveEmail", 
    label: "Cancel User Approve Email", 
    type: "text", 
    placeholder: "Please input" 
  }
];

export default function GlobalConfig() {
  // 2. Initialize state
  const [formData, setFormData] = useState<Record<string, unknown>>({
    cancelUserApproveEmail: "", // Defaulting to empty string as shown in the image
  });

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting Global Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 5. Render the robust local table component */}
      <ConfigFormTable 
        fields={GLOBAL_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}