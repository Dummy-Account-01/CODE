// src/pages/RD/features/System_Administration/components/UserCenterConfig.tsx

import { useState } from "react";
import { Box, Typography, TextField } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";
import YesNoSwitch from "@/components/YesNoSwitch";

// ------------------------------------------ Interfaces ------------------------------------------
// Define a type for our complex custom object
interface ClearanceTerms {
  enabled: boolean;
  title: string;
  content: string;
}

// ------------------------------------------ Main Component ------------------------------------------
export default function UserCenterConfig() {
  
  // 1. Initialize state
  const [formData, setFormData] = useState<Record<string, unknown>>({
    showAccountInfo: false,
    showShippingAddress: false,
    showActiveUserAgree: false,
    showIsInternation: false,
    canSyncSsoEmailAndPhone: false,
    hikProjectNumber: false,
    checkDea: false,
    sendEmailToUsEmail: "",
    loginRecordFilterUser: "",
    productLineKpiDescription: "",
    // 🟢 Initialize the complex object
    clearanceTerms: {
      enabled: false,
      title: "",
      content: "",
    } as ClearanceTerms,
  });

  // 2. Define the schema inside the component (so we have access to the YesNoSwitch component if needed)
  const USER_CENTER_CONFIG_FIELDS: ConfigField[] = [
    { name: "showAccountInfo", label: "showAccountInfo", type: "yesnoswitch" },
    { name: "showShippingAddress", label: "showShippingAddress", type: "yesnoswitch" },
    { name: "showActiveUserAgree", label: "ShowActiveUserAgree", type: "yesnoswitch" },
    { name: "showIsInternation", label: "ShowIsInternation", type: "yesnoswitch" },
    { name: "canSyncSsoEmailAndPhone", label: "CanSyncSsoEmailAndPhone", type: "yesnoswitch" },
    { name: "hikProjectNumber", label: "Hik Project Number", type: "yesnoswitch" },
    { name: "checkDea", label: "Check DEA", type: "yesnoswitch" },
    { name: "sendEmailToUsEmail", label: "SendEmailToUsEmail(The other one is comma separated.)", type: "text", placeholder: "Please input" },
    { name: "loginRecordFilterUser", label: "LoginRecordFilterUser(The other one is comma separated.)", type: "text", placeholder: "Please input" },
    { name: "productLineKpiDescription", label: "product line kpi description", type: "text", placeholder: "Please input" },
    
    // The Custom Field mapping to your screenshot
    { 
      name: "clearanceTerms", 
      label: "Clearance terms and conditions", 
      type: "custom",
      renderCustom: (value, onChange) => {
        // Cast the value back to our interface so TypeScript is happy
        const terms = value as ClearanceTerms;
        
        return (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

            {/* Top: Yes/No Switch */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width: "100%", maxWidth: 450 }}>
              <Typography sx={{ color: "#333", fontSize: "0.9rem", minWidth: 60, textAlign: "right" }}>
                Enable :
              </Typography>
              <YesNoSwitch 
                checked={terms.enabled} 
                onChange={(_, checked) => onChange({ ...terms, enabled: checked })} 
                />
            </Box>

            {/* Middle: Title Input */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width: "100%", maxWidth: 450 }}>
              <Typography sx={{ color: "#333", fontSize: "0.9rem", minWidth: 60, textAlign: "right" }}>
                Title :
              </Typography>
              <TextField 
                fullWidth 
                size="small" 
                value={terms.title} 
                onChange={(e) => onChange({ ...terms, title: e.target.value })} 
              />
            </Box>

            {/* Bottom: Content Textarea */}
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, width: "100%", maxWidth: 450 }}>
              <Typography sx={{ color: "#333", fontSize: "0.9rem", minWidth: 60, textAlign: "right", pt: 1 }}>
                Content :
              </Typography>
              <TextField 
                fullWidth 
                multiline 
                rows={3} 
                size="small" 
                value={terms.content} 
                onChange={(e) => onChange({ ...terms, content: e.target.value })} 
              />
            </Box>

          </Box>
        );
      }
    },
  ];

  // 3. Generic change handler to update state
  const handleChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 4. Submit handler
  const handleSubmit = () => {
    console.log("Submitting User Center Config:", formData);
    // TODO: Add your RTK Query mutation or API call here
  };

  return (
    <Box sx={{ p: 3 }}>
      <ConfigFormTable 
        fields={USER_CENTER_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </Box>
  );
}