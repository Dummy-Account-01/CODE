// src/pages/RD/features/Promotion_Management/pages/PromotionManagement.tsx

import { useState, useRef } from "react";
import { Box, Paper, Grid } from "@mui/material";
import { 
  Add, Upload, Download, Assessment, PersonAdd, PersonRemove 
} from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import BatchUploadModal from "../components/BatchUploadModal";
import type { PromotionData, TableColumnConfig } from "@/types/types";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const PROMOTION_COLUMNS: TableColumnConfig[] = [
  { id: "promotionCode", label: "Promotion Code", minWidth: 140 },
  { id: "promotionName", label: "Promotion Name", minWidth: 160 },
  { id: "promotionType", label: "Promotion Type", minWidth: 140 },
  { id: "status", label: "Status", minWidth: 100 },
  { id: "createdDate", label: "Created Date", minWidth: 120 },
  { id: "startDate", label: "Start Date", minWidth: 120 },
  { id: "endDate", label: "End Date", minWidth: 120 },
  { id: "submitDate", label: "Submit Date", minWidth: 120 },
  { id: "createdUser", label: "Created User", minWidth: 120 },
  { id: "currentApprover", label: "Current Approver", minWidth: 140 },
  { id: "operation", label: "Operation", align: "center", minWidth: 120 },
];

const MOCK_PROMOTIONS: PromotionData[] = [
  { id: "promo_1", promotionCode: "PRM-2024-001", promotionName: "Diwali Special", promotionType: "Discount", status: "Active", createdDate: "2024-10-01", startDate: "2024-10-15", endDate: "2024-11-05", submitDate: "2024-10-02", createdUser: "zhengkun", currentApprover: "-" },
  { id: "promo_2", promotionCode: "PRM-2024-002", promotionName: "Q1 Clearance", promotionType: "Rebate", status: "Pending", createdDate: "2024-03-01", startDate: "2024-03-10", endDate: "2024-04-10", submitDate: "2024-03-02", createdUser: "admin", currentApprover: "Manager A" },
];

const STATUS_OPTIONS = ["Saved","Submitted & In Review","Approved & Not Started","Approved & Ongoing","Finished","OAError"];
const PROMO_TYPE_OPTIONS = ["Discount", "Rebate", "Gift", "Coupon"];

// ------------------------------------------ Main Component ------------------------------------------
export default function PromotionManagement() {
  // --- State ---
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [recordsData, setRecordsData] = useState<PromotionData[]>(MOCK_PROMOTIONS);
  const originalRecordsData = useRef(MOCK_PROMOTIONS);
  const [selectedRowIds, setSelectedRowIds] = useState<(string | number)[]>([]);

  const [form, setForm] = useState<Record<string, string>>({
    status: "", period: "", customerType: "", promotionCode: "", promotionName: "",
    customerId: "", customerName: "", materialCode: "", promotionType: "",
    district: "", region: "", branch: "", modificationStatus: ""
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = recordsData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // --- Handlers ---
  const handleSearch = () => {
    // Basic frontend filtering logic (expand as needed)
    const filtered = originalRecordsData.current.filter((record) => {
      if (form.status && record.status !== form.status) return false;
      if (form.promotionCode && !record.promotionCode.toLowerCase().includes(form.promotionCode.toLowerCase())) return false;
      if (form.promotionName && !record.promotionName.toLowerCase().includes(form.promotionName.toLowerCase())) return false;
      if (form.promotionType && record.promotionType !== form.promotionType) return false;
      return true;
    });
    setRecordsData(filtered);
    setPage(0);
    setSelectedRowIds([]); // Clear selection on search
  };

  const handleReset = () => {
    setForm({});
    setRecordsData(originalRecordsData.current);
    setPage(0);
    setSelectedRowIds([]);
  };

  const handleOperationClick = (action: string, row: PromotionData) => {
    console.log(`Action: ${action} on row:`, row);
  };

  // --- Configurations for Lego Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "period", label: "Period", type: "dateRange" },
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "customerType", label: "Customer Type", type: "select", options: ["B2B", "B2C"] },
    { name: "promotionCode", label: "Promotion Code", type: "text" },
    { name: "promotionName", label: "Promotion Name", type: "text" },
    { name: "customerId", label: "Customer ID", type: "text" },
    { name: "customerName", label: "Customer Name", type: "text" },
    { name: "materialCode", label: "Material Code", type: "text" },
    { name: "promotionType", label: "Promotion Type", type: "select", options: PROMO_TYPE_OPTIONS },
    { name: "district", label: "District", type: "text" },
    { name: "region", label: "Region", type: "text" },
    { name: "branch", label: "Branch", type: "text" },
    { name: "modificationStatus", label: "Modification Status", type: "select", options: ["Modified", "Unmodified"] },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { label: "Add", startIcon: <Add />, onClick: () => console.log("Add clicked") },
    { label: "Batch Upload Promotions", startIcon: <Upload />, variant: "outlined", onClick: () => setIsBatchModalOpen(true) },
    { label: "Promotions Download", startIcon: <Download />, variant: "outlined", onClick: () => console.log("Download") },
    { label: "Product Scheme Report", startIcon: <Assessment />, variant: "outlined", onClick: () => console.log("Report") },
    { label: "Add Customer", startIcon: <PersonAdd />, variant: "outlined", onClick: () => console.log("Add Customer") },
    { label: "Delete Customer", startIcon: <PersonRemove />, variant: "outlined", onClick: () => console.log("Delete Customer") },
  ];

  const tableRenderers = {
    operation: (row: PromotionData) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick("View", row)}>View</OperationButton>
        <OperationButton onClick={() => handleOperationClick("OA", row)}>OA</OperationButton>
      </Box>
    )
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          <SearchSection 
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true} 
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<PromotionData>
              columns={PROMOTION_COLUMNS}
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
              customRenderers={tableRenderers}
              selectable={true} 
              showSelectionBanner={true}
              selected={selectedRowIds}
              onSelectionChange={setSelectedRowIds}
            />
          </Grid>

        </Grid>
      </Paper>

      <BatchUploadModal 
        open={isBatchModalOpen} 
        onClose={() => setIsBatchModalOpen(false)} 
      />

    </Box>
  );
}