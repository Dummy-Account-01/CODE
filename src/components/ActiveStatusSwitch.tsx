// src/components/ActiveStatusSwitch.tsx

import React, { useState } from "react";
import { 
  Dialog, Box, Typography, IconButton, TextField, Button 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

import YesNoSwitch from "./YesNoSwitch"; 

interface ActiveStatusSwitchProps {
  checked: boolean;
  onChange: (newStatus: boolean, payload?: { reason?: string; sendEmail?: boolean }) => void;
}

export default function ActiveStatusSwitch({ checked, onChange }: ActiveStatusSwitchProps) {
  const [yesToNoOpen, setYesToNoOpen] = useState(false);
  const [noToYesOpen, setNoToYesOpen] = useState(false);
  
  const [reason, setReason] = useState("");
  const [error, setError] = useState(false);

  const handleToggleIntercept = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isGoingToYes = e.target.checked;
    if (isGoingToYes) {
      setNoToYesOpen(true);
    } else {
      setReason("");
      setError(false);
      setYesToNoOpen(true);
    }
  };

  const handleYesToNoConfirm = () => {
    if (!reason.trim()) {
      setError(true);
      return;
    }
    setYesToNoOpen(false);
    onChange(false, { reason });
  };

  const handleNoToYesConfirm = (sendEmail: boolean) => {
    setNoToYesOpen(false);
    onChange(true, { sendEmail });
  };

  return (
    <>
      <YesNoSwitch checked={checked} onChange={handleToggleIntercept} />

      {/* MODAL: Yes to No (Please Input Reason) */}
      <Dialog open={yesToNoOpen} onClose={() => setYesToNoOpen(false)} maxWidth="sm" fullWidth>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
          <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, color: '#333' }}>
            Please Input Reason
          </Typography>
          <IconButton onClick={() => setYesToNoOpen(false)} size="small"><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ p: 4, display: 'flex', alignItems: 'flex-start' }}>
          <Typography variant="body2" sx={{ minWidth: '80px', mt: 1, color: '#333' }}>
            <span style={{ color: 'red', marginRight: '4px' }}>*</span>Reason:
          </Typography>
          <TextField 
            fullWidth
            multiline
            rows={4}
            size="small"
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              if (e.target.value.trim()) setError(false);
            }}
            error={error}
            helperText={error ? "Reason is required" : ""}
          />
        </Box>
        <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button onClick={() => setYesToNoOpen(false)} variant="outlined" sx={{ color: 'text.primary', borderColor: '#d9d9d9', textTransform: 'none' }}>
            Cancel
          </Button>
          <Button onClick={handleYesToNoConfirm} variant="contained" sx={{ textTransform: 'none' }}>
            OK
          </Button>
        </Box>
      </Dialog>

      {/* MODAL: No to Yes (Unlock / Email) */}
      <Dialog open={noToYesOpen} onClose={() => setNoToYesOpen(false)} maxWidth="sm" fullWidth>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={() => setNoToYesOpen(false)} size="small"><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ px: 4, pb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
            <HelpOutlineIcon sx={{ color: '#faad14', fontSize: 26 }} />
            <Typography variant="body1" sx={{ color: '#555' }}>
              Unlock to send activation email to customer ?
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button onClick={() => handleNoToYesConfirm(true)} variant="contained" sx={{ textTransform: 'none', px: 3 }}>
              Unlock and send email
            </Button>
            <Button onClick={() => handleNoToYesConfirm(false)} variant="outlined" sx={{ textTransform: 'none', px: 3 }}>
              Unlock but not send email
            </Button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}