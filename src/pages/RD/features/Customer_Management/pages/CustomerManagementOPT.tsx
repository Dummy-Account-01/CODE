// src/pages/RD_Pages/Customer_Management/CustomerManagementOPT.tsx

import { useState } from "react";
import { Box, Paper, Grid } from "@mui/material";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import YesNoSwitch from "@/components/YesNoSwitch";

import AddCustomerModal from "../components/AddCustomerModal";
import type { TableColumnConfig } from "@/types/types";

// ------------------------------------------ Types & Interfaces ------------------------------------------
interface CustomerOptData extends Record<string, unknown> {
  id: string | number;
  companyId: string;
  sapId: string;
  companyName: string;
  userGroup: string;
  createDate: string;
  type: string;
  active: "Yes" | "No"; // Keeps it strictly typed
}

// ------------------------------------------ Mock Data & Constants ------------------------------------------
const OPT_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "companyId", label: "Company ID", minWidth: 150 },
  { id: "sapId", label: "SAP ID", minWidth: 120 },
  { id: "companyName", label: "Company Name", minWidth: 200 },
  { id: "userGroup", label: "User Group", minWidth: 150 },
  { id: "createDate", label: "Create Date", minWidth: 150 },
  { id: "type", label: "Type", minWidth: 120 },
  { id: "active", label: "Active", minWidth: 100 },
  { id: "operation", label: "Operation", minWidth: 250, align: "center" },
];

const MOCK_OPT_DATA: CustomerOptData[] = [
  { id: 1, companyId: "CID-10045", sapId: "SAP-8922", companyName: "TechCorp India", userGroup: "Distributor", createDate: "2026-01-15", type: "B2B", active: "Yes" },
  { id: 2, companyId: "CID-10046", sapId: "SAP-7731", companyName: "Global Solutions", userGroup: "OEM", createDate: "2026-01-20", type: "Direct", active: "Yes" },
  { id: 3, companyId: "CID-10047", sapId: "SAP-9910", companyName: "Lanka Networks", userGroup: "Consultant", createDate: "2026-02-05", type: "B2B", active: "No" },
  { id: 4, companyId: "CID-10048", sapId: "SAP-5542", companyName: "Nepal Integrators", userGroup: "Distributor", createDate: "2026-02-18", type: "Partner", active: "Yes" },
  { id: 5, companyId: "CID-10049", sapId: "SAP-1123", companyName: "Future Tech Bangladesh", userGroup: "DPP", createDate: "2026-03-01", type: "B2B", active: "Yes" },
];

// ------------------------------------------ Main Component ------------------------------------------
export default function CustomerManagementOPT() {
  // State for Table Data
  const [tableData, setTableData] = useState<CustomerOptData[]>(MOCK_OPT_DATA);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = tableData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // --- Handlers ---
  const handleCtaClick = (action: string) => {
    console.log(`Triggered CTA Action: ${action}`);
    // Future API or routing logic goes here
  };

  const handleOperationClick = (action: string, row: CustomerOptData) => {
    console.log(`Triggered ${action} for Company ID: ${row.companyId}`);
    // Future API, modal, or routing logic goes here
  };

  // --- Configurations for Lego Blocks ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    { label: "Add Customer", variant: "contained", onClick: () => setIsAddModalOpen(true) },
    { label: "Export", variant: "outlined", onClick: () => handleCtaClick("Export") },
    { label: "Batch Set B2B Info", variant: "outlined", onClick: () => handleCtaClick("Batch Set B2B Info") },
    { label: "Batch Set Template", variant: "outlined", onClick: () => handleCtaClick("Batch Set Template") },
  ];

  const tableRenderers = {
    active: (row: CustomerOptData) => (
      <YesNoSwitch
        checked={row.active === "Yes"}
        onChange={(e) => {
          const newValue = e.target.checked ? "Yes" : "No";
          console.log(`Updating active status to ${newValue} for Company ID: ${row.companyId}`);
          
          // Update the local state so the switch actually animates and changes
          setTableData((prev) => 
            prev.map((item) => 
              item.id === row.id ? { ...item, active: newValue } : item
            )
          );
          // Future: Add API call here to update backend
        }}
      />
    ),
    operation: (row: CustomerOptData) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick("Set Info", row)}>
          Set Info
        </OperationButton>
        <OperationButton onClick={() => handleOperationClick("Detail", row)}>
          Detail
        </OperationButton>
        <OperationButton onClick={() => handleOperationClick("Log", row)}>
          Log
        </OperationButton>
      </Box>
    )
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
            <Grid container direction="column" spacing={3}>

            {/* 1. CTA Section (No Search Section above it!) */}
            <Grid sx={{ width: "100%" }}>
                <CTASection buttons={CTA_BUTTONS} />
            </Grid>

            {/* 2. Table Section */}
            <Grid sx={{ width: "100%", minWidth: 0 }}>
                <CustomTable<CustomerOptData>
                columns={OPT_TABLE_COLUMNS}
                data={displayedRows}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={tableData.length}
                onPageChange={(newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(0);
                }}
                getRowId={(row) => row.id}
                customRenderers={tableRenderers}
                expandable={false} 
                />
            </Grid>

            </Grid>
        </Paper>
            
        <AddCustomerModal 
            open={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onProceed={(sapId) => {
            console.log("Proceeding to fetch data for Prama SAP ID:", sapId);
            // Future: Call API to fetch SAP data, then auto-fill a form or update the table
            }}
        />

    </Box>
  );
}