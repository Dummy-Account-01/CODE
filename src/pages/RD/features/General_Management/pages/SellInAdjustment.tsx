// src/pages/RD/features/General_Management/pages/SellInAdjustment.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Grid, Menu, MenuItem } from "@mui/material";
import { Add } from "@mui/icons-material";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- Types ---
interface SellInAdjustmentData extends Record<string, unknown> {
  id: string | number;
  date: string;
  transactionId: string;
  status: string;
  type: string;
  numberOfRd: number;
  sellInAmount: number;
  createdBy: string;
  currentApprover: string;
}

// --- Constants ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "date", label: "Date", minWidth: 120 },
  { id: "transactionId", label: "Transaction ID", minWidth: 150 },
  { id: "status", label: "Status", minWidth: 120 },
  { id: "type", label: "Type", minWidth: 120 },
  { id: "numberOfRd", label: "Number of RD", minWidth: 125 },
  { id: "sellInAmount", label: "Sell-in Amount", minWidth: 150 },
  { id: "createdBy", label: "Create By", minWidth: 120 },
  { id: "currentApprover", label: "Current Approver", minWidth: 150 },
  { id: "operation", label: "Operation", minWidth: 150, align: "center" },
];

export default function SellInAdjustment() {
  
  const navigate = useNavigate(); 

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Dummy array until API is integrated
  const tableData: SellInAdjustmentData[] = [
    {
      id: 1,
      date: "2026-04-10",
      transactionId: "SIA-20260410-001",
      status: "Pending",
      type: "Rebate",
      numberOfRd: 4,
      sellInAmount: 45000.00,
      createdBy: "Ayush Prasad",
      currentApprover: "Wang Yifan",
    },
    {
      id: 2,
      date: "2026-04-12",
      transactionId: "SIA-20260412-089",
      status: "Approved",
      type: "Discount",
      numberOfRd: 12,
      sellInAmount: 125500.50,
      createdBy: "System Admin",
      currentApprover: "Auto-Approved",
    },
    {
      id: 3,
      date: "2026-04-14",
      transactionId: "SIA-20260414-042",
      status: "Rejected",
      type: "Gift Adjustment",
      numberOfRd: 1,
      sellInAmount: 5000.00,
      createdBy: "Ayush Prasad",
      currentApprover: "Li Wei",
    }
  ];
  const totalCount = tableData.length;

  // --- Handlers ---
  const handleOperationClick = (action: string, row: SellInAdjustmentData) => {
    if (action === "View") {
      console.log("View clicked for:", row.id);
      // Logic to open view modal
    } else if (action === "OA") {
      console.log("OA clicked for:", row.id);
      // Logic for OA operation
    }
  };

  // Navigation Handler for Dropdown Options
  const handleMenuClick = (type: "Increase" | "Decrease") => {
    setAnchorEl(null);
    navigate(`/baseData/sellinAdjustmentEdit?adjustType=${type}&viewType=add&oaApproveId=`);
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "New Transaction",
      variant: "contained",
      startIcon: <Add />,
      onClick: (event) => {
        setAnchorEl(event.currentTarget);
      },
    },
  ];

  const tableRenderers = {
    operation: (row: SellInAdjustmentData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("View", row)}>View</OperationButton>
        <OperationButton onClick={() => handleOperationClick("OA", row)}>OA</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* Action Buttons */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* Dropdown Menu attached to the CTA Button */}
          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            PaperProps={{
              sx: { width: 150, mt: 1 } 
            }}
          >
            <MenuItem onClick={() => handleMenuClick("Increase")}>Increase</MenuItem>
            <MenuItem onClick={() => handleMenuClick("Decrease")}>Decrease</MenuItem>
          </Menu>

          {/* Data Table */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<SellInAdjustmentData>
              columns={TABLE_COLUMNS}
              data={tableData}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={totalCount}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
            //   expandable={false}
            //   selectable={false}
            />
          </Grid>
          
        </Grid>
      </Paper>
    </Box>
  );
}