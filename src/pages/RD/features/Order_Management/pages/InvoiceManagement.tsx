// src/pages/RD/features/Order_Management/pages/InvoiceManagement.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import InvoiceDetailModal from "../components/InvoiceDetailModal";

// --- 1. Search Configuration ---
const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "invoiceNumber", label: "Invoice Number", type: "text" },
  { name: "invoiceDate", label: "Invoice Date", type: "dateRange" },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "orderDate", label: "Order Date", type: "dateRange" },
  { name: "branch", label: "Branch", type: "select", options: ["North", "South", "East", "West"] },
  { name: "customerName", label: "Customer Name", type: "text" },
  { name: "rdSapNo", label: "RD SAP NO", type: "text" },
  { name: "sapOrderNo", label: "SAP Order NO", type: "text" },
  { name: "paymentStatus", label: "Payment Status", type: "select", options: ["Paid", "Unpaid", "Partial"] },
  { name: "dueDate", label: "Due Date", type: "dateRange" },
  { name: "dueDays", label: "Due Days", type: "select", options: ["0-30", "31-60", "61-90", "90+"] },
  { name: "brand", label: "Brand", type: "select", options: ["Brand A", "Brand B", "Brand C"] },
  { name: "productCode", label: "Product Code", type: "text" },
  { name: "productName", label: "Product Name", type: "text" },
  { name: "customerType", label: "Customer Type", type: "select", options: ["Direct", "Distributor", "Retailer"] },
  { name: "billingType", label: "Billing Type", type: "select", options: ["Standard", "Proforma"] },
  { name: "orderReasonDesc", label: "Order Reason Description", type: "select", options: ["Standard Sale", "Replacement", "Sample"] },
  { name: "promotionType", label: "Promotion Type", type: "select", options: ["None", "Seasonal", "Clearance"] },
];

// --- 2. Table Configuration ---
interface InvoiceData extends Record<string, unknown> {
  id: string; // Internal unique ID
  invoiceNo: string;
  invoiceDate: string;
  orderDate: string;
  customerType: string;
  branch: string;
  customerName: string;
  rdSapNo: string;
  billingType: string;
  orderReason: string;
  orderReasonDescription: string;
  sapOrderNo: string;
  promotionType: string;
  netAmount: string;
  gst: string;
  totalAmount: string;
  paymentStatus: string;
  creditDays: string;
  dueDate: string;
  dueDays: string;
}

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "invoiceNo", label: "Invoice No.", minWidth: 140 },
  { id: "invoiceDate", label: "Invoice Date", minWidth: 120 },
  { id: "orderDate", label: "Order Date", minWidth: 120 },
  { id: "customerType", label: "Customer Type", minWidth: 140 },
  { id: "branch", label: "Branch", minWidth: 100 },
  { id: "customerName", label: "Customer Name", minWidth: 160 },
  { id: "rdSapNo", label: "RD SAP No.", minWidth: 120 },
  { id: "billingType", label: "Billing Type", minWidth: 120 },
  { id: "orderReason", label: "Order Reason", minWidth: 120 },
  { id: "orderReasonDescription", label: "Order Reason Description", minWidth: 180, truncateText: true },
  { id: "sapOrderNo", label: "SAP Order No.", minWidth: 130 },
  { id: "promotionType", label: "Promotion Type", minWidth: 140 },
  { id: "netAmount", label: "Net Amount", minWidth: 120 },
  { id: "gst", label: "GST", minWidth: 100 },
  { id: "totalAmount", label: "Total Amount", minWidth: 120 },
  { id: "paymentStatus", label: "Payment Status", minWidth: 140 },
  { id: "creditDays", label: "Credit Days", minWidth: 110 },
  { id: "dueDate", label: "Due Date", minWidth: 120 },
  { id: "dueDays", label: "Due Days", minWidth: 100 },
  { id: "operations", label: "Operation", align: "center", minWidth: 100 },
];

// --- Mock Data ---
const MOCK_INVOICES: InvoiceData[] = [
  {
    id: "INV-001",
    invoiceNo: "INV-2026-001",
    invoiceDate: "2026-05-01",
    orderDate: "2026-04-28",
    customerType: "Distributor",
    branch: "North",
    customerName: "TechCorp India",
    rdSapNo: "RD-8812",
    billingType: "Standard",
    orderReason: "101",
    orderReasonDescription: "Standard Sale",
    sapOrderNo: "SAP-88219",
    promotionType: "None",
    netAmount: "₹4,000.00",
    gst: "₹720.00",
    totalAmount: "₹4,720.00",
    paymentStatus: "Unpaid",
    creditDays: "30",
    dueDate: "2026-05-31",
    dueDays: "26",
  }
];

export default function InvoiceManagementPage() {
  // --- Search State ---
  const [searchParams, setSearchParams] = useState<Record<string, unknown>>({
    invoiceNumber: "",
    invoiceDate: "",
    orderDate: "",
    branch: "",
    customerName: "",
    rdSapNo: "",
    sapOrderNo: "",
    paymentStatus: "",
    dueDate: "",
    dueDays: "",
    brand: "",
    productCode: "",
    productName: "",
    customerType: "",
    billingType: "",
    orderReasonDesc: "",
    promotionType: "",
  });

  const handleFilterChange = (name: string, value: unknown) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with:", searchParams);
  };

  const handleReset = () => {
    setSearchParams({
      invoiceNumber: "",
      invoiceDate: "",
      orderDate: "",
      branch: "",
      customerName: "",
      rdSapNo: "",
      sapOrderNo: "",
      paymentStatus: "",
      dueDate: "",
      dueDays: "",
      brand: "",
      productCode: "",
      productName: "",
      customerType: "",
      billingType: "",
      orderReasonDesc: "",
      promotionType: "",
    });
  };

  // --- CTA Configuration ---
  const INVOICE_ACTIONS: CTAButtonConfig[] = [
    { label: "Upload Tally Invoice", variant: "contained", onClick: () => console.log("Upload Tally Invoice clicked") },
    { label: "Tally Inv Temp", variant: "outlined", onClick: () => console.log("Tally Inv Temp clicked") },
  ];

  // --- Table State ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Modal State ---
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const handleOpenDetail = (id: string) => {
    setSelectedInvoiceId(id);
    setDetailModalOpen(true);
  };

  // Custom Table Renderers (For the Operations column)
  const customRenderers = {
    operations: (row: InvoiceData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOpenDetail(row.invoiceNo)}>
          Detail
        </OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 1. Search Section */}
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            values={searchParams}
            onChange={handleFilterChange}
            onSearch={handleSearch}
            onReset={handleReset}
            hasFoldButton={true}
          />

          {/* 2. CTA Section */}
          <CTASection 
            buttons={INVOICE_ACTIONS} 
          />

          {/* 3. Custom Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<InvoiceData>
              columns={TABLE_COLUMNS}
              data={MOCK_INVOICES}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={MOCK_INVOICES.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={customRenderers}
            />
          </Grid>

        </Grid>
      </Paper>

      <InvoiceDetailModal 
        open={detailModalOpen} 
        onClose={() => setDetailModalOpen(false)} 
        invoiceId={selectedInvoiceId} 
      />

    </Box>
  );
}