// src/pages/RD_Pages/Customer_Management/components/UploadPurchaseEmailModal.tsx

import { Dialog, Box, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface UploadPurchaseEmailModalProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadPurchaseEmailModal({ open, onClose }: UploadPurchaseEmailModalProps) {
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: { maxWidth: '500px', borderRadius: 2 }
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
          Upload Purchase Email
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content Body */}
      <Box sx={{ p: 4 }}>
        
        {/* Row 1: Download Template */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
           <Typography variant="body2" sx={{ width: '200px', textAlign: 'right', mr: 4, color: '#333' }}>
             Download Template
           </Typography>
           <Button variant="outlined" sx={{ width: '150px' }}>
             Download
           </Button>
        </Box>

        {/* Row 2: Upload Purchase Email */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
           <Typography variant="body2" sx={{ width: '200px', textAlign: 'right', mr: 4, color: '#333' }}>
             Upload Purchase Email
           </Typography>
           <Button 
             variant="contained" 
             component="label" // Allows file input behavior
             sx={{ width: '150px' }}
           >
             Upload
             <input hidden accept=".csv,.xlsx,.xls" multiple type="file" />
           </Button>
        </Box>

      </Box>

      {/* Footer Actions */}
      <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', bgcolor: '#fff', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button 
          onClick={onClose}
          variant="outlined" 
          sx={{ 
            color: 'text.primary', 
            borderColor: '#d9d9d9',
            textTransform: 'none',
            '&:hover': { bgcolor: '#f5f5f5', borderColor: '#d9d9d9' }
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={onClose}
          variant="outlined"
          disabled // "OK" is disabled until an upload happens or just closes
          sx={{ 
            textTransform: 'none',
            borderColor: '#d9d9d9',
          }}
        >
          OK
        </Button>
      </Box>
    </Dialog>
  );
}