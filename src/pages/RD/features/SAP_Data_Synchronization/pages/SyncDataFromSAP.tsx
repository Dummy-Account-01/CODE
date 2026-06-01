// src/pages/RD/features/SAP_Data_Synchronization/pages/SyncDataFromSAP.tsx

import { useState } from "react";
import { Box, Paper, Button, TextField, Typography, Select, MenuItem } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";
import BigDateRangeInput from "@/utils/BigDateRangeInput";

// Types for the helper component
interface InlineInputProps {
    label?: string;
    name: string;
    value: unknown;
    placeholder?: string;
}


export default function SyncDataFromSAP() {
  // State for all the inline text inputs required in the table rows
  const [formValues, setFormValues] = useState<Record<string, unknown>>({
    priceUserId: "",
    priceMaterialId: "",
    userUpdateId: "",
    userCreditId: "",
    invoiceSchemeId: "",
    invoiceSchemeValue: "",
    matTodStart: "",
    matTodEnd: "",
    delistStart: "",
    delistEnd: "",
    whitelistType: "",
    whitelistStart: "",
    whitelistEnd: "",
    homeUserId: "",
    homePromotions: "",
  });

  const handleFormChange = (name: string, value: unknown) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  // Generic handler for all the individual action buttons
  const handleAction = (actionName: string, payload?: unknown) => {
    console.log(`Triggered Action: ${actionName}`, payload || "");
    // Future: Dispatch RTK Query mutations here based on actionName
  };

  // Helper component for standard action buttons
  const ActionButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <Button 
      variant="contained" 
      disableElevation 
      onClick={onClick}
      sx={{ textTransform: "none", fontSize: "0.75rem" }}
    >
      {label}
    </Button>
  );

  // Helper to render inline label + input
  const InlineInput = ({ label, name, value, placeholder = "Please input" }: InlineInputProps) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {label && <Typography variant="body2" color="text.secondary">{label}</Typography>}
      <TextField 
        size="small" 
        placeholder={placeholder} 
        value={value} 
        onChange={(e) => handleFormChange(name, e.target.value)} 
        sx={{ width: 180, bgcolor: "#fff" }} 
      />
    </Box>
  );

  // Define the table layout perfectly matching the reference image
  const SYNC_FIELDS: ConfigField[] = [
    {
      name: "productUpdate",
      label: "Product Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2 }}>
          <ActionButton label="Update for Hik" onClick={() => handleAction("Product Update Hik")} />
          <ActionButton label="Update for Prama" onClick={() => handleAction("Product Update Prama")} />
          <ActionButton label="SRD ES Update" onClick={() => handleAction("SRD ES Update")} />
        </Box>
      ),
    },
    {
      name: "rdProductUpdate",
      label: "RD Product Update",
      type: "custom",
      renderCustom: () => <ActionButton label="Update" onClick={() => handleAction("RD Product Update")} />,
    },
    {
      name: "stockUpdate",
      label: "Stock Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2 }}>
          <ActionButton label="Update for Hik" onClick={() => handleAction("Stock Update Hik")} />
          <ActionButton label="Update for Prama" onClick={() => handleAction("Stock Update Prama")} />
        </Box>
      ),
    },
    {
      name: "countryMatlocation",
      label: "Country Matlocation Update",
      type: "custom",
      renderCustom: () => <ActionButton label="Update" onClick={() => handleAction("Country Matlocation Update")} />,
    },
    {
      name: "priceUpdate",
      label: "Price Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
          <InlineInput label="User ID:" name="priceUserId" value={formValues.priceUserId} />
          <InlineInput label="Material ID:" name="priceMaterialId" value={formValues.priceMaterialId} />
          <ActionButton label="Update for Hik" onClick={() => handleAction("Price Update Hik", { user: formValues.priceUserId, mat: formValues.priceMaterialId })} />
          <ActionButton label="Update for Prama" onClick={() => handleAction("Price Update Prama", { user: formValues.priceUserId, mat: formValues.priceMaterialId })} />
        </Box>
      ),
    },
    {
      name: "clearancePrice",
      label: "Clearance Price Update",
      type: "custom",
      renderCustom: () => <ActionButton label="Update" onClick={() => handleAction("Clearance Price Update")} />,
    },
    {
      name: "currencyRate",
      label: "Currency Rate Update",
      type: "custom",
      renderCustom: () => <ActionButton label="Update" onClick={() => handleAction("Currency Rate Update")} />,
    },
    {
      name: "userUpdate",
      label: "User Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <InlineInput label="User ID:" name="userUpdateId" value={formValues.userUpdateId} />
          <ActionButton label="Update for Hik" onClick={() => handleAction("User Update Hik", { user: formValues.userUpdateId })} />
          <ActionButton label="Update for Prama" onClick={() => handleAction("User Update Prama", { user: formValues.userUpdateId })} />
        </Box>
      ),
    },
    {
      name: "userCreditUpdate",
      label: "User Credit Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <InlineInput label="User ID:" name="userCreditId" value={formValues.userCreditId} />
          <ActionButton label="Update for Hik" onClick={() => handleAction("User Credit Hik", { user: formValues.userCreditId })} />
          <ActionButton label="Update for Prama" onClick={() => handleAction("User Credit Prama", { user: formValues.userCreditId })} />
        </Box>
      ),
    },
    {
      name: "invoiceUpdate",
      label: "Invoice Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box sx={{ display: "flex", gap: 2 }}>
            <ActionButton label="SAP Invoice Update" onClick={() => handleAction("SAP Invoice Update")} />
            <ActionButton label="S4H Invoice Update" onClick={() => handleAction("S4H Invoice Update")} />
            <ActionButton label="Calculate TOD Result" onClick={() => handleAction("Calculate TOD Result")} />
            <ActionButton label="Calculate Highest Result" onClick={() => handleAction("Calculate Highest Result")} />
          </Box>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Select 
              size="small" 
              displayEmpty 
              value={formValues.invoiceSchemeId} 
              onChange={(e) => handleFormChange("invoiceSchemeId", e.target.value)}
              sx={{ width: 150, bgcolor: "#fff" }}
            >
              <MenuItem value="" disabled>Scheme ID</MenuItem>
              <MenuItem value="scheme_1">Scheme 1</MenuItem>
            </Select>
            <TextField 
              size="small" 
              value={formValues.invoiceSchemeValue} 
              onChange={(e) => handleFormChange("invoiceSchemeValue", e.target.value)} 
              sx={{ width: 120, bgcolor: "#fff" }} 
            />
            <ActionButton label="Calculate Scheme Result" onClick={() => handleAction("Calculate Scheme Result", { scheme: formValues.invoiceSchemeId, val: formValues.invoiceSchemeValue })} />
          </Box>
        </Box>
      ),
    },
    {
      name: "matTodUpdate",
      label: "Material TOD Eligibility Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <BigDateRangeInput 
            startName="matTodStart" 
            endName="matTodEnd" 
            startValue={formValues.matTodStart} 
            endValue={formValues.matTodEnd} 
            onChange={handleFormChange}
          />
          <ActionButton label="Material TOD Elig. Update" onClick={() => handleAction("Material TOD Elig Update", { start: formValues.matTodStart, end: formValues.matTodEnd })} />
        </Box>
      ),
    },
    {
      name: "discountPool",
      label: "Discount Pool Collection",
      type: "custom",
      renderCustom: () => <ActionButton label="Update" onClick={() => handleAction("Discount Pool Collection")} />,
    },
    {
      name: "productDelist",
      label: "Product Delist Blacklist Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <BigDateRangeInput 
            startName="delistStart" 
            endName="delistEnd" 
            startValue={formValues.delistStart} 
            endValue={formValues.delistEnd} 
            onChange={handleFormChange}
          />
          <ActionButton label="Update" onClick={() => handleAction("Product Delist Blacklist", { start: formValues.delistStart, end: formValues.delistEnd })} />
        </Box>
      ),
    },
    {
      name: "productWhitelist",
      label: "Product Whitelist Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Select size="small" displayEmpty value={formValues.whitelistType} onChange={(e) => handleFormChange("whitelistType", e.target.value)} sx={{ width: 120, bgcolor: "#fff" }}>
            <MenuItem value="" disabled></MenuItem>
            <MenuItem value="type_a">Type A</MenuItem>
          </Select>
          <BigDateRangeInput 
            startName="whitelistStart" 
            endName="whitelistEnd" 
            startValue={formValues.whitelistStart} 
            endValue={formValues.whitelistEnd} 
            onChange={handleFormChange}
          />
          <ActionButton label="Update" onClick={() => handleAction("Product Whitelist Update", { type: formValues.whitelistType })} />
        </Box>
      ),
    },
    {
      name: "homepageUpdate",
      label: "Homepage Update",
      type: "custom",
      renderCustom: () => (
        <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
          <InlineInput label="User ID:" name="homeUserId" value={formValues.homeUserId} />
          <InlineInput label="Promotions:" name="homePromotions" value={formValues.homePromotions} placeholder="" />
          <ActionButton label="Update" onClick={() => handleAction("Homepage Update", { user: formValues.homeUserId, promo: formValues.homePromotions })} />
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, px: 3.5, py: 1.5, background: "#fff" }}>
        
        <ConfigFormTable
          title="Update"
          fields={SYNC_FIELDS}
          values={formValues}
          onChange={handleFormChange}
          hideSubmitButton={true} // 🟢 Ensure no master submit button renders
        />

      </Paper>
    </Box>
  );
}