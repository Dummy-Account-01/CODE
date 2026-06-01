// src/pages/RD/features/System_Administration/pages/ExportRecord.tsx

import { useState } from "react";
import { Box, Paper, Grid, Typography, LinearProgress, Link, type SelectChangeEvent } from "@mui/material";
import CustomTable from "@/components/CustomTable";
import type { ExportRecordData, TableColumnConfig } from "@/types/types";


// ------------------------------------------ Mock Data & Constants ------------------------------------------
const MOCK_DATA: ExportRecordData[] = Array.from({ length: 15 }).map((_, index) => ({
  id: `exp_${index + 1}`,
  exportType: "Cmr order template",
  exportStatus: "Success",
  progressBar: 100,
  failureCause: "",
  startTime: "2026-03-20 11:31:03",
  completeTime: "2026-03-20 11:31:03",
  operator: "zhengkun",
  usedTime: Math.floor(Math.random() * 2), // Randomly 0 or 1 to match the image
}));

const COLUMNS: TableColumnConfig[] = [
  { id: "exportType", label: "Export Type" },
  { id: "exportStatus", label: "Export Status" },
  { id: "progressBar", label: "Progress Bar", minWidth: 150 },
  { id: "failureCause", label: "Failure Cause" },
  { id: "startTime", label: "Start Time" },
  { id: "completeTime", label: "Complete Time" },
  { id: "operator", label: "Operator" },
  { id: "usedTime", label: "Used Time(S)" },
  { id: "fileLink", label: "File Link", align: "center" },
];

// ------------------------------------------ Main Component ------------------------------------------
export default function ExportRecord() {
  // --- State ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const displayedData = MOCK_DATA.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // --- Configurations for Lego Blocks ---
  const tableRenderers = {
    progressBar: (row: ExportRecordData) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <LinearProgress
          variant="determinate"
          value={row.progressBar}
          sx={{
            flexGrow: 1,
            height: 6,
            borderRadius: 3,
            bgcolor: "#f0f0f0", 
            "& .MuiLinearProgress-bar": {
              bgcolor: row.progressBar === 100 ? "#34A853" : "#1976d2",
            },
          }}
        />
        <Typography sx={{ fontSize: "0.85rem", color: "#333", minWidth: "35px" }}>
          {row.progressBar}%
        </Typography>
      </Box>
    ),
    
    fileLink: (row: ExportRecordData) => {
      if (row.exportStatus !== "Success") return <Typography variant="body2" color="text.secondary">-</Typography>;

      return (
        <Link
          component="button"
          variant="body2"
          onClick={() => {
            console.log("Downloading file for ID:", row.id);
          }}
          sx={{
            color: "#1890ff",
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          Download
        </Link>
      );
    },
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* Note: SearchSection and CTASection omitted here as per requirements */}

          {/* 1. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<ExportRecordData>
              columns={COLUMNS}
              data={displayedData}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={MOCK_DATA.length}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              expandable={false}
              selectable={false} 
            />
          </Grid>
          
        </Grid>
      </Paper>
    </Box>
  );
}