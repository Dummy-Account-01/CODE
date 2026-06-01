// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState, useRef } from "react";
import { Box, Paper, Grid, Typography, Button } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";    

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import type { DeleteAccountData, TableColumnConfig } from "@/types/types";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const DELETE_ACCOUNT_COLUMNS: TableColumnConfig[] = [
  { id: "prmId", label: "PRM ID", minWidth: 120 },
  { id: "email", label: "Email", minWidth: 200 },
  { id: "company", label: "Company", minWidth: 200 },
  { id: "source", label: "Source", minWidth: 120 },
  { id: "submitDate", label: "Submit Date", minWidth: 150 },
  { id: "country", label: "Country", minWidth: 120 },
  { id: "submitDeal", label: "Submit Deal", minWidth: 150 },
  { id: "status", label: "Status", minWidth: 120 },
];

const MOCK_DELETE_RECORDS: DeleteAccountData[] = [
  { id: 1, prmId: "PRM-5001", email: "user1@techcorp.in", company: "TechCorp India", source: "Portal", submitDate: "2026-03-01", country: "India", submitDeal: "Deal-001", status: "Pending" },
  { id: 2, prmId: "PRM-5002", email: "admin@globalsol.com", company: "Global Solutions", source: "App", submitDate: "2026-03-02", country: "India", submitDeal: "Deal-002", status: "Reviewed" },
  { id: 3, prmId: "PRM-5003", email: "info@lankanet.lk", company: "Lanka Networks", source: "Portal", submitDate: "2026-03-03", country: "Sri Lanka", submitDeal: "Deal-003", status: "Pending" },
  { id: 4, prmId: "PRM-5004", email: "contact@nepalint.np", company: "Nepal Integrators", source: "System", submitDate: "2026-03-04", country: "Nepal", submitDeal: "-", status: "Deleted" },
];

const COUNTRY_OPTIONS = ["Bangladesh", "India", "Nepal", "Sri Lanka"];
const STATUS_OPTIONS = ["Pending", "Reviewed", "Deleted", "Reversed"];
const SOURCE_OPTIONS = ["Portal", "App", "System"];

// ------------------------------------------ Main Component ------------------------------------------
export default function DeleteAccount() {
  // State for Table Data
  const [recordsData, setRecordsData] = useState<DeleteAccountData[]>(MOCK_DELETE_RECORDS);
  const originalRecordsData = useRef(MOCK_DELETE_RECORDS);

  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  // State for Search Form (Using the strictly typed strings we fixed earlier!)
  const [form, setForm] = useState<Record<string, string>>({
    prmId: "", email: "", submitDate: "", country: "", status: "", source: "",
  });

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = recordsData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // --- Handlers ---
  const handleSearch = () => {
    const filtered = originalRecordsData.current.filter((record) => {
      if (form.prmId && !record.prmId.toLowerCase().includes(form.prmId.toLowerCase())) return false;
      if (form.email && !record.email.toLowerCase().includes(form.email.toLowerCase())) return false;
      if (form.country && record.country !== form.country) return false;
      if (form.status && record.status !== form.status) return false;
      if (form.source && record.source !== form.source) return false;
      // Note: Date filtering logic would go here
      return true;
    });

    setRecordsData(filtered);
    setPage(0);
    setSelectedIds([]); // Clear selection on search
  };

  const handleReset = () => {
    setForm({ prmId: "", email: "", submitDate: "", country: "", status: "", source: "" });
    setRecordsData(originalRecordsData.current);
    setPage(0);
    setSelectedIds([]); // Clear selection on reset
  };

  // --- Configurations for Lego Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "prmId", label: "PRM ID", type: "text" },
    { name: "email", label: "Email", type: "text" },
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "submitDate", label: "Submit Date", type: "dateRange" },
    { name: "country", label: "Country", type: "select", options: COUNTRY_OPTIONS },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "source", label: "Source", type: "select", options: SOURCE_OPTIONS },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Delete And Send Email", 
      variant: "contained", 
      disabled: true, 
      onClick: () => console.log("Delete clicked") 
    },
    { 
      label: "Reversed", 
      variant: "outlined", 
      disabled: true, 
      onClick: () => console.log("Reversed clicked") 
    },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 1. Search Section (With Advanced Fields) */}
          <SearchSection 
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true} // Enable folding for the 4 advanced fields!
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* Blue Info Banner */}
          <Grid sx={{ width: "100%", pt: "0 !important" }}>
            <Box sx={{
              bgcolor: "#e6f4ff", border: "1px solid #91caff", borderRadius: 1, py: 1, px: 2, mb: 1,
              display: "flex", alignItems: "center", gap: 1
            }}>
              <InfoIcon sx={{ color: "#1890ff", fontSize: 20 }} />
              <Typography variant="body2" sx={{ color: "#333" }}>
                Has chosen <span style={{ color: "#1890ff", fontWeight: 600 }}>{selectedIds.length}</span> items
              </Typography>
              <Button 
                variant="text" size="small" 
                onClick={() => setSelectedIds([])} 
                sx={{ textTransform: "none", minWidth: "auto", p: 0, ml: 1, color: "#1890ff", fontWeight: 500 }}
              >
                Clear
              </Button>
            </Box>
          </Grid>

          {/* 3. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<DeleteAccountData>
              columns={DELETE_ACCOUNT_COLUMNS}
              data={displayedRows}
              page={page} rowsPerPage={rowsPerPage} totalCount={recordsData.length}
              onPageChange={(newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
              getRowId={(row) => row.id}
              expandable={false}
              
              // Pass selection configuration to your CustomTable
              selectable={true} 
              selected={selectedIds}
              onSelectionChange={setSelectedIds}
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}