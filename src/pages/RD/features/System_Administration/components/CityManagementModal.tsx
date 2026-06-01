// src/pages/RD/features/System_Administration/components/CityManagementModal.tsx

import { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Typography, TextField,
  MenuItem, Select, FormControl, IconButton, Button, Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import YesNoSwitch from "@/components/YesNoSwitch";
import { notify } from "@/utils/notify";

export interface CityManagementForm {
  cityId?: number;   // optional, only present when editing
  City: string;
  State: string;
  Active: boolean;
}

interface CityManagementModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (formData: CityManagementForm) => void;
  initialData?: CityManagementForm | null;
  stateOptions: string[];
}

const initialFormState: CityManagementForm = {
  City: "",
  State: "",
  Active: true,
};

export default function CityManagementModal({
  open,
  onClose,
  onConfirm,
  initialData,
  stateOptions,
}: CityManagementModalProps) {
  const [form, setForm] = useState<CityManagementForm>(
    initialData || initialFormState
  );

  const handleChange = (field: keyof CityManagementForm, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.City || !form.State) {
      notify.warning("Please fill in all mandatory fields *");
      return;
    }
    onConfirm(form);
    handleClose();
  };

  const handleClose = () => {
    setForm(initialFormState);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #eee",
        }}
      >
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
          {initialData ? "Edit City" : "Add City"}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 4 }}>
        <Box sx={{ maxWidth: 500, mx: "auto", pt: 4 }}>
          {/* City */}
          <Box sx={{ display: "flex", mb: 2.5, alignItems: "flex-start" }}>
            <Box sx={{ width: 140, textAlign: "right", pr: 2, pt: 1, flexShrink: 0 }}>
              <span style={{ color: "red", marginRight: "4px" }}>*</span>
              <Typography variant="body2" sx={{ color: "#333", display: "inline" }}>
                City:
              </Typography>
            </Box>
            <Box sx={{ flex: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Please enter city"
                value={form.City}
                onChange={(e) => handleChange("City", e.target.value)}
              />
            </Box>
          </Box>

          {/* State */}
          <Box sx={{ display: "flex", mb: 2.5, alignItems: "flex-start" }}>
            <Box sx={{ width: 140, textAlign: "right", pr: 2, pt: 1, flexShrink: 0 }}>
              <span style={{ color: "red", marginRight: "4px" }}>*</span>
              <Typography variant="body2" sx={{ color: "#333", display: "inline" }}>
                State:
              </Typography>
            </Box>
            <Box sx={{ flex: 1 }}>
              <FormControl fullWidth size="small">
                <Select
                  value={form.State}
                  onChange={(e) => handleChange("State", e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="" disabled>
                    <Typography variant="body2" sx={{ color: "#aaa" }}>
                      Please select
                    </Typography>
                  </MenuItem>
                  {stateOptions.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                      {opt}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Active */}
          <Box sx={{ display: "flex", mb: 2.5, alignItems: "flex-start" }}>
            <Box sx={{ width: 140, textAlign: "right", pr: 2, pt: 1, flexShrink: 0 }}>
              <span style={{ color: "red", marginRight: "4px" }}>*</span>
              <Typography variant="body2" sx={{ color: "#333", display: "inline" }}>
                Active:
              </Typography>
            </Box>
            <Box sx={{ flex: 1 }}>
              <YesNoSwitch
                checked={form.Active}
                onChange={(e) => handleChange("Active", e.target.checked)}
                size="medium"
              />
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{ color: "#666", borderColor: "#ccc", textTransform: "none", px: 3 }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            px: 3,
            textTransform: "none",
            boxShadow: "none",
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}