// src/pages/RD_Pages/Customer_Management/components/SetRoleModal.tsx

import { useState } from "react";
import { 
  Dialog, 
  Box, 
  Typography, 
  IconButton, 
  Grid, 
  FormControlLabel, 
  Checkbox, 
  Button 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface SetRoleModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SetRoleModal({ open, onClose }: SetRoleModalProps) {
  // Dummy data as requested, matching the options in the reference image
  const DUMMY_ROLES_DATA = [
    "India_Distributor_Company_Admin", "India_Distributor_Company_User",
    "India_DPP_Company_Admin", "India_Non_DPP_Company_Admin",
    "India-Non-DPP-Company-user", "India_Consultant_company_admin",
    "Consultant_company_user", "India_Distributor_B2B_Admin",
    "unlogin", "South Africa Test", "sell-outer", "india_admin_01",
  ];

  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);

  const handleToggle = (role: string) => {
    setSelectedRoles((prev) => 
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth 
      PaperProps={{ sx: { maxWidth: '750px' } }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
          Set Role
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>
      
      {/* Content */}
      <Box sx={{ p: 4, display: 'flex', alignItems: 'flex-start' }}>
        <Typography variant="body2" sx={{ minWidth: '60px', textAlign: 'right', mr: 2, color: '#333' }}>
          Roles:
        </Typography>
        
        {/* Roles Grid (2 Columns) */}
        <Grid container spacing={0.5}>
          {DUMMY_ROLES_DATA.map((role, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={index}>
              <FormControlLabel
                control={
                  <Checkbox 
                    size="small" 
                    checked={selectedRoles.includes(role)} 
                    onChange={() => handleToggle(role)} 
                    sx={{ padding: '2px 8px' }} // Tighter padding to match the design
                  />
                }
                label={<Typography variant="body2" sx={{ color: '#555', fontSize: '0.85rem' }}>{role}</Typography>}
                sx={{ margin: 0 }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button 
          onClick={onClose} 
          variant="outlined" 
          size="small" 
          sx={{ color: 'text.primary', borderColor: '#d9d9d9', textTransform: 'none' }}
        >
          Cancel
        </Button>
        <Button 
          onClick={() => {
            console.log("Selected Roles to Set:", selectedRoles);
            onClose();
          }} 
          variant="contained" 
          size="small" 
          sx={{ textTransform: 'none', boxShadow: 'none' }}
        >
          OK
        </Button>
      </Box>
    </Dialog>
  );
}