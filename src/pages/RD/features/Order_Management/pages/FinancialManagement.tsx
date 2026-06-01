// src/pages/RD/features/Order_Management/pages/FinancialManagement.tsx

import { useState } from "react";
import { 
  Box, Grid, Paper, Typography, Link, Dialog, 
  DialogTitle, DialogContent, IconButton 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig, type CTAMessageConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";

// --- 1. Mock Data (Main Table) ---
const MOCK_BRANCHES = ["All", "Agra", "Ahmedabad", "Hyderabad", "Head Office", "Chennai", "Nagpur"];

const MOCK_TABLE_DATA = [
  {
    id: 237022,
    rdId: "600828",
    rdName: "likai test customer",
    branch: "Hyderabad",
    creditDays: 0,
    creditLimit: "0.00",
    outstanding: "-682123.00",
    creditReserved: "836113017.00",
    processingPayment: "0.00",
    overduePercent: "-110.13",
    balance: "682123.00",
    level1: "0.00",
    level2: "0.00",
    level3: "0.00",
    level4: "-110.13",
  },
  {
    id: 237023,
    rdId: "666539",
    rdName: "Carrie Enterprise DEV Test TEST3",
    branch: "Head Office",
    creditDays: 7,
    creditLimit: "0.00",
    outstanding: "10181266.00",
    creditReserved: "57620638.00",
    processingPayment: "2062100.00",
    overduePercent: "180.50",
    balance: "-8119166.00",
    level1: "0.00",
    level2: "0.00",
    level3: "0.00",
    level4: "180.50",
  },
  {
    id: 237030,
    rdId: "600019",
    rdName: "test121123",
    branch: "Chennai",
    creditDays: 30,
    creditLimit: "10000.00",
    outstanding: "86963915.00",
    creditReserved: "91476342.90",
    processingPayment: "0.00",
    overduePercent: "113.05",
    balance: "-86953915.00",
    level1: "0.00",
    level2: "0.00",
    level3: "0.00",
    level4: "113.05",
  },
  {
    id: 237031,
    rdId: "602729",
    rdName: "ACR Infrastructure Solution- DAKUBO test",
    branch: "Nagpur",
    creditDays: 14,
    creditLimit: "60000000.00",
    outstanding: "-8510804.00",
    creditReserved: "346539134.99",
    processingPayment: "2208868.00",
    overduePercent: "-200.87",
    balance: "70719672.00",
    level1: "-0.18",
    level2: "0.00",
    level3: "0.00",
    level4: "-200.69",
  }
];

// --- 2. Mock Data (Modal Detail Table) ---
const MODAL_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "billingDoc", label: "Billing Doc", minWidth: 120 },
  { id: "assignment", label: "Assignment", minWidth: 120 },
  { id: "billingDate", label: "Billing Date", minWidth: 120 },
  { id: "dueDate", label: "Due Date", minWidth: 120 },
  { id: "overdue", label: "Overdue", minWidth: 100 },
  { id: "poNum", label: "PO#", minWidth: 120 },
  { id: "outstandingAmt", label: "Outstanding AMT", minWidth: 140 },
  { id: "paymentTerm", label: "Payment Term", minWidth: 120 },
];

const MOCK_MODAL_DATA = [
  { id: "doc-1", billingDoc: "BD-99120", assignment: "ASG-001", billingDate: "2026-04-10", dueDate: "2026-05-10", overdue: "16 Days", poNum: "PO-441", outstandingAmt: "5,000.00", paymentTerm: "Net 30" },
  { id: "doc-2", billingDoc: "BD-99121", assignment: "ASG-002", billingDate: "2026-04-12", dueDate: "2026-05-12", overdue: "14 Days", poNum: "PO-442", outstandingAmt: "2,123.00", paymentTerm: "Net 30" },
];

// --- 3. Main Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "rdId", label: "RD ID", minWidth: 120 },
  { id: "rdName", label: "RD Name", minWidth: 200, truncateText: true },
  { id: "branch", label: "Branch", minWidth: 120 },
  { id: "creditDays", label: "Credit Days", minWidth: 120 },
  { id: "creditLimit", label: "Credit Limit", minWidth: 140 },
  { id: "outstanding", label: "Outstanding", minWidth: 140 },
  { id: "creditReserved", label: "Credit Reserved Amount", minWidth: 200 },
  { id: "processingPayment", label: "Processing Payment", minWidth: 170 },
  { id: "overduePercent", label: "Overdue(%)", minWidth: 120 },
  { id: "balance", label: "Balance", minWidth: 140 },
  { id: "level1", label: "1-30(%)", minWidth: 100 },
  { id: "level2", label: "31-60(%)", minWidth: 100 },
  { id: "level3", label: "61-90(%)", minWidth: 100 },
  { id: "level4", label: "≥91(%)", minWidth: 100 },
];

export default function FinancialManagement() {
  // --- State: Search ---
  const [form, setForm] = useState<Record<string, unknown>>({
    rdId: "",
    rdName: "",
    branch: ["All"], 
  });

  // --- State: Main Table ---
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- State: Detail Modal ---
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  // --- Modal Pagination State ---
  const [modalPage, setModalPage] = useState(0);
  const [modalRowsPerPage, setModalRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    const filtered = MOCK_TABLE_DATA.filter((item) => {
      const matchId = form.rdId ? item.rdId.includes(form.rdId as string) : true;
      const matchName = form.rdName ? item.rdName.toLowerCase().includes((form.rdName as string).toLowerCase()) : true;
      
      const branchArr = form.branch as string[];
      const matchBranch = branchArr && branchArr.length > 0 ? branchArr.includes(item.branch) : true;

      return matchId && matchName && matchBranch;
    });

    setTableData(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({ rdId: "", rdName: "", branch: ["All"] });
    setTableData(MOCK_TABLE_DATA);
    setPage(0);
  };

  // Opens the modal and dynamically sets the title based on the column clicked
  const handleCellClick = (colLabel: string) => {
    setModalTitle(`Document - ${colLabel}`);
    setModalPage(0); // <-- Reset modal pagination to page 1 on open
    setModalOpen(true);
  };

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "rdId", label: "RD ID", type: "text" },
    { name: "rdName", label: "RD Name", type: "text" },
    { name: "branch", label: "Branch", type: "multiselect", options: MOCK_BRANCHES },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Financial Summary", 
      variant: "contained", 
      onClick: () => console.log("Financial Summary clicked") 
    },
  ];

  const FINANCIAL_MESSAGE: CTAMessageConfig = {
    type: "info",
    msg: "Data Update at 23:59:59,7th Jan,2025",
    tooltip: (
      <Box sx={{ px: 1, py: 0.5 }}>
        <Typography variant="body2" sx={{ mb: 0.5 }}>
          1. RMA fees and HCSA training fees are not included
        </Typography>
        <Typography variant="body2">
          2. All amount mentioned in this report are GST included
        </Typography>
      </Box>
    ),
  };

  // --- Custom Renderers for Clickable Columns ---
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const customRenderers: Record<string, (row: any) => React.ReactNode> = {};
  
  // List of column IDs that should trigger the modal
  const clickableColumnIds = ["outstanding", "processingPayment", "overduePercent", "level1", "level2", "level3", "level4"];
  
  clickableColumnIds.forEach((colId) => {
    const columnLabel = TABLE_COLUMNS.find(c => c.id === colId)?.label || colId;
    
    // Assign a rendering function for each of these columns
    customRenderers[colId] = (row) => (
      <Link 
        component="button" 
        variant="body2" 
        onClick={() => handleCellClick(columnLabel as string)}
        sx={{ 
          textDecoration: "none", 
          color: "#1677ff", 
          fontWeight: 500,
          "&:hover": { textDecoration: "underline" } 
        }}
      >
        {row[colId]}
      </Link>
    );
  });

  const displayedRows = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // --- Slice the modal data ---
  const displayedModalRows = MOCK_MODAL_DATA.slice(
    modalPage * modalRowsPerPage, 
    modalPage * modalRowsPerPage + modalRowsPerPage
  );

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            advancedFields={[]}
            hasFoldButton={false}
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} message={FINANCIAL_MESSAGE} />

          {/* 3. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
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
              customRenderers={customRenderers} // <-- Attach the custom renderers here
              selectable={false}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* --- Detail Modal --- */}
      <Dialog 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        maxWidth="lg" 
        fullWidth
      >
        <DialogTitle 
          sx={{ 
            m: 0, p: 2, px: 3, 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            borderBottom: '1px solid #eee' 
          }}
        >
          <Typography variant="subtitle1" fontWeight={600}>
            {modalTitle}
          </Typography>
          <IconButton onClick={() => setModalOpen(false)} size="small" sx={{ color: '#999' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ mt: 3, p: 3 }}>
          <CustomTable
            columns={MODAL_TABLE_COLUMNS}
            data={displayedModalRows} // <-- Use the sliced array
            page={modalPage}          // <-- Use modal page state
            rowsPerPage={modalRowsPerPage} // <-- Use modal rows per page state
            totalCount={MOCK_MODAL_DATA.length}
            onPageChange={setModalPage} // <-- Real handler
            onRowsPerPageChange={(e) => {
              setModalRowsPerPage(Number(e.target.value));
              setModalPage(0);
            }} // <-- Real handler
            getRowId={(row) => row.id}
            selectable={false}
            tableBgColor="#f2f2f25f"
            // Note: Removed showPagination={false} so the pagination controls render!
          />
        </DialogContent>
      </Dialog>
      
    </Box>
  );
}