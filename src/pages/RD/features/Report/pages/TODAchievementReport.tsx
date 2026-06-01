// src/pages/RD/features/Report/pages/TODAchievementReport.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";
import { Download } from "@mui/icons-material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";

// --- Mock Options for Dropdowns ---
const MOCK_TOD_TYPES = ["Standard Rebate", "Volume Based", "Special Promotion"];
const MOCK_TOD_STATUS = ["Ongoing", "Completed", "Expired", "Cancelled"];
const MOCK_PAYMENT_STATUS = ["Pending", "Processing", "Paid", "Failed"];
const MOCK_BRANCHES = ["Agra", "Ahmedabad", "Hyderabad", "Head Office", "Chennai", "Nagpur"];

export default function TODAchievementReport() {
  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>({
    userSapId: "",
    customerName: "",
    todName: "",
    todType: "",
    todStatus: "",
    paymentStatus: "",
    todPeriod: "",
    refRebateRate: "",
    branch: [], // Array for multiselect
  });

  // --- Handlers ---
  const handleSearch = () => {
    console.log("Searching with:", form);
    // Add API fetch logic here when ready
  };

  const handleReset = () => {
    setForm({
      userSapId: "",
      customerName: "",
      todName: "",
      todType: "",
      todStatus: "",
      paymentStatus: "",
      todPeriod: "",
      refRebateRate: "",
      branch: [],
    });
  };

  const handleDownload = () => {
    console.log("Downloading Performance data...", form);
    // Add API download logic here
  };

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "userSapId", label: "User SAP ID", type: "text" },
    { name: "customerName", label: "Customer Name", type: "text" },
    { name: "todName", label: "TOD Name", type: "text" },
    { name: "todType", label: "TOD Type", type: "select", options: MOCK_TOD_TYPES },
    { name: "todStatus", label: "TOD Status", type: "select", options: MOCK_TOD_STATUS },
    { name: "paymentStatus", label: "Payment Status", type: "select", options: MOCK_PAYMENT_STATUS },
    { name: "todPeriod", label: "TOD Period", type: "dateRange" },
    { name: "refRebateRate", label: "Reference Rebate Rate", type: "text" }, 
    { name: "branch", label: "Branch", type: "multiselect", options: MOCK_BRANCHES },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Download Performance", 
      startIcon: <Download/>,
      variant: "contained", 
      onClick: handleDownload 
    },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            advancedFields={[]}
            hasFoldButton={false}   // <-- Removes the fold/unfold button
            defaultUnfold={true}    // <-- Ensures it starts unfolded
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* 3. Table Section (Placeholder for when you add it later) */}
          {/* <Grid sx={{ width: "100%", minWidth: 0, mt: 1 }}> ... </Grid> */}

        </Grid>
      </Paper>
    </Box>
  );
}