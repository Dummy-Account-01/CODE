// src/pages/RD/features/General_Management/components/RenamePolicyModal.tsx

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  TextField,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { notify } from "@/utils/notify";

interface RenamePolicyModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (newName: string) => void;
  initialName?: string;
}

export default function RenamePolicyModal({
  open,
  onClose,
  onSave,
  initialName = "",
}: RenamePolicyModalProps) {
  const [policyName, setPolicyName] = useState(initialName);

  // Sync state when the modal opens with a new policy
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPolicyName(initialName);
    }
  }, [open, initialName]);

  const handleSave = () => {
    if (!policyName.trim()) {
      notify.warning("Policy Name cannot be empty.");
      return;
    }
    onSave(policyName);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
          Rename Policy
        </Typography>
        <IconButton onClick={onClose} sx={{ color: (theme) => theme.palette.grey[500] }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 4, mt: 4 }}>
        <Box sx={{ mb: 1 }}>
          <Typography sx={{ color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
            <span style={{ color: "red", marginRight: "4px" }}>*</span>Policy Name:
          </Typography>
        </Box>
        <TextField
          fullWidth
          size="small"
          value={policyName}
          onChange={(e) => setPolicyName(e.target.value)}
        />
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button variant="outlined" onClick={onClose} sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3 }}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave} sx={{ px: 3, textTransform: "none", boxShadow: "none" }}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}