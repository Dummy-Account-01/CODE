// src/pages/RD_Pages/Customer_Management/components/ShippingAddressModal.tsx

import React, { useState } from "react";
import { 
  Dialog, 
  Box, 
  Typography, 
  IconButton, 
  Table, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableBody, 
  Pagination 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import NoDataDesign from "@/components/NoDataDesign";

interface ShippingAddressModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ShippingAddressModal({ open, onClose }: ShippingAddressModalProps) {

  // Dummy data
  const DUMMY_SHIPPING_DATA = [
    { sapId: "000000", name: "Dummy", country: "something", mobile: "00-0000000000", email: "dummy@example.com" }
  ];

  const SHIPPING_TABLE_COLUMNS = [
    { label: "SAP ID", key: "sapId" },
    { label: "Name", key: "name" },
    { label: "Country", key: "country" },
    { label: "Mobile", key: "mobile" },
    { label: "Email", key: "email" }
  ];

  const [page, setPage] = useState(1);
  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const localTableHeadStyle = { fontWeight: 600, color: '#333', py: 2, borderBottom: '1px solid #E0E0E0' };
  const localTableCellStyle = { py: 2, color: '#555', borderBottom: 'none' };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth 
      PaperProps={{ sx: { maxWidth: '850px', borderRadius: 2 } }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, color: '#333' }}>
          Shipping address
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ p: 3 }}>
        <Box sx={{ border: '1px solid #E0E0E0', borderRadius: 1, overflow: 'hidden' }}>
          <Table size="small">
            
            <TableHead sx={{ bgcolor: '#F7F8FA' }}>
              <TableRow>
                {SHIPPING_TABLE_COLUMNS.map((col, index) => (
                  <TableCell key={index} sx={localTableHeadStyle}>
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {DUMMY_SHIPPING_DATA.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {SHIPPING_TABLE_COLUMNS.map((col, colIndex) => (
                    <TableCell key={colIndex} sx={localTableCellStyle}>
                      {row[col.key as keyof typeof row]} 
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              
              {/* If no data: */}
              {DUMMY_SHIPPING_DATA.length === 0 && (
                 <TableRow>
                  <TableCell colSpan={SHIPPING_TABLE_COLUMNS.length}>
                        <NoDataDesign />
                  </TableCell>
                 </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
        
        {/* Simple Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
          <Pagination 
            count={1} 
            page={page} 
            onChange={handlePageChange} 
            shape="rounded" 
            variant="outlined"
            color="primary"
            sx={{
              '& .MuiPaginationItem-root': {
                borderColor: '#d9d9d9',
              },
              '& .Mui-selected': {
                backgroundColor: '#fff !important',
                borderColor: '#1890ff',
                color: '#1890ff',
              }
            }}
          />
        </Box>
      </Box>
    </Dialog>
  );
}