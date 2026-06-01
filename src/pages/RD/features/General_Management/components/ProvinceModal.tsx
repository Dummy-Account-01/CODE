// src/pages/RD/features/General_Management/components/ProvinceModal.tsx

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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface ProvinceModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: { provinceCode: string; provinceName: string; notifiedAdmin: string }) => void;
}

const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500, mt: 2 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}:
  </Typography>
);

export default function ProvinceModal({ open, onClose, onSave }: ProvinceModalProps) {
  const [form, setForm] = useState({
    provinceCode: "",
    provinceName: "",
    notifiedAdmin: "",
  });

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({ provinceCode: "", provinceName: "", notifiedAdmin: "" });
    }
  }, [open]);

  const handleInputChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirm = () => {
    onSave(form);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{ sx: { borderRadius: 1 } }}
    >
      <DialogTitle sx={{ m: 0, p: 2, fontSize: "1rem", fontWeight: 600, borderBottom: "1px solid #f0f0f0" }}>
        Add
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8, color: "#999" }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3, pt: 1 }}>
        <Box>
          <RequiredLabel text="Province Code" />
          <TextField
            fullWidth
            size="small"
            placeholder="Please input"
            value={form.provinceCode}
            onChange={(e) => handleInputChange("provinceCode", e.target.value)}
          />

          <RequiredLabel text="Province Name" />
          <TextField
            fullWidth
            size="small"
            placeholder="Please input"
            value={form.provinceName}
            onChange={(e) => handleInputChange("provinceName", e.target.value)}
          />

          <RequiredLabel text="Notified Admin" />
          <TextField
            fullWidth
            size="small"
            multiline
            rows={4}
            placeholder="input Notified Admin"
            value={form.notifiedAdmin}
            onChange={(e) => handleInputChange("notifiedAdmin", e.target.value)}
          />
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 2, borderTop: "1px solid #f0f0f0" }}>
        <Button 
          onClick={onClose} 
          variant="outlined" 
          sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3 }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleConfirm} 
          variant="contained" 
          sx={{ textTransform: "none", px: 4, boxShadow: "none" }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}