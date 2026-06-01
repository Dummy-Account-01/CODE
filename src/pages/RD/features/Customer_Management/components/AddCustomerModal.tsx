// src/pages/RD_Pages/Customer_Management/components/AddCustomerModal.tsx

import { useState } from "react";
import { Dialog, Box, Typography, IconButton, TextField, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface AddCustomerModalProps {
  open: boolean;
  onClose: () => void;
  onProceed: (sapId: string) => void;
}

export default function AddCustomerModal({ open, onClose, onProceed }: AddCustomerModalProps) {
  const [sapId, setSapId] = useState("");
  const [error, setError] = useState(false);

  // Reset state when the user closes or cancels the modal
  const handleCloseLocal = () => {
    setSapId("");
    setError(false);
    onClose();
  };

  // Reset state when the user successfully proceeds
  const handleProceedLocal = () => {
    if (!sapId.trim()) {
      setError(true);
      return;
    }
    
    const currentSapId = sapId; // Capture the value before resetting
    
    // Reset for the next time it opens
    setError(false);
    setSapId("");
    
    onProceed(currentSapId);
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleCloseLocal}
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { maxWidth: '800px' } 
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
          Get Info From SAP
        </Typography>
        <IconButton onClick={handleCloseLocal} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content Body */}
      <Box sx={{ p: 5, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 500, mt: 1 }}>
             <span style={{ color: 'red', marginRight: '4px' }}>*</span>
             SAP ID:
          </Typography>
          
          <TextField 
             size="small"
             placeholder="Please input"
             value={sapId}
             onChange={(e) => {
               setSapId(e.target.value);
               if (e.target.value.trim()) setError(false);
             }}
             error={error}
             helperText={error ? "SAP ID is required" : ""}
             sx={{ width: '350px' }}
          />

          <Button 
            variant="contained" 
            onClick={handleProceedLocal} 
            sx={{ textTransform: 'none', px: 3 }}
          >
            Get Info for Prama
          </Button>
      </Box>

      {/* Footer Actions */}
      <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', bgcolor: '#FAFAFA', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button 
          onClick={handleCloseLocal} 
          variant="outlined" 
          sx={{ color: 'text.primary', borderColor: '#d9d9d9', textTransform: 'none', bgcolor: '#fff' }}
        >
          Cancel
        </Button>
        <Button variant="contained" sx={{ textTransform: 'none' }}>
          OK
        </Button>
      </Box>
    </Dialog>
  );
}