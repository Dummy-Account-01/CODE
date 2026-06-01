// src/pages/RD/features/Report/pages/SellInAmount.tsx

import { useState } from "react";
import { 
  Box, Grid, Paper, Link, Dialog, 
  DialogTitle, DialogContent, IconButton, Typography 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";

import SellInInfoPanel from "../components/SellInInfoPanel";

// --- 1. Mock Data (Main Table) ---
const MOCK_TRANSACTION_TYPES = ["Credit", "Debit", "Adjustment", "Rebate"];
const MOCK_STATES = ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Gujarat"];
const MOCK_BRANCHES = ["Agra", "Ahmedabad", "Hyderabad", "Head Office", "Chennai", "Nagpur"];
const MOCK_ATTRIBUTES = ["Standard", "Premium", "VIP"];

const MOCK_TABLE_DATA = [
  {
    id: "SIA-001",
    date: "2026-05-20",
    rdId: "600828",
    branch: "Hyderabad",
    state: "Telangana",
    attribute: "Premium",
    companyName: "TechCorp India Ltd",
    changeAmount: "₹ 45,000.00",
    amtChangeLog: "₹ 100,000 -> ₹ 145,000",
    ineligibleSellOutAmt: "₹ 2,500.00",
    details: "Q2 Volume Target Met",
    type: "Rebate",
    transactionNumber: "TRX-991823"
  },
  {
    id: "SIA-002",
    date: "2026-05-21",
    rdId: "666539",
    branch: "Head Office",
    state: "Maharashtra",
    attribute: "Standard",
    companyName: "Global Solutions Pvt",
    changeAmount: "-₹ 12,500.00",
    amtChangeLog: "₹ 50,000 -> ₹ 37,500",
    ineligibleSellOutAmt: "₹ 0.00",
    details: "Clawback for returned items",
    type: "Adjustment",
    transactionNumber: "TRX-991824"
  },
];

// --- 2. Mock Data (Modal Detail Table) ---
const MODAL_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "item", label: "Item", minWidth: 80 },
  { id: "productCode", label: "Product Code", minWidth: 130 },
  { id: "productName", label: "Product Name", minWidth: 200, truncateText: true },
  { id: "mopPrice", label: "MOP Price", minWidth: 120 },
  { id: "quantity", label: "Quantity", minWidth: 100 },
  { id: "totalMopAmt", label: "Total MOP AMT", minWidth: 140 },
  { id: "invoiceTotalAmt", label: "Invoice Total AMT", minWidth: 140 },
];

const MOCK_MODAL_DATA = [
  { id: "mod-1", item: "1", productCode: "PRD-A01", productName: "Hikvision Dome Camera 2MP", mopPrice: "₹ 1,500.00", quantity: "10", totalMopAmt: "₹ 15,000.00", invoiceTotalAmt: "₹ 17,700.00" },
  { id: "mod-2", item: "2", productCode: "PRD-B05", productName: "Hikvision NVR 8-Channel", mopPrice: "₹ 5,000.00", quantity: "2", totalMopAmt: "₹ 10,000.00", invoiceTotalAmt: "₹ 11,800.00" },
  { id: "mod-3", item: "3", productCode: "PRD-C12", productName: "Ethernet Cable Cat6 305m", mopPrice: "₹ 4,500.00", quantity: "5", totalMopAmt: "₹ 22,500.00", invoiceTotalAmt: "₹ 26,550.00" },
];

// --- 3. Main Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "date", label: "Date", minWidth: 120 },
  { id: "rdId", label: "RD ID", minWidth: 120 },
  { id: "branch", label: "Branch", minWidth: 130 },
  { id: "state", label: "State", minWidth: 140 },
  { id: "attribute", label: "Attribute", minWidth: 120 },
  { id: "companyName", label: "Company Name", minWidth: 180, truncateText: true },
  { id: "changeAmount", label: "Change Amount", minWidth: 150 },
  { id: "amtChangeLog", label: "AMT Change Log", minWidth: 180 },
  { id: "ineligibleSellOutAmt", label: "Ineligible Sell-out AMT", minWidth: 180 },
  { id: "details", label: "Details", minWidth: 180, truncateText: true },
  { id: "type", label: "Type", minWidth: 120 },
  { id: "transactionNumber", label: "Transaction Number", minWidth: 160 },
];

export default function SellInAmount() {
  // --- State: Search ---
  const [form, setForm] = useState<Record<string, unknown>>({
    transactionNumber: "",
    transactionType: "",
    transactionDetails: "",
    rdId: "",
    state: "",
    date: "",
    companyName: "",
    branch: [], 
    attribute: "",
  });

  // --- State: Main Table ---
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- State: Detail Modal ---
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  // --- Handlers ---
  const handleSearch = () => {
    const filtered = MOCK_TABLE_DATA.filter((item) => {
      const matchTrxNo = form.transactionNumber 
        ? item.transactionNumber.toLowerCase().includes((form.transactionNumber as string).toLowerCase()) 
        : true;
      const matchRdId = form.rdId ? item.rdId.includes(form.rdId as string) : true;
      const matchCompany = form.companyName 
        ? item.companyName.toLowerCase().includes((form.companyName as string).toLowerCase()) 
        : true;
      
      const branchArr = form.branch as string[];
      const matchBranch = branchArr && branchArr.length > 0 ? branchArr.includes(item.branch) : true;

      return matchTrxNo && matchRdId && matchCompany && matchBranch;
    });

    setTableData(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({
      transactionNumber: "",
      transactionType: "",
      transactionDetails: "",
      rdId: "",
      state: "",
      date: "",
      companyName: "",
      branch: [],
      attribute: "",
    });
    setTableData(MOCK_TABLE_DATA);
    setPage(0);
  };

  const handleExport = () => {
    console.log("Exporting data...", form);
  };

  // Opens the modal and resets its pagination
  const handleTrxClick = (trxNo: string) => {
    setModalTitle(`Transaction Details - ${trxNo}`);
    setModalOpen(true);
  };

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "transactionNumber", label: "Transaction Number", type: "text" },
    { name: "transactionType", label: "Transaction Type", type: "select", options: MOCK_TRANSACTION_TYPES },
    { name: "transactionDetails", label: "Transaction Details", type: "text" },
    { name: "rdId", label: "RD ID", type: "text" },
    { name: "state", label: "State", type: "select", options: MOCK_STATES },
    { name: "date", label: "Date", type: "dateRange" },
    { name: "companyName", label: "Company Name", type: "text" },
    { name: "branch", label: "Branch", type: "multiselect", options: MOCK_BRANCHES },
    { name: "attribute", label: "Attribute", type: "select", options: MOCK_ATTRIBUTES },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Export", 
      variant: "contained", 
      onClick: handleExport 
    },
  ];

  // --- Custom Renderers ---
  const customRenderers = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    transactionNumber: (row: any) => (
      <Link 
        component="button" 
        variant="body2" 
        onClick={() => handleTrxClick(row.transactionNumber)}
        sx={{ 
          textDecoration: "none", 
          color: "#1677ff", 
          fontWeight: 500,
          "&:hover": { textDecoration: "underline" } 
        }}
      >
        {row.transactionNumber}
      </Link>
    ),
  };

  // Pagination slicing
  const displayedRows = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>

        {/* --- Information Panel --- */}
        <SellInInfoPanel />

        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            advancedFields={[]}
            hasFoldButton={false} 
            defaultUnfold={true}  
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* 3. Table Section */}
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
              customRenderers={customRenderers} // <-- Attach custom renderers here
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
            data={MOCK_MODAL_DATA}
            page={0}               // <-- Dummy value
            rowsPerPage={10}       // <-- Dummy value
            totalCount={MOCK_MODAL_DATA.length}
            onPageChange={() => {}}          // <-- Dummy handler
            onRowsPerPageChange={() => {}}   // <-- Dummy handler
            getRowId={(row) => row.id}
            selectable={false}
            showPagination={false} // <-- Hides the pagination UI
            tableBgColor="#f2f2f25f"
          />
        </DialogContent>
      </Dialog>

    </Box>
  );
}