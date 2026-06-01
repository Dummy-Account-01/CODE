// src/pages/RD/features/Order_Management/components/InvoiceDetailModal.tsx
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";

interface InvoiceDetailModalProps {
  open: boolean;
  onClose: () => void;
  invoiceId: string | null;
}

// --- Table Configuration ---
interface InvoiceItemData extends Record<string, unknown> {
  id: string;
  productCode: string;
  productName: string;
  b2bOrderNo: string;
  customerPo: string;
  sapOrderNo: string;
  item: string;
  promotionType: string;
  todEligibility: string;
  invoiceQty: string;
  rate: string;
  grossValue: string;
  totalDiscount: string;
  roundingOff: string;
  taxableValue: string;
  gst: string;
  totalAmount: string;
}

const DETAIL_COLUMNS: TableColumnConfig[] = [
  { id: "productCode", label: "Product Code", minWidth: 120 },
  { id: "productName", label: "Product Name", minWidth: 150 },
  { id: "b2bOrderNo", label: "B2B Order No.", minWidth: 120 },
  { id: "customerPo", label: "Customer PO", minWidth: 120 },
  { id: "sapOrderNo", label: "SAP Order No.", minWidth: 130 },
  { id: "item", label: "Item", minWidth: 80 },
  { id: "promotionType", label: "Promotion Type", minWidth: 130 },
  { id: "todEligibility", label: "TOD Eligibility", minWidth: 120 },
  { id: "invoiceQty", label: "Invoice Qty", minWidth: 100 },
  { id: "rate", label: "Rate", minWidth: 80 },
  { id: "grossValue", label: "GROSS VALUE", minWidth: 120 },
  { id: "totalDiscount", label: "TOTAL DISCOUNT", minWidth: 140 },
  { id: "roundingOff", label: "ROUNDING OFF", minWidth: 130 },
  { id: "taxableValue", label: "Taxable Value", minWidth: 120 },
  { id: "gst", label: "GST", minWidth: 80 },
  { id: "totalAmount", label: "Total Amount", minWidth: 120 },
];

// --- Mock Data matching your image ---
const MOCK_ITEMS: InvoiceItemData[] = [
  {
    id: "ITEM-1",
    productCode: "300210200",
    productName: "DS-7616HI-ST",
    b2bOrderNo: "-",
    customerPo: "PIKWIWIWI",
    sapOrderNo: "6000107481",
    item: "10",
    promotionType: "-",
    todEligibility: "Eligible",
    invoiceQty: "1",
    rate: "0",
    grossValue: "0.00",
    totalDiscount: "0",
    roundingOff: "0.00",
    taxableValue: "0",
    gst: "0",
    totalAmount: "0",
  }
];

export default function InvoiceDetailModal({ open, onClose, invoiceId }: InvoiceDetailModalProps) {
  // Local state for the modal's table pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth={false} 
      scroll="body"
      PaperProps={{
        sx: {
          width: "95vw", // Wide modal to fit 16 columns
          maxWidth: "1600px", 
          minHeight: "400px"
        }
      }}
    >
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E1E4E8" }}>
        <Typography variant="h6" fontWeight={700} color="#111827" fontSize="1.1rem">
          Invoice Detail {invoiceId ? `(${invoiceId})` : ""}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "text.secondary" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, mt: 3, bgcolor: "#F9FBFD" }}>
        <Paper elevation={0} sx={{ border: "1px solid #E1E4E8", borderRadius: 1, p: 2, bgcolor: "#fff" }}>
          <Typography variant="subtitle1" fontWeight={700} color="#333" sx={{ mb: 2, px: 1 }}>
            Invoice Detail
          </Typography>
          
          <Box sx={{ width: "100%" }}>
            <CustomTable<InvoiceItemData>
              columns={DETAIL_COLUMNS}
              data={MOCK_ITEMS}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={MOCK_ITEMS.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              selectable={false}
              showPagination={true}
            />
          </Box>
        </Paper>
      </DialogContent>
    </Dialog>
  );
}