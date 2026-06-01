"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type Props = {
  open: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
  onSubmit?: () => void;
  loading?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
  hideFooter?: boolean;
};

export default function GlobalModal({
  open,
  title,
  children,
  onClose,
  onSubmit,
  loading = false,
  maxWidth = "md",
  hideFooter = false,
}: Props) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth={maxWidth}>
      
      {/* Header */}
      {title && (
        <DialogTitle
          sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          {title}
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
      )}

      {/* Body (ANY COMPONENT) */}
      <DialogContent dividers>
        {children}
      </DialogContent>

      {/* Footer */}
      {!hideFooter && (
        <DialogActions>
          <Button onClick={onClose} variant="outlined">
            Cancel
          </Button>

          {onSubmit && (
            <Button
              onClick={onSubmit}
              variant="contained"
              disabled={loading}
            >
              {loading ? "Processing..." : "Submit"}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
}