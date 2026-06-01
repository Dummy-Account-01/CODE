// src/pages/RD/features/Product_Management/components/AddProductModal.tsx

import { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, TextField, Button, Box, IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddProductModal({ open, onClose }: AddProductModalProps) {
  const [productCode, setProductCode] = useState("");
  const [touched, setTouched] = useState(false);

  // Simple validation for the required field
  const hasError = touched && productCode.trim() === "";

  const handleClose = () => {
    setProductCode("");
    setTouched(false);
    onClose();
  };

  const handleSubmit = () => {
    setTouched(true);
    if (productCode.trim() !== "") {
      console.log("Submitting Product Code:", productCode);
      handleClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      {/* Header */}
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography component="span" variant="subtitle1" fontWeight={600}>Add</Typography>
        <IconButton onClick={handleClose} sx={{ color: "grey.500" }}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 4, mt: 5, pb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', position: 'relative', justifyContent: 'center', px: 2 }}>
          {/* Label Area */}
          <Box sx={{ width: 110, textAlign: 'right', mr: 2, pt: 0.75, display: 'flex', justifyContent: 'flex-end' }}>
            <span style={{ color: "red", marginRight: 4 }}>*</span>
            <Typography variant="body2" sx={{ color: "#333", fontWeight: 500 }}>
              Product Code:
            </Typography>
          </Box>
          {/* Input Area */}
          <Box sx={{ flex: 1, position: 'relative' }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={productCode}
              onChange={(e) => setProductCode(e.target.value)}
              onBlur={() => setTouched(true)}
              error={hasError}
            />
            {hasError && (
              <Typography variant="caption" color="error" sx={{ position: 'absolute', bottom: -20, left: 0 }}>
                This field is required
              </Typography>
            )}
          </Box>
        </Box>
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