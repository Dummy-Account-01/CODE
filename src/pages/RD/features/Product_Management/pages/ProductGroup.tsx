// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState } from "react";
import { Box, Paper, Grid, } from "@mui/material";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { Add } from "@mui/icons-material";
import type { DeleteAccountData, TableColumnConfig } from "@/types/types";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const DELETE_ACCOUNT_COLUMNS: TableColumnConfig[] = [
  { id: "Group ID", label: "Group ID", minWidth:100 },
  { id: "Group Name", label: "Group Name", minWidth: 100 },
  { id: "Actual Sales Ineligiblity", label: "Actual Sales Ineligiblity", minWidth: 200 },
  { id: "Product Range", label: "Product Range", minWidth: 200 },
  { id: "Special Order Availiability", label: "Special Order Availiability", minWidth: 200 },
  { id: "RD Dashboard", label: "RD Dashboard", minWidth: 200 },
  { id: "Point Task", label: "Point Task", minWidth: 200 },
  { id: "Product Tag", label: "Product Tag", minWidth: 200 },
  { id: "Create By", label: "Create By", minWidth: 200 },
  { id: "Create Date", label: "Create Date", minWidth: 200 },
  { id: "Operations", label: "Operations", minWidth: 200 },
];

// ------------------------------------------ Main Component ------------------------------------------
export default function ProductGroup() {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);



   const CTA_searchtree:CTAButtonConfig[] = [
    { 
      label: "New Group", 
      variant: "contained", 
      disabled: false, 
      startIcon:<Add/>,
      onClick: () => console.log("Delete clicked") 
    },
  ];

  return (

        <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: 1, border: '1px solid #E0E0E0', m: 2 }}>
          <Paper
            elevation={0}
            sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}
          >
            <Grid container direction="column" spacing={2}>

                 <CTASection buttons={CTA_searchtree} />
              {/* Table */}
              <Grid sx={{ width: "100%", minWidth: 0 }}>
                <CustomTable<DeleteAccountData>
                  columns={DELETE_ACCOUNT_COLUMNS}
                  data={[]}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  totalCount={10}
                  onPageChange={(newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(0);
                  }}
                  getRowId={(row) => row.id}
                  expandable={false}
                  selectable={false}
                  selected={selectedIds}
                  onSelectionChange={setSelectedIds}
                />
              </Grid>
            </Grid>
          </Paper>
      </Box>
  );
}