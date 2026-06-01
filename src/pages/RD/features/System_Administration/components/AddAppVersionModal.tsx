// src/pages/RD/features/System_Administration/components/AddAppVersionModal.tsx

import { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, Typography, TextField,
  MenuItem, Select, FormControl, IconButton, Button, FormLabel
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import YesNoSwitch from "@/components/YesNoSwitch";
import { notify } from "@/utils/notify";


// --- MOCK OPTIONS (Bring from main page or future API) ---
const APP_TYPE_OPTIONS = ["ePartner", "SRD"];
const CLIENT_TYPE_OPTIONS = ["Android", "iOS"];
// const BOOLEAN_OPTIONS = ["Yes", "No"];
// const STATUS_OPTIONS = ["Active", "Inactive"];

// --- Type definition for the form state ---
export interface AddAppVersionForm {
  id?: number;
  appType: string;
  clientType: string;
  version: string;
  versionNumber: string | number;
  forceUpdate: string;
  downloadUrl: string;
  content: string;
  activeStatus: string;
}

const initialFormState: AddAppVersionForm = {
  appType: "",
  clientType: "",
  version: "",
  versionNumber: "",
  forceUpdate: "No",
  downloadUrl: "",
  content: "",
  activeStatus: "Active",
};

interface AddAppVersionModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (formData: AddAppVersionForm) => void;
  initialData?: AddAppVersionForm | null; // Prepared for future Edit use
}

// ---------------- Helper Component: Mandatory Label ----------------
const RequiredLabel = ({ text }: { text: string }) => (
  <FormLabel component="legend" sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "3px" }}>*</span> {text}
  </FormLabel>
);

// Validation function for version field
const validateVersion = (version: string): { isValid: boolean; errorMsg: string } => {
  if (!version) {
    return { isValid: false, errorMsg: "Version is required" };
  }
  // Only numbers and dots, no leading/trailing dot, no consecutive dots
  const regex = /^\d+(\.\d+)*$/;
  if (!regex.test(version)) {
    return { isValid: false, errorMsg: "Version must contain only numbers and dots (e.g., 1.0.0)" };
  }
  if (version.length < 5) {
    return { isValid: false, errorMsg: "Version must be at least 5 characters long" };
  }
  return { isValid: true, errorMsg: "" };
};

export default function AddAppVersionModal({ open, onClose, onConfirm, initialData }: AddAppVersionModalProps) {
  const [form, setForm] = useState<AddAppVersionForm>(initialFormState);
  const [versionError, setVersionError] = useState<string>("");

  // --- Render-Phase State Update (Safe from ESLint warnings) ---
  const [prevOpen, setPrevOpen] = useState(open);
  const [prevInitialData, setPrevInitialData] = useState(initialData);

  if (open !== prevOpen || initialData !== prevInitialData) {
    setPrevOpen(open);
    setPrevInitialData(initialData);
    if (open) {
      setForm(initialData || initialFormState);
      setVersionError("");
    }
  }

  // --- Handlers ---
  const handleInputChange = (name: keyof AddAppVersionForm, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));

    // Validate version on change
    if (name === "version") {
      const { errorMsg } = validateVersion(value);
      setVersionError(errorMsg);
    }
  };

  const handleSubmit = () => {

    // Validate mandatory fields (marked with * in image)
    if (!form.appType || !form.clientType || !form.version || !form.versionNumber || 
        !form.forceUpdate || !form.downloadUrl || !form.content || !form.activeStatus) {
      notify.warning("Please fill in all mandatory fields *");
      return;
    }

    // Validate version format
    const { isValid, errorMsg } = validateVersion(form.version);
    if (!isValid) {
      notify.warning(errorMsg);
      return;
    }

    onConfirm(form);
    handleClose();
  };

  const handleClose = () => {
    setForm(initialFormState);
    setVersionError("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
      
      {/* Title */}
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
          Add
        </Typography>
        <IconButton aria-label="close" onClick={handleClose} sx={{ color: (theme) => theme.palette.grey[500] }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* Form Content */}
      <DialogContent sx={{ p: 4 }}>
        <Grid container spacing={4} sx={{ maxWidth: 800, mx: "auto", pt: 4 }}>
          
          {/* App Type (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="App Type" />
            <FormControl fullWidth size="small">
              <Select displayEmpty value={form.appType} onChange={(e) => handleInputChange("appType", e.target.value)}>
                <MenuItem value="" disabled><Typography variant="body2" sx={{ color: "#aaa" }}>Please select</Typography></MenuItem>
                {APP_TYPE_OPTIONS.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Client Type (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="Client Type" />
            <FormControl fullWidth size="small">
              <Select displayEmpty value={form.clientType} onChange={(e) => handleInputChange("clientType", e.target.value)}>
                <MenuItem value="" disabled><Typography variant="body2" sx={{ color: "#aaa" }}>Please select</Typography></MenuItem>
                {CLIENT_TYPE_OPTIONS.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Version (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="Version" />
            <TextField fullWidth size="small" placeholder="Please enter version" value={form.version} onChange={(e) => handleInputChange("version", e.target.value)} error={!!versionError} helperText={versionError}/>
          </Grid>

          {/* Version Number (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="Version Number" />
            <TextField fullWidth size="small" type="number" placeholder="Please enter version number" value={form.versionNumber} onChange={(e) => handleInputChange("versionNumber", e.target.value)} />
          </Grid>

          {/* Force Update (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="Force Update" />
            <YesNoSwitch 
              checked={form.forceUpdate === "Yes"} // <-- Change 'value' to 'checked'
              onChange={(_, checked) => handleInputChange("forceUpdate", checked ? "Yes" : "No")} // <-- Add 'e' as the first argument
            />
          </Grid>

          {/* Active Status (*) */}
          <Grid size={{xs:12, sm:6}}>
            <RequiredLabel text="Active Status" />
            <YesNoSwitch 
              checked={form.activeStatus === "Active"} // <-- Change 'value' to 'checked'
              onChange={(_, checked) => handleInputChange("activeStatus", checked ? "Active" : "Inactive")} // <-- Add 'e' as the first argument
            />
          </Grid>

          {/* Force Update Desc (*) (Full Width) */}
          <Grid size={{xs:12}}>
            <RequiredLabel text="Download URL" />
            <TextField fullWidth size="small" multiline rows={3} placeholder="Please enter the URL" value={form.downloadUrl} onChange={(e) => handleInputChange("downloadUrl", e.target.value)} />
          </Grid>

          {/* Update Desc (*) (Full Width) */}
          <Grid size={{xs:12}}>
            <RequiredLabel text="Content" />
            <TextField fullWidth size="small" multiline rows={3} placeholder="Please enter the content" value={form.content} onChange={(e) => handleInputChange("content", e.target.value)} />
          </Grid>

        </Grid>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button variant="outlined" onClick={handleClose} sx={{ color: "#666", borderColor: "#ccc", textTransform: "none", px: 3 }}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSubmit} sx={{ px: 3, textTransform: "none", boxShadow: "none" }}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}