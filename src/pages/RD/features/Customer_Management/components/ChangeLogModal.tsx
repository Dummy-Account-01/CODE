// src/pages/RD_Pages/Customer_Management/components/ChangeLogModal.tsx

import React, { useState } from "react";
import { 
  Dialog, 
  Box, 
  Typography, 
  IconButton, 
  Tabs, 
  Tab,
  type SelectChangeEvent
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";

interface ChangeLogModalProps {
  open: boolean;
  onClose: () => void;
  showTabs?: boolean; 
}

interface LogEntry extends Record<string, unknown> {
  id: string | number;
  user?: string;
  time?: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  submitDate?: string;
  edited?: string;
}

export default function ChangeLogModal({ open, onClose, showTabs = true }: ChangeLogModalProps) {
  const [activeTab, setActiveTab] = useState(0);
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setPage(0); 
  };

  const COMPANY_ACTIVE_COLUMNS: TableColumnConfig[] = [
    { id: "user", label: "User" },
    { id: "time", label: "Time" },
    { id: "field", label: "Field" },
    { id: "oldValue", label: "Old Value" },
    { id: "newValue", label: "New Value" }
  ];

  const KYC_COLUMNS: TableColumnConfig[] = [
    { id: "user", label: "User" },
    { id: "time", label: "Time" },
    { id: "submitDate", label: "User Submit Date" },
    { id: "edited", label: "Edited" }
  ];

  const companyLogs: LogEntry[] = [];
  const activeLogs: LogEntry[] = [];
  const kycLogs: LogEntry[] = [];
  const subTableLogs: LogEntry[] = []; // Dummy array for when tabs are hidden

  // SMART LOGIC: If tabs are hidden, force the standard columns. Otherwise, check the active tab.
  const currentColumns = (!showTabs || activeTab !== 2) ? COMPANY_ACTIVE_COLUMNS : KYC_COLUMNS;
  
  let currentData: LogEntry[] = [];
  if (!showTabs) {
    currentData = subTableLogs;
  } else {
    if (activeTab === 0) currentData = companyLogs;
    else if (activeTab === 1) currentData = activeLogs;
    else if (activeTab === 2) currentData = kycLogs;
  }

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth 
      PaperProps={{ sx: { maxWidth: '900px', maxHeight: '90vh', borderRadius: 1 } }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, color: '#333' }}>
          Change Log (recent half year)
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* SMART LOGIC: Conditionally render the Tabs block */}
      {showTabs && (
        <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange} 
            sx={{
              minHeight: '40px',
              '& .MuiTab-root': { 
                textTransform: 'none', 
                minHeight: '40px',
                fontWeight: 500,
                fontSize: '0.9rem',
                color: '#666'
              },
            }}
          >
            <Tab label="Company" />
            <Tab label="Active" />
            <Tab label="KYC" />
          </Tabs>
        </Box>
      )}

      <Box sx={{ p: 2, minHeight: '300px' }}>
        <CustomTable<LogEntry>
          columns={currentColumns}
          data={currentData}
          page={page}
          rowsPerPage={rowsPerPage}
          totalCount={currentData.length}
          onPageChange={(newPage) => setPage(newPage)}
          onRowsPerPageChange={(e: SelectChangeEvent<number>) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
          getRowId={(row) => row.id} 
        />
      </Box>
    </Dialog>
  );
}