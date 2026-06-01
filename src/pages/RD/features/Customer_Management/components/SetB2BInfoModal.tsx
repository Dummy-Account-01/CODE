// src/pages/RD_Pages/Customer_Management/components/SetB2BInfoModal.tsx

import React, { useState } from "react";
import {
  Dialog, Box, Typography, IconButton, Grid, Select, MenuItem, TextField, type SelectChangeEvent,
  Radio, RadioGroup, FormControlLabel, Checkbox, ListItemText, Chip, OutlinedInput, Button
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DateRangePickerInput from "@/utils/DateRangePickerInput";
import ModalFormField from "./ModalFormField";


interface SetB2BInfoModalProps {
  open: boolean;
  onClose: () => void;
  data?: unknown; // Replace 'unknown' with your CustomerData type later when needed
}

export default function SetB2BInfoModal({ open, onClose }: SetB2BInfoModalProps) {

  // THESE ARE DUMMY DATA, WHICH HAS TO BE REMOVED LATER
  const DUMMY_DATA_ATTRIBUTE_OPTIONS = [
    "End User", "Education", "Government", "Banking", "Retail", "Healthcare",
    "Manufacturing", "Energy", "Transportation", "Real Estate", "Hospitality"
  ];
  const DUMMY_DATA_DISPLAY_USER_GROUP_OPTIONS = [
    "EZVIZ", "Hikvision", "Prama", "Robot", "Thermal", "Storage"
  ];
  
  const [form, setForm] = useState<{
    userGrade: string;
    hierarchyAuthority: string;
    purchaseEmail: string;
    domesticTradeEmail: string;
    attribute: string[]; 
    reportNotificationBusiness: string;
    defaultSellOutRate: string;
    tempControlRateValid: string;
    userArea: string;
    financeEmail: string;
    domesticTradeBusiness: string;
    displayUserGroup: string[]; 
    dataUpdateFrom: string;
    tempSellOutRate: string;
    specialSupportPeriod: string;
  }>({
    userGrade: "",
    hierarchyAuthority: "",
    purchaseEmail: "",
    domesticTradeEmail: "",
    attribute: [], 
    reportNotificationBusiness: "",
    defaultSellOutRate: "",
    tempControlRateValid: "", 
    userArea: "T1", 
    financeEmail: "",
    domesticTradeBusiness: "",
    displayUserGroup: [], 
    dataUpdateFrom: "prama", 
    tempSellOutRate: "",
    specialSupportPeriod: "",
  });

  const handleChange = (event: SelectChangeEvent<string | string[]> | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      // If the value is auto-converted to string (some MUI versions), split it, otherwise use as is
      [name]: typeof value === 'string' && (name === 'attribute' || name === 'displayUserGroup') 
        ? value.split(',') 
        : value,
    }));
  };

  const handleDateRangeChange = (key: string, newValue: string) => {
    setForm((prev) => ({ ...prev, [key]: newValue }));
  };

  // Helper to remove a chip when 'x' is clicked
  const handleDeleteGroup = (groupToDelete: string) => {
    setForm((prev) => ({
      ...prev,
      displayUserGroup: prev.displayUserGroup.filter((group) => group !== groupToDelete),
    }));
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { maxWidth: '1100px' } }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
          Edit B2B Info
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ p: 4 }}>
        <Grid container spacing={4}>
          
          {/* --- LEFT COLUMN --- */}
          <Grid size={{xs:12, md:6}} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            
            {/* Standard Fields refactored with ModalFormField */}
            <ModalFormField 
              labelWidth="200px" 
              isSelect 
              label="User Grade" 
              name="userGrade" 
              value={form.userGrade} 
              onChange={handleChange}
              options={[{ value: 'L1', label: 'L1' }]} 
            />

            <ModalFormField 
              labelWidth="200px" 
              required 
              isSelect 
              label="Hierarchy Authority" 
              name="hierarchyAuthority" 
              value={form.hierarchyAuthority} 
              onChange={handleChange}
              options={[{ value: 'Admin', label: 'Admin' }]} 
            />

            <ModalFormField 
              labelWidth="200px" 
              label="Purchase Email" 
              name="purchaseEmail" 
              value={form.purchaseEmail} 
              onChange={handleChange} 
            />

            <ModalFormField 
              labelWidth="200px" 
              label="Domestic Trade Business Email" 
              name="domesticTradeEmail" 
              value={form.domesticTradeEmail} 
              onChange={handleChange} 
            />

            {/* ----------------- ATTRIBUTE (Multi-Select with Count - Kept Custom) ----------------- */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333' }}>
                <span style={{ color: 'red', marginRight: '4px' }}>*</span>Attribute:
              </Typography>
              <Select
                multiple
                fullWidth
                size="small"
                displayEmpty
                name="attribute"
                value={form.attribute}
                onChange={handleChange}
                input={<OutlinedInput size="small" />}
                sx={{ '.MuiSelect-select': { py: 1 } }}
                // Custom Render: Show "X attributes selected" if not empty, otherwise "Please select"
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em style={{ color: '#999', fontStyle: 'normal' }}>Please select</em>;
                  }
                  return `${selected.length} attributes selected`;
                }}
              >
                <MenuItem disabled value="">
                  <em>Please select</em>
                </MenuItem>
                {DUMMY_DATA_ATTRIBUTE_OPTIONS.map((name) => (
                  <MenuItem key={name} value={name}>
                    <Checkbox checked={form.attribute.indexOf(name) > -1} size="small" />
                    <ListItemText primary={name} />
                  </MenuItem>
                ))}
              </Select>
            </Box>

            <ModalFormField 
              labelWidth="200px" 
              label="Report Upload Notification Business" 
              name="reportNotificationBusiness" 
              value={form.reportNotificationBusiness} 
              onChange={handleChange} 
            />

            <ModalFormField 
              labelWidth="200px" 
              label="Default Sell-out Control Rate" 
              name="defaultSellOutRate" 
              value={form.defaultSellOutRate} 
              onChange={handleChange} 
            />

            {/* Date Range Picker (Kept Custom) */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333', lineHeight: 1.2 }}>
                Temp Control Rate Valid:
              </Typography>
              <DateRangePickerInput value={form.tempControlRateValid} onChange={(val) => handleDateRangeChange("tempControlRateValid", val)} />
            </Box>

          </Grid>

          {/* --- RIGHT COLUMN --- */}
          <Grid size={{xs:12, md:6}} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            
            <ModalFormField 
              labelWidth="200px" 
              required 
              isSelect 
              label="User Area" 
              name="userArea" 
              value={form.userArea} 
              onChange={handleChange}
              options={[{ value: 'T1', label: 'T1' }, { value: 'T2', label: 'T2' }]} 
            />

            <ModalFormField 
              labelWidth="200px" 
              label="Finance Email" 
              name="financeEmail" 
              value={form.financeEmail} 
              onChange={handleChange} 
            />

            <ModalFormField 
              labelWidth="200px" 
              label="Domestic Trade Business" 
              name="domesticTradeBusiness" 
              value={form.domesticTradeBusiness} 
              onChange={handleChange} 
            />

            {/* ----------------- DISPLAY USER GROUP (Multi-Select with Chips - Kept Custom) ----------------- */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333' }}>
                <span style={{ color: 'red', marginRight: '4px' }}>*</span>Display User Group:
              </Typography>
              <Select
                multiple
                fullWidth
                size="small" 
                displayEmpty
                name="displayUserGroup"
                value={form.displayUserGroup}
                onChange={handleChange}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em style={{ color: '#999', fontStyle: 'normal' }}>Please select</em>;
                  }
                  return (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip 
                          key={value} 
                          label={value} 
                          size="small" 
                          onDelete={() => handleDeleteGroup(value)}
                          onMouseDown={(event) => event.stopPropagation()} 
                        />
                      ))}
                    </Box>
                  );
                }}
              >
                <MenuItem disabled value="">
                  <em>Please select</em>
                </MenuItem>
                {DUMMY_DATA_DISPLAY_USER_GROUP_OPTIONS.map((name) => (
                  <MenuItem key={name} value={name}>
                    <Checkbox checked={form.displayUserGroup.indexOf(name) > -1} size="small" />
                    <ListItemText primary={name} />
                  </MenuItem>
                ))}
              </Select>
            </Box>
            
            {/* Spacer */}
            <Box sx={{ height: '36px' }} /> 

            {/* Data update from (Radio Group - Kept Custom) */}
             <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333' }}>
                 Data update from:
              </Typography>
              <RadioGroup row name="dataUpdateFrom" value={form.dataUpdateFrom} onChange={handleChange}>
                <FormControlLabel value="hik" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontSize: '0.9rem' }}>Hik system</Typography>} />
                <FormControlLabel value="prama" control={<Radio size="small" />} label={<Typography variant="body2" sx={{ fontSize: '0.9rem' }}>Prama system</Typography>} />
              </RadioGroup>
            </Box>

            {/* Temp Sell-out Control Rate (With Icon - Kept Custom) */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333' }}>
                 Temp Sell-out Control Rate:
              </Typography>
              <Box sx={{ position: 'relative', width: '100%' }}>
                 <TextField fullWidth size="small" name="tempSellOutRate" value={form.tempSellOutRate} onChange={handleChange} />
                 <Typography sx={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#666' }}>%</Typography>
                 <InfoOutlinedIcon titleAccess="Sell-out amount = sell-out amount (MOP Price) * sell-out control rate. If there is no control rate set on RD, then system use default control rate." sx={{ position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', color: '#999', fontSize: 18, cursor: 'help' }} />
              </Box>
            </Box>

            {/* Special Support Period (Date Range - Kept Custom) */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: '200px', textAlign: 'right', mr: 2, color: '#333' }}>
                 Special Support Period:
              </Typography>
              <DateRangePickerInput value={form.specialSupportPeriod} onChange={(val) => handleDateRangeChange("specialSupportPeriod", val)} />
            </Box>

          </Grid>
        </Grid>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button onClick={onClose} variant="outlined" sx={{ color: 'text.primary', borderColor: '#d9d9d9', textTransform: 'none' }}>
          Cancel
        </Button>
        <Button variant="contained" sx={{ textTransform: 'none' }} onClick={() => { console.log("Form:", form); }}>
          OK
        </Button>
      </Box>
    </Dialog>
  );
}