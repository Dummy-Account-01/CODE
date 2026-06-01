// src/pages/RD/features/General_Management/pages/HelpCenter.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Grid } from "@mui/material";
import { Add } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- Types ---
interface HelpCenterData extends Record<string, unknown> {
  id: string | number;
  helpTitle: string;
  sequenceNumber: number;
  superHelpTitle: string;
}

// --- Constants ---
const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "helpTitle", label: "Help Title", type: "text" },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "helpTitle", label: "Help Title", minWidth: 200 },
  { id: "sequenceNumber", label: "Sequence Number", minWidth: 150 },
  { id: "superHelpTitle", label: "Super Help Title", minWidth: 200 },
  { id: "operation", label: "Operation", minWidth: 150, align: "center" },
];

// --- Dummy Data ---
const dummyData: HelpCenterData[] = [
  {
    id: 1,
    helpTitle: "How to reset password?",
    sequenceNumber: 10,
    superHelpTitle: "Account Management",
  },
  {
    id: 2,
    helpTitle: "Creating a new transaction",
    sequenceNumber: 20,
    superHelpTitle: "Transactions",
  },
];

export default function HelpCenter() {
  const navigate = useNavigate();

  // Search State
  const [searchInput, setSearchInput] = useState({
    helpTitle: "",
  });

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    console.log("Searching with:", searchInput);
    setPage(0);
  };

  const handleReset = () => {
    setSearchInput({
      helpTitle: "",
    });
    setPage(0);
  };

  const handleOperationClick = (action: string, row: HelpCenterData) => {
    if (action === "Edit") {
      navigate(`/baseData/helpCenterEdit?id=${row.id}`); 
    } else if (action === "Delete") {
      console.log(`Delete clicked for: ${row.helpTitle}`);
    }
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        navigate("/baseData/helpCenterEdit");
      },
    },
  ];

  const tableRenderers = {
    operation: (row: HelpCenterData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* Search Section */}
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            values={searchInput}
            onChange={(name, value) => setSearchInput((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
            layoutColumns={3}
          />

          {/* Action Buttons */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* Data Table */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<HelpCenterData>
              columns={TABLE_COLUMNS}
              data={dummyData}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={dummyData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              selectable={false}
              expandable={false}
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}