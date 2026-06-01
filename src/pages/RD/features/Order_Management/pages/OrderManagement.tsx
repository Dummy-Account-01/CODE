// src/pages/RD/features/Order_Management/pages/OrderManagement.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig, type CTAMessageConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- 1. Search Configuration ---
const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "customerId", label: "Customer ID", type: "text" },
  { name: "orderNo", label: "Order No.", type: "text" },
  { name: "customerPo", label: "Customer PO", type: "text" },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { 
    name: "sapError", 
    label: "SAP Error", 
    type: "select", 
    options: ["All", "Has Error", "No Error"] 
  },
  { 
    name: "createTime", 
    label: "Create Time", 
    type: "dateRange" 
  },
  { 
    name: "orderStatus", 
    label: "Order Status", 
    type: "multiselect", 
    options: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"] 
  },
];

// --- 2. Table Configuration ---
interface OrderData extends Record<string, unknown> {
  id: string; // Internal unique ID
  b2bOrderNumber: string;
  sapNo: string;
  createTime: string;
  createBy: string;
  modificationTime: string;
  customerPo: string;
  userSapId: string;
  userName: string;
  actualPayment: string;
  remark: string;
  orderStatus: string;
  pendingAt: string;
}

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "b2bOrderNumber", label: "B2B Order Number", minWidth: 150 },
  { id: "sapNo", label: "SAP No", minWidth: 120 },
  { id: "createTime", label: "Create Time", minWidth: 160 },
  { id: "createBy", label: "Create By", minWidth: 120 },
  { id: "modificationTime", label: "Modification Time", minWidth: 160 },
  { id: "customerPo", label: "Customer PO", minWidth: 130 },
  { id: "userSapId", label: "User SapId", minWidth: 120 },
  { id: "userName", label: "User Name", minWidth: 150 },
  { id: "actualPayment", label: "Actual payment", minWidth: 130 },
  { id: "remark", label: "Remark", minWidth: 150, truncateText: true },
  { id: "orderStatus", label: "Order Status", minWidth: 120 },
  { id: "pendingAt", label: "Pending At", minWidth: 120 },
  { id: "operations", label: "Operation", align: "center", minWidth: 160 },
];

// --- Mock Data ---
const MOCK_ORDERS: OrderData[] = [
  {
    id: "ORD-001",
    b2bOrderNumber: "B2B-2026-9912",
    sapNo: "SAP-88219",
    createTime: "2026-04-29 10:00:00",
    createBy: "Ayush Prasad",
    modificationTime: "2026-04-29 14:30:00",
    customerPo: "PO-44123",
    userSapId: "USAP-01",
    userName: "TechCorp India",
    actualPayment: "$4,500.00",
    remark: "Urgent delivery required before weekend.",
    orderStatus: "Processing",
    pendingAt: "Warehouse",
  },
  {
    id: "ORD-002",
    b2bOrderNumber: "B2B-2026-9913",
    sapNo: "SAP-88220",
    createTime: "2026-04-28 09:15:00",
    createBy: "Zhengkun",
    modificationTime: "2026-04-28 09:15:00",
    customerPo: "PO-44124",
    userSapId: "USAP-02",
    userName: "Global Solutions",
    actualPayment: "$1,200.00",
    remark: "Standard shipping.",
    orderStatus: "Pending",
    pendingAt: "Finance Approval",
  }
];

export default function OrderManagementPage() {
  // --- Search State ---
  const [searchParams, setSearchParams] = useState<Record<string, unknown>>({
    customerId: "",
    orderNo: "",
    customerPo: "",
    sapError: "",
    createTime: "",
    orderStatus: [],
  });

  const handleFilterChange = (name: string, value: unknown) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with:", searchParams);
    // Add your API fetch logic here
  };

  const handleReset = () => {
    setSearchParams({
      customerId: "",
      orderNo: "",
      customerPo: "",
      sapError: "",
      createTime: "",
      orderStatus: [],
    });
  };

  // --- CTA Configuration ---
  const ORDER_ACTIONS: CTAButtonConfig[] = [
    { label: "Order Download", variant: "contained", onClick: () => console.log("Download clicked") },
    { label: "Batch Submit", variant: "outlined", onClick: () => console.log("Batch Submit clicked") },
    { label: "Batch Sync", variant: "outlined", onClick: () => console.log("Batch Sync clicked") },
  ];

  const SPECIAL_ORDERS_ALERT: CTAMessageConfig = {
    type: "warning",
    msg: "Special application orders yet punched list(15)",
    linkText: "go to check >",
    onLinkClick: () => console.log("Navigating to special orders..."),
  };

  // --- Table State ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  // Custom Table Renderers (For the Operations column)
  const customRenderers = {
    operations: (row: OrderData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("Detail clicked for", row.id)}>
          Detail
        </OperationButton>
        <OperationButton onClick={() => console.log("Cancel clicked for", row.id)}>
          Cancel
        </OperationButton>
      </Box>
    ),
    // Optional: You could add a custom renderer for orderStatus here to display colored Chips!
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
                    defaultUnfold={true} 
                />

                {/* 2. CTA Section */}
                <CTASection 
                    buttons={ORDER_ACTIONS} 
                    message={SPECIAL_ORDERS_ALERT} 
                />

                {/* 3. Custom Table Section */}
                <Grid sx={{ width: "100%", minWidth: 0 }}>
                    <CustomTable<OrderData>
                    columns={TABLE_COLUMNS}
                    data={MOCK_ORDERS}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    totalCount={MOCK_ORDERS.length}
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