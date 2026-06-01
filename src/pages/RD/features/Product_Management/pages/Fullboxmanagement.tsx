// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState, useRef } from "react";
import { Box, Paper, Grid, Typography, Button } from "@mui/material";
import { Download, InfoIcon } from "@/assets/assets"
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree";
import { type DeleteAccountData, type TableColumnConfig } from "@/types/types";
import { Yes_No } from "@/utils/const";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const Price_Management_COLUMNS: TableColumnConfig[] = [
  { id: "Material Code", label: "Material Code", minWidth:200 },
  { id: "Picture", label: "Picture", minWidth: 100 },
  { id: "isinternation", label: "isinternation", minWidth: 200 },
  { id: "Product Name", label: "Product Name", minWidth: 200 },
  { id: "Mandatory Fullbox", label: "Mandatory Fullbox", minWidth: 200 },
  { id: "Full Box", label: "Full Box", minWidth: 200 },
  { id: "Material Code", label: "Material Code", minWidth: 200 },
  { id: "Operation", label: "Operation", minWidth: 200 },
];


// ------------------------------------------ Main Component ------------------------------------------
export default function Fullboxmanagement() {
  // State for Table Data
  const [recordsData, setRecordsData] = useState<DeleteAccountData[]>([]);
  const originalRecordsData = useRef([]);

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
    // const filtered = originalRecordsData.current.filter((record) => {
    //   if (form.prmId && !record.prmId.toLowerCase().includes(form.prmId.toLowerCase())) return false;
    //   if (form.email && !record.email.toLowerCase().includes(form.email.toLowerCase())) return false;
    //   if (form.country && record.country !== form.country) return false;
    //   if (form.status && record.status !== form.status) return false;
    //   if (form.source && record.source !== form.source) return false;
    //   // Note: Date filtering logic would go here
    //   return true;
    // });

    setRecordsData([]);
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
    { name: "Material Code", label: "Material Code", type: "text"},
    { name: "Product Name", label: "Price Group", type: "text" },
    { name: "isInternation", label: "isInternation", type: "select",options:Yes_No},
    { name: "Mandatory Fullbox", label: "User ID", type: "text" },
   
  ];


  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Batch Upload Fullbox for product and customer", 
      variant: "outlined", 
      disabled: false, 
      onClick: () => console.log("Delete clicked") 
    }, 
    { 
      label: "Download Fullbox and customer template", 
      variant: "outlined", 
      disabled: false, 
      startIcon:<Download/>,
      onClick: () => console.log("Delete clicked") 
    }, 
  ];

  const SIDEBAR_DATA: TreeItem[] = [
  {
    id: "prama",
    label: "Prama",
    children: [
      { id: "1", label: "585test",
        children:[
            {id:"1",label:"likai test2"}
        ]
       },
      { id: "2", label: "Andelibobo Andelibobo..." },
      { id: "3", label: "Prama-cate1" },
      { id: "4", label: "Network IP Camera" },
      { id: "5", label: "Webcam" }
    ]
  }
];

  return (
  <Grid container spacing={2}>

    {/* LEFT SIDEBAR */}
    <Grid size={{ xs: 12, md: 3, lg: 2.5 }}>
      <Paper
        elevation={0}
        sx={{
          height: "100%",
          p: 2,
          borderRadius: 1,
          background: "#fff",
          boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)"
        }}
      >
        <SidebarSearchTree data={SIDEBAR_DATA} isActiveSearch={true}/>
      </Paper>
    </Grid>


    {/* RIGHT MAIN CONTENT */}
    <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
      <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>

          <Grid container direction="column" spacing={2}>

            {/* Search Section */}
            <SearchSection
              primaryFields={PRIMARY_SEARCH_FIELDS}
              advancedFields={[]}
              hasFoldButton={false}
              values={form}
              onChange={(name, value) =>
                setForm((prev) => ({ ...prev, [name]: value }))
              }
              onSearch={handleSearch}
              onReset={handleReset}
            />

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
    </Grid>

  </Grid>
);
}