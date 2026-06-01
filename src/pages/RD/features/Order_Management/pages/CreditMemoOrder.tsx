// src/pages/RD/features/Order_Management/pages/CreditMemoOrder.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- 1. Mock Data ---
const MOCK_SYNC_STATUS = ["Sync Success", "Sync Failed", "Pending"];
const MOCK_ORDER_STATUS = ["Approved", "Pending Review", "Rejected"];
const MOCK_ORDER_REASON = ["Rebate", "Damaged Goods", "Price Protection", "Goodwill"];
const MOCK_DISBURSE_MODE = ["Bank Transfer", "Credit Balance"];

const MOCK_TABLE_DATA = [
  {
    id: "CMO-001",
    b2bOrderNo: "CM-B2B-2026-001",
    sapOrderNo: "SAP-CM-99102",
    orderDate: "2026-05-15",
    orderStatus: "Approved",
    createBy: "Ayush Prasad",
    sapId: "600828",
    companyName: "TechCorp India Ltd",
    amount: "₹ 45,000.00",
    remark: "Quarterly volume rebate application",
    disburseMode: "Credit Balance",
    orderReason: "Rebate",
    disbursementAppId: "APP-RB-77291",
    plantCode: "P100",
    invoiceNo: "INV-2026-881",
    syncStatus: "Sync Success"
  },
  {
    id: "CMO-002",
    b2bOrderNo: "CM-B2B-2026-002",
    sapOrderNo: "SAP-CM-99105",
    orderDate: "2026-05-18",
    orderStatus: "Pending Review",
    createBy: "Zhengkun",
    sapId: "666539",
    companyName: "Global Solutions Pvt",
    amount: "₹ 12,500.00",
    remark: "Compensation for damaged transit goods",
    disburseMode: "Bank Transfer",
    orderReason: "Damaged Goods",
    disbursementAppId: "APP-DG-77295",
    plantCode: "P102",
    invoiceNo: "INV-2026-894",
    syncStatus: "Pending"
  },
];

// --- 2. Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "b2bOrderNo", label: "B2B Order No.", minWidth: 150 },
  { id: "sapOrderNo", label: "SAP Order No.", minWidth: 140 },
  { id: "orderDate", label: "Order Date", minWidth: 130 },
  { id: "orderStatus", label: "Order Status", minWidth: 130 },
  { id: "createBy", label: "Create By", minWidth: 130 },
  { id: "sapId", label: "SAP ID", minWidth: 120 },
  { id: "companyName", label: "Company Name", minWidth: 180, truncateText: true },
  { id: "amount", label: "Amount", minWidth: 130 },
  { id: "remark", label: "Remark", minWidth: 160, truncateText: true },
  { id: "disburseMode", label: "Disburse Mode", minWidth: 140 },
  { id: "orderReason", label: "Order Reason", minWidth: 140 },
  { id: "disbursementAppId", label: "Disbursement Application ID", minWidth: 200 },
  { id: "plantCode", label: "Plant Code", minWidth: 120 },
  { id: "invoiceNo", label: "Invoice No.", minWidth: 130 },
  { id: "operation", label: "Operation", minWidth: 100, align: "center" },
];

export default function CreditMemoOrder() {
  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>({
    orderDate: "",
    orderNo: "",
    syncStatus: "",
    orderStatus: "",
    disbursementAppId: "",
    orderReason: "",
    disburseMode: "",
  });

  // --- Table State ---
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    // Local mock filtering logic
    const filtered = MOCK_TABLE_DATA.filter((item) => {
      const matchOrderNo = form.orderNo 
        ? item.b2bOrderNo.toLowerCase().includes((form.orderNo as string).toLowerCase()) || 
          item.sapOrderNo.toLowerCase().includes((form.orderNo as string).toLowerCase()) 
        : true;
      const matchSync = form.syncStatus ? item.syncStatus === form.syncStatus : true;
      const matchStatus = form.orderStatus ? item.orderStatus === form.orderStatus : true;
      const matchReason = form.orderReason ? item.orderReason === form.orderReason : true;
      const matchDisburse = form.disburseMode ? item.disburseMode === form.disburseMode : true;
      const matchAppId = form.disbursementAppId 
        ? item.disbursementAppId.toLowerCase().includes((form.disbursementAppId as string).toLowerCase()) 
        : true;

      return matchOrderNo && matchSync && matchStatus && matchReason && matchDisburse && matchAppId;
    });

    setTableData(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({
      orderDate: "",
      orderNo: "",
      syncStatus: "",
      orderStatus: "",
      disbursementAppId: "",
      orderReason: "",
      disburseMode: "",
    });
    setTableData(MOCK_TABLE_DATA);
    setPage(0);
  };

  // --- Layout Configurations ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "orderDate", label: "Order Date", type: "dateRange" },
    { name: "orderNo", label: "Order No.", type: "text" },
    { name: "syncStatus", label: "Sync Status", type: "select", options: MOCK_SYNC_STATUS },
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "orderStatus", label: "Order Status", type: "select", options: MOCK_ORDER_STATUS },
    { name: "disbursementAppId", label: "Disbursement Application ID", type: "text" },
    { name: "orderReason", label: "Order Reason", type: "select", options: MOCK_ORDER_REASON },
    { name: "disburseMode", label: "Disburse Mode", type: "select", options: MOCK_DISBURSE_MODE },
  ];

  // Custom renderer for the operation column
  const customRenderers = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    operation: (row: any) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("View Details for:", row.id)}>
          Detail
        </OperationButton>
      </Box>
    ),
  };

  // Pagination slicing for mock data
  const displayedRows = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true}
            defaultUnfold={true} // <-- Default unfolded as requested
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. Table Section (Margin added to space it from search since there is no CTA section) */}
          <Grid sx={{ width: "100%", minWidth: 0, mt: 1 }}>
            <CustomTable
              columns={TABLE_COLUMNS}
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={tableData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => String(row.id)}
              customRenderers={customRenderers}
              selectable={false}
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}