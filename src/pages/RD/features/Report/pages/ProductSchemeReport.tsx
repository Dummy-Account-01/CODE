// src/pages/RD/features/Report/pages/ProductSchemeReport.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- 1. Mock Data ---
const MOCK_BRANCHES = ["Agra", "Ahmedabad", "Hyderabad", "Head Office", "Chennai", "Nagpur"];

const MOCK_TABLE_DATA = [
  {
    id: "PSR-001",
    customerCode: "CUST-8812",
    customerName: "TechCorp India Ltd",
    promotionName: "Q2 Clearance Drive",
    discountGotGrpa: "₹ 15,000",
    gapQtyGrpa: "50",
    discountGotGrpb: "₹ 5,000",
    gapQtyGrpb: "100",
    orderQtyGrpa: "500",
    billedQtyGrpa: "450",
    pendingQtyGrpa: "50",
    orderQtyGrpb: "300",
    billedQtyGrpb: "200",
    pendingQtyGrpb: "100",
    startTime: "2026-04-01",
    endTime: "2026-06-30",
  },
  {
    id: "PSR-002",
    customerCode: "CUST-9923",
    customerName: "Global Solutions Pvt",
    promotionName: "Festival Mega Offer",
    discountGotGrpa: "₹ 45,000",
    gapQtyGrpa: "0",
    discountGotGrpb: "₹ 12,500",
    gapQtyGrpb: "25",
    orderQtyGrpa: "1200",
    billedQtyGrpa: "1200",
    pendingQtyGrpa: "0",
    orderQtyGrpb: "800",
    billedQtyGrpb: "775",
    pendingQtyGrpb: "25",
    startTime: "2026-05-01",
    endTime: "2026-05-31",
  },
];

// --- 2. Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "customerCode", label: "Customer Code", minWidth: 140 },
  { id: "customerName", label: "Customer Name", minWidth: 180, truncateText: true },
  { id: "promotionName", label: "Promotion Name", minWidth: 180, truncateText: true },
  { id: "discountGotGrpa", label: "Discount already got_GRPA", minWidth: 200 },
  { id: "gapQtyGrpa", label: "Gap qty_GRPA", minWidth: 140 },
  { id: "discountGotGrpb", label: "Discount already got_GRPB", minWidth: 200 },
  { id: "gapQtyGrpb", label: "Gap qty_GRPB", minWidth: 140 },
  { id: "orderQtyGrpa", label: "Order qty_GRPA", minWidth: 140 },
  { id: "billedQtyGrpa", label: "Billed qty_GRPA", minWidth: 140 },
  { id: "pendingQtyGrpa", label: "Pending qty_GRPA", minWidth: 160 },
  { id: "orderQtyGrpb", label: "Order qty_GRPB", minWidth: 140 },
  { id: "billedQtyGrpb", label: "Billed qty_GRPB", minWidth: 140 },
  { id: "pendingQtyGrpb", label: "Pending qty_GRPB", minWidth: 160 },
  { id: "startTime", label: "Start time", minWidth: 130 },
  { id: "endTime", label: "End time", minWidth: 130 },
  { id: "operation", label: "Operation", minWidth: 120, align: "center" },
];

export default function ProductSchemeReport() {
  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>({
    promotionName: "",
    period: "",
    customerCode: "",
    customerName: "",
    materialCode: "",
    materialName: "",
    region: "",
    state: "",
    branch: [],
  });

  // --- Table State ---
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    const filtered = MOCK_TABLE_DATA.filter((item) => {
      const matchPromo = form.promotionName 
        ? item.promotionName.toLowerCase().includes((form.promotionName as string).toLowerCase())
        : true;
      const matchCustCode = form.customerCode 
        ? item.customerCode.toLowerCase().includes((form.customerCode as string).toLowerCase())
        : true;
      const matchCustName = form.customerName 
        ? item.customerName.toLowerCase().includes((form.customerName as string).toLowerCase())
        : true;

      return matchPromo && matchCustCode && matchCustName;
    });

    setTableData(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({
      promotionName: "",
      period: "",
      customerCode: "",
      customerName: "",
      materialCode: "",
      materialName: "",
      region: "",
      state: "",
      branch: [],
    });
    setTableData(MOCK_TABLE_DATA);
    setPage(0);
  };

  // --- Layout Configurations ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "promotionName", label: "Promotion Name", type: "text" },
    { name: "period", label: "Period", type: "dateRange" },
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "customerCode", label: "Customer Code", type: "text" },
    { name: "customerName", label: "Customer Name", type: "text" },
    { name: "materialCode", label: "Material Code", type: "text" },
    { name: "materialName", label: "Material Name", type: "text" },
    { name: "region", label: "Region", type: "text" },
    { name: "state", label: "State", type: "text" },
    { name: "branch", label: "Branch", type: "multiselect", options: MOCK_BRANCHES },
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
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. Table Section */}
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
              freezeLast={1}
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}