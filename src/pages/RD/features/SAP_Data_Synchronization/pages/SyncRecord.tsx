// src/pages/RD/features/SAP_Data_Synchronization/pages/SyncRecord.tsx

import { useState, useRef } from "react";
import { Box, Paper, Grid } from "@mui/material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CustomTable from "@/components/CustomTable";
import type { SyncRecordData, TableColumnConfig } from "@/types/types";



// ------------------------------------------ Mock Data & Constants ------------------------------------------
const SYNC_RECORD_COLUMNS: TableColumnConfig[] = [
  { id: "userName", label: "User Name", minWidth: "120px" },
  { id: "interfaceName", label: "Interface Name", minWidth: "140px" },
  { id: "interfaceDesc", label: "Interface Desc", minWidth: "130px" },
  { id: "runStatus", label: "Run Status" },
  { id: "isSuccess", label: "Is Success", align: "center" },
  { id: "failureCause", label: "Failure Cause" },
  { id: "startTime", label: "Start Time", minWidth: "110px" },
  { id: "completeTime", label: "Complete Time", minWidth: "110px" },
  { id: "usedTime", label: "Used Time(S)", align: "right" },
];

const MOCK_RECORDS: SyncRecordData[] = [
  { id: "rec_1", userName: "zhengkun", interfaceName: "Price Sync", interfaceDesc: "Daily Price Update", runStatus: "Completed", isSuccess: "Yes", failureCause: "-", startTime: "2024-05-10 08:00:00", completeTime: "2024-05-10 08:05:12", usedTime: 312 },
  { id: "rec_2", userName: "admin", interfaceName: "Stock Sync", interfaceDesc: "Hourly Stock Push", runStatus: "Completed", isSuccess: "No", failureCause: "Timeout", startTime: "2024-05-10 09:00:00", completeTime: "2024-05-10 09:02:00", usedTime: 120 },
];

const STATUS_OPTIONS = ["Running", "Completed", "Failed"];
const SUCCESS_OPTIONS = ["Yes", "No"];

// ------------------------------------------ Main Component ------------------------------------------
export default function SyncRecord() {
  // --- State ---
  const [recordsData, setRecordsData] = useState<SyncRecordData[]>(MOCK_RECORDS);
  const originalRecordsData = useRef(MOCK_RECORDS);

  const [form, setForm] = useState<Record<string, string>>({
    interfaceName: "",
    runStatus: "",
    isSuccess: "",
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = recordsData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // --- Handlers ---
  const handleSearch = () => {
    const filtered = originalRecordsData.current.filter((record) => {
      if (form.interfaceName && !record.interfaceName.toLowerCase().includes(form.interfaceName.toLowerCase())) return false;
      if (form.runStatus && record.runStatus !== form.runStatus) return false;
      if (form.isSuccess && record.isSuccess !== form.isSuccess) return false;
      return true;
    });
    setRecordsData(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({ interfaceName: "", runStatus: "", isSuccess: "" });
    setRecordsData(originalRecordsData.current);
    setPage(0);
  };

  // --- Configurations for Search Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "interfaceName", label: "Interface Name", type: "text" },
    { name: "runStatus", label: "Run Status", type: "select", options: STATUS_OPTIONS },
    { name: "isSuccess", label: "Is Success", type: "select", options: SUCCESS_OPTIONS },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 1. Search Section (No Fold Button) */}
          <SearchSection 
            primaryFields={PRIMARY_SEARCH_FIELDS}
            hasFoldButton={false} 
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0, mt: 2 }}>
            <CustomTable<SyncRecordData>
              columns={SYNC_RECORD_COLUMNS}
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
              selectable={false} 
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}