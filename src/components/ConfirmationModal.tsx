import React from "react";
import {
  Dialog,
  Box,
  Typography,
  Button,
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message: string;
  confirmText?: string;
  cancelText?: string;
}


const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onClose,
  onConfirm,
  message,
  confirmText="OK",
  cancelText="Cancel"
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          maxWidth: "420px",
          width: "100%",
          p: 3,
          pb: 2,
          borderRadius: 1,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 3 }}>
        <HelpOutlineIcon sx={{ color: "#faad14", fontSize: 26 }} />
        <Typography
          sx={{
            fontSize: "1rem",
            color: "#333",
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          {message}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          size="small"
          sx={{
            color: "text.primary",
            borderColor: "#d9d9d9",
            textTransform: "none",
          }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          size="small"
          sx={{ textTransform: "none", boxShadow: "none" }}
        >
          {confirmText}
        </Button>
      </Box>
    </Dialog>
  );
};

export default ConfirmationModal;