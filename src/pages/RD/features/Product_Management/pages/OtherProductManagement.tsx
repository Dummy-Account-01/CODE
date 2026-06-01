// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState, useRef } from "react";
import { Box, Paper, Grid, } from "@mui/material";
  

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import type { DeleteAccountData, TableColumnConfig } from "@/types/types";
import { producttype, productcat } from "@/utils/const";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const Price_Management_COLUMNS: TableColumnConfig[] = [
  { id: "Material Code", label: "Material Code", minWidth:150 },
  { id: "Product Name", label: "Product Name", minWidth:150 },
  { id: "Material Description", label: "Material Description", minWidth:150 },
  { id: "Product Type", label: "Product Type", minWidth:150 },
  { id: "Category L1", label: "Category L1", minWidth:150 },
  { id: "Category L2", label: "Category L2", minWidth:150 },
  { id: "Attribute", label: "Attribute", minWidth:150 },
  { id: "Product Line", label: "Product Line", minWidth:150 },
  { id: "Operation", label: "Operation", minWidth:150 },
];



// ------------------------------------------ Main Component ------------------------------------------
export default function OtherProductManagement() {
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
    { name: "Material Description", label: "Material Description", type: "text"},
    { name: "Product Type", label: "Product Type", type: "select" , options:producttype},
  
   
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
      { name: "Product Category", label: "Product Category", type: "select" , options:productcat},
  ]


  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "New Product", 
      variant: "contained", 
      disabled: false, 
      onClick: () => console.log("Delete clicked") 
    }, 
    { 
      label: "Download Product", 
      variant: "contained", 
      disabled: false, 
      onClick: () => console.log("Delete clicked") 
    }, 
  ];


  return (
  
    <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
       <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: 1, border: '1px solid #E0E0E0', m: 2 }}>
        <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>

          <Grid container direction="column" spacing={2}>

            {/* Search Section */}
            <SearchSection
              primaryFields={PRIMARY_SEARCH_FIELDS}
              advancedFields={ADVANCED_SEARCH_FIELDS}
              hasFoldButton={true}
              values={form}
              onChange={(name, value) =>
                setForm((prev) => ({ ...prev, [name]: value }))
              }
              onSearch={handleSearch}
              onReset={handleReset}
            />

            {/* CTA Buttons */}
            <CTASection buttons={CTA_BUTTONS} />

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
                selectable={false}
                selected={selectedIds}
                onSelectionChange={setSelectedIds}
              />
            </Grid>

          </Grid>

        </Paper>
      </Box>
    </Grid>
);
}