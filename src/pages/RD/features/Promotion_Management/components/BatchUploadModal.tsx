// src/pages/RD/features/Promotion_Management/components/BatchUploadModal.tsx

import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Select,
  MenuItem,
  Button,
  Link,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface BatchUploadModalProps {
  open: boolean;
  onClose: () => void;
}

const PROMO_TYPE_OPTIONS = ["Discount", "Rebate", "Gift", "Coupon"];

export default function BatchUploadModal({ open, onClose }: BatchUploadModalProps) {
  const [promotionType, setPromotionType] = useState<string>("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("File selected for upload:", file.name, "with type:", promotionType);
      // Future: Dispatch RTK Query mutation here
      // onClose(); // optionally close after successful upload
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 1, minHeight: "200px"  } }}>
      {/* Header */}
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600, color: "#333" }}>
          Batch Upload Promotions
        </Typography>
        <IconButton aria-label="close" onClick={onClose} sx={{ color: "#999" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 4, mt: 2, display: "flex", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, width: "100%" }}>
          
          {/* Left Side: Promotion Type Dropdown */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "#555" }}>
              Promotion Type:
            </Typography>
            <Select
              size="small"
              displayEmpty
              value={promotionType}
              onChange={(e) => setPromotionType(e.target.value)}
              sx={{ minWidth: 240, bgcolor: "#fff" }}
            >
              <MenuItem value="" disabled>
                <Typography variant="body2" sx={{ color: "#999" }}>Anyone</Typography>
              </MenuItem>
              {PROMO_TYPE_OPTIONS.map((opt) => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
              ))}
            </Select>
          </Box>

          {/* Right Side: Actions */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Button
              variant="outlined"
              component="label"
              sx={{
                textTransform: "none",
              }}
            >
              Upload Template
              <input type="file" hidden accept=".xls,.xlsx,.csv" onChange={handleFileUpload} />
            </Button>

            <Link
              component="button"
              variant="body2"
              onClick={() => console.log("Downloading template...")}
              sx={{ textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
            >
              Download Template
            </Link>
          </Box>

        </Box>
      </DialogContent>
    </Dialog>
  );
}