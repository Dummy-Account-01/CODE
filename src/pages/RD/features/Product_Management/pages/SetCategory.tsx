// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState } from "react";
import { Box, Paper, Grid, Typography, Button } from "@mui/material";
import { Download, InfoIcon } from "@/assets/assets"
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import type { DeleteAccountData, TableColumnConfig } from "@/types/types";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const Price_Management_COLUMNS: TableColumnConfig[] = [
  { id: "Material Code", label: "Material Code", minWidth:200 },
  { id: "Picture", label: "Picture", minWidth: 100 },
  { id: "Product Name", label: "Product Name", minWidth: 200 },
];



// ------------------------------------------ Main Component ------------------------------------------
export default function SetCategory() {
  // State for Table Data
  const [recordsData] = useState<DeleteAccountData[]>([]);
//   const originalRecordsData = useRef([]);

  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  // State for Search Form (Using the strictly typed strings we fixed earlier!)
 

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = recordsData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );




  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Batch Upload Product", 
      variant: "outlined", 
      disabled: false, 
      onClick: () => console.log("Delete clicked") 
    }, 
    { 
      label: "Get info From SAP", 
      variant: "outlined", 
      disabled: false, 
      onClick: () => console.log("Delete clicked") 
    }, 
    { 
      label: "Download Product List", 
      variant: "outlined", 
      disabled: false, 
      startIcon:<Download/>,
      onClick: () => console.log("Delete clicked") 
    }, 
  ];


  return (
//   <Grid container spacing={2}>

       <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: 1, border: '1px solid #E0E0E0', m: 2 }}>
        <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>

          <Grid container direction="column" spacing={2}>

            {/* CTA Buttons */}
            <CTASection buttons={CTA_BUTTONS} />

            {/* Info Banner */}
            <Grid sx={{ width: "100%", pt: "0 !important" }}>
              <Box
                sx={{
                  bgcolor: "#e6f4ff",
                  border: "1px solid #91caff",
                  borderRadius: 1,
                  py: 1,
                  px: 2,
                  mb: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1
                }}
              >
                <InfoIcon sx={{ color: "#1890ff", fontSize: 20 }} />

                <Typography variant="body2" sx={{ color: "#333" }}>
                  Has chosen{" "}
                  <span
                    style={{
                      color: "#1890ff",
                      fontWeight: 600
                    }}
                  >
                    {selectedIds.length}
                  </span>{" "}
                  items
                </Typography>

                <Button
                  variant="text"
                  size="small"
                  onClick={() => setSelectedIds([])}
                  sx={{
                    textTransform: "none",
                    minWidth: "auto",
                    p: 0,
                    ml: 1,
                    color: "#1890ff",
                    fontWeight: 500
                  }}
                >
                  Clear
                </Button>
              </Box>
            </Grid>

            {/* Table */}
            <Grid sx={{ width: "100%", minWidth: 0 }}>
              <CustomTable<DeleteAccountData>
                columns={Price_Management_COLUMNS}
                data={displayedRows}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={recordsData.length}
                onPageChange={(newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                getRowId={(row) => row.id}
                expandable={false}
                selectable
                selected={selectedIds}
                onSelectionChange={setSelectedIds}
              />
            </Grid>

          </Grid>

        </Paper>
      </Box>
  
);
}