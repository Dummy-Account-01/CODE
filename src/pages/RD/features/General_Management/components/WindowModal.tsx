// src/pages/RD/features/General_Management/components/WindowModal.tsx

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Typography,
  Box,
  MenuItem,
  Select,
  FormControl,
  Grid,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DateRangePickerInput from "@/utils/DateRangePickerInput";

interface WindowModalProps {
  open: boolean;
  onClose: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSave: (data: any) => void;
}

const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}:
  </Typography>
);

const WINDOW_TYPE_OPTIONS = ["Banner", "Popup", "Sidebar Widget"];

export default function WindowModal({ open, onClose, onSave }: WindowModalProps) {
  const [form, setForm] = useState({
    itemName: "",
    priceGroups: "",
    windowType: "",
    slideshowContentLink: "",
    sequenceNumber: "",
    showTime: "",
    displayUserGroup: "",
    image: "",
  });

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        itemName: "", priceGroups: "", windowType: "", slideshowContentLink: "",
        sequenceNumber: "", showTime: "", displayUserGroup: "", image: ""
      });
    }
  }, [open]);

  const handleInputChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirm = () => {
    onSave(form);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 1 } }}>
      <DialogTitle sx={{ m: 0, p: 2, fontSize: "1rem", fontWeight: 600, borderBottom: "1px solid #f0f0f0" }}>
        Add
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 8, top: 8, color: "#999" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3, pt: 2, mt: 2 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Item Name" />
            <TextField fullWidth size="small" placeholder="Please input" value={form.itemName} onChange={(e) => handleInputChange("itemName", e.target.value)} />
          </Grid>
          
          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Price Groups" />
            <FormControl fullWidth size="small">
              <Select value={form.priceGroups} onChange={(e) => handleInputChange("priceGroups", e.target.value)}>
                <MenuItem value="ALL">ALL</MenuItem>
                <MenuItem value="Group A">Group A</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Window Type" />
            <FormControl fullWidth size="small">
              <Select displayEmpty value={form.windowType} onChange={(e) => handleInputChange("windowType", e.target.value)}>
                <MenuItem value="" disabled>Please select</MenuItem>
                {WINDOW_TYPE_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Slideshow Content Link" />
            <TextField fullWidth size="small" placeholder="Please input" value={form.slideshowContentLink} onChange={(e) => handleInputChange("slideshowContentLink", e.target.value)} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Sequence Number" />
            <TextField fullWidth size="small" value={form.sequenceNumber} onChange={(e) => handleInputChange("sequenceNumber", e.target.value)} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Show Time" />
            <DateRangePickerInput value={form.showTime} onChange={(val) => handleInputChange("showTime", val)} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Display User Group" />
            <TextField fullWidth size="small" placeholder="Please select" value={form.displayUserGroup} onChange={(e) => handleInputChange("displayUserGroup", e.target.value)} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <RequiredLabel text="Image (best scale 800*550)" />
            <Box
              component="label"
              sx={{
                width: 100, height: 100, border: "1px dashed #d9d9d9", borderRadius: 1, 
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
                cursor: "pointer", bgcolor: "#fafafa", "&:hover": { borderColor: "#2F75EC" },
                position: "relative", overflow: "hidden"
              }}
            >
              {!form.image ? (
                <>
                  <Typography sx={{ fontSize: 24, color: "#999", lineHeight: 1 }}>+</Typography>
                  <Typography sx={{ fontSize: 12, color: "#999" }}>Upload</Typography>
                </>
              ) : (
                <Box component="img" src={form.image} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
              )}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleInputChange("image", URL.createObjectURL(e.target.files[0]));
                  }
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      
      <DialogActions sx={{ p: 2, borderTop: "1px solid #f0f0f0" }}>
        <Button onClick={onClose} variant="outlined" sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3 }}>
          Cancel
        </Button>
        <Button onClick={handleConfirm} variant="contained" sx={{ textTransform: "none", px: 4, boxShadow: "none" }}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}