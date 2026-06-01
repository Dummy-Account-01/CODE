// src/pages/RD/features/Order_Management/pages/OrderReport.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- 1. Search Configuration ---
const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "customerId", label: "Customer Id", type: "text" },
  { name: "customerName", label: "Customer Name", type: "text" },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "orderDate", label: "Order Date", type: "dateRange" },
  { name: "branch", label: "Branch", type: "select", options: ["North", "South", "East", "West"] },
  { name: "schemeName", label: "Scheme Name", type: "select", options: ["Summer Fest", "Diwali Bonanza", "Clearance"] },
  { name: "orderNumber", label: "Order Number", type: "text" },
  { name: "state", label: "State", type: "select", options: ["Maharashtra", "Delhi", "Karnataka", "West Bengal"] },
  { name: "region", label: "Region", type: "select", options: ["Region 1", "Region 2", "Region 3"] },
  { name: "orderStatus", label: "Order Status", type: "select", options: ["Pending", "Approved", "Shipped", "Delivered", "Cancelled"] },
  { name: "productName", label: "Product Name", type: "text" },
  { name: "materialCode", label: "Material Code", type: "text" },
  { name: "brand", label: "Brand", type: "select", options: ["Brand A", "Brand B", "Brand C"] },
];

// --- 2. Table Configuration ---
interface OrderReportData extends Record<string, unknown> {
  id: string; // Internal unique ID
  region: string;
  state: string;
  branch: string;
  customerId: string;
  customerName: string;
  schemeName: string;
  orderDate: string;
  b2bOrderNumber: string;
  poNumber: string;
  sapOrderNo: string;
  netValue: string;
  tax: string;
  totalValue: string;
  orderStatus: string;
  remark: string;
}

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "region", label: "Region", minWidth: 100 },
  { id: "state", label: "State", minWidth: 120 },
  { id: "branch", label: "Branch", minWidth: 100 },
  { id: "customerId", label: "Customer ID", minWidth: 120 },
  { id: "customerName", label: "Customer Name", minWidth: 160 },
  { id: "schemeName", label: "Scheme Name", minWidth: 140 },
  { id: "orderDate", label: "Order Date", minWidth: 120 },
  { id: "b2bOrderNumber", label: "B2B Order Number", minWidth: 150 },
  { id: "poNumber", label: "Your Po Number", minWidth: 140 },
  { id: "sapOrderNo", label: "Sap Order No", minWidth: 130 },
  { id: "netValue", label: "Net Value", minWidth: 120 },
  { id: "tax", label: "Tax", minWidth: 100 },
  { id: "totalValue", label: "Total Value", minWidth: 120 },
  { id: "orderStatus", label: "Order Status", minWidth: 120 },
  { id: "remark", label: "Remark", minWidth: 150, truncateText: true },
  { id: "operations", label: "Operation", align: "center", minWidth: 230 },
];

// --- Mock Data ---
const MOCK_REPORTS: OrderReportData[] = [
  {
    id: "REP-001",
    region: "Region 1",
    state: "Maharashtra",
    branch: "West",
    customerId: "CUST-8812",
    customerName: "TechCorp India",
    schemeName: "Summer Fest",
    orderDate: "2026-05-02",
    b2bOrderNumber: "B2B-2026-9912",
    poNumber: "PO-44123",
    sapOrderNo: "SAP-88219",
    netValue: "₹45,000.00",
    tax: "₹8,100.00",
    totalValue: "₹53,100.00",
    orderStatus: "Approved",
    remark: "Dispatch pending from warehouse.",
  }
];

export default function OrderReportPage() {
  // --- Search State ---
  const [searchParams, setSearchParams] = useState<Record<string, unknown>>({
    customerId: "",
    customerName: "",
    orderDate: "",
    branch: "",
    schemeName: "",
    orderNumber: "",
    state: "",
    region: "",
    orderStatus: "",
    productName: "",
    materialCode: "",
    brand: "",
  });

  const handleFilterChange = (name: string, value: unknown) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with:", searchParams);
  };

  const handleReset = () => {
    setSearchParams({
      customerId: "",
      customerName: "",
      orderDate: "",
      branch: "",
      schemeName: "",
      orderNumber: "",
      state: "",
      region: "",
      orderStatus: "",
      productName: "",
      materialCode: "",
      brand: "",
    });
  };

  // --- CTA Configuration ---
  const REPORT_ACTIONS: CTAButtonConfig[] = [
    { label: "Download Template", variant: "contained", onClick: () => console.log("Download Template clicked") },
    { label: "Download Tally Ord", variant: "outlined", onClick: () => console.log("Download Tally Ord clicked") },
  ];

  // --- Table State ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  // Custom Table Renderers (For the Operations column)
  const customRenderers = {
    operations: (row: OrderReportData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("Detail clicked for", row.id)}>
          Detail
        </OperationButton>
        <OperationButton onClick={() => console.log("Upload Invoice clicked for", row.id)}>
          Upload Invoice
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
            buttons={REPORT_ACTIONS} 
          />

          {/* 3. Custom Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<OrderReportData>
              columns={TABLE_COLUMNS}
              data={MOCK_REPORTS}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={MOCK_REPORTS.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={customRenderers}
              
              // Enabling Selection Features
              selectable={true}
              showSelectionBanner={true}
              selected={selectedIds}
              onSelectionChange={setSelectedIds}
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}