
// src/pages/RD/features/General_Management/components/EmailDetailModal.tsx

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface EmailDetailModalProps {
  open: boolean;
  onClose: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  record: any | null; 
}


export default function EmailDetailModal({ open, onClose, record }: EmailDetailModalProps) {
  if (!record) return null;

  // Assuming the API's HTML data will be mapped to record.content 
  // We provide a fallback just in case it's empty
  const htmlContent = record.content || "<p>No detail available.</p>";

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth 
      PaperProps={{ sx: { borderRadius: 1 } }}
    >
      <DialogTitle sx={{ m: 0, p: 2, fontSize: "1rem", fontWeight: 600, borderBottom: "1px solid #f0f0f0" }}>
        Detail
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8, color: "#999" }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      
      {/* Dynamically inject the HTML string */}
      <DialogContent sx={{ mt:3, p: 3, color: "#333" }}>
        <Box 
          dangerouslySetInnerHTML={{ __html: htmlContent }} 
          sx={{
            // Style the injected HTML tags to match your theme
            "& p": { 
              margin: 0, 
              marginBottom: 2, 
              fontSize: "0.875rem", // Maps to variant="body2"
              lineHeight: 1.43
            },
            "& strong": { 
              fontWeight: 600 
            },
            "& span": {
              fontSize: "inherit !important" // Override inline styles if needed
            }
          }}
        />
      </DialogContent>
    </Dialog>
  );
}