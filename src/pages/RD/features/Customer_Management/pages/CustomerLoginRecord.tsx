// src/pages/RD_Pages/Customer_Management/CustomerLoginRecord.tsx

import { useState, useEffect } from "react";
import { Box, Paper, Grid, CircularProgress, Typography } from "@mui/material";
import dayjs from "dayjs";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import type { LoginRecordData, TableColumnConfig } from "@/types/types";

import { notify } from "@/utils/notify";

import { useSendDataMutation } from "@/store/api/globalApi";


interface LoginRecordApiItem {
  id: number;
  sapId: string;           // maps to "Company SAP ID"
  companyName: string;
  email: string;           // Login Email
  region: string;
  branch: string;
  district: string;
  clientIp: string;
  loginDateTime: string;   // already formatted
  logoutDateTime: string | null;
  // other fields not needed for table
}

// ------------------------------------------ Constants ------------------------------------------
const LOGIN_RECORD_COLUMNS: TableColumnConfig[] = [
  { id: "prmId", label: "PRM ID", minWidth: 120 },
  { id: "companySapId", label: "Company SAP ID", minWidth: 150 },
  { id: "companyName", label: "Company Name", minWidth: 200 },
  { id: "loginEmail", label: "Login Email", minWidth: 200 },
  { id: "region", label: "Region", minWidth: 120 },
  { id: "branch", label: "Branch", minWidth: 120 },
  { id: "district", label: "District", minWidth: 120 },
  { id: "clientIp", label: "Client Ip", minWidth: 150 },
  { id: "loginTime", label: "Login Time", minWidth: 180 },
  { id: "logoutTime", label: "Logout Time", minWidth: 180 },
];


// ------------------------------------------ Helpers ------------------------------------------
const getDateTimestamps = (dateRangeStr: string): { startTime: number; endTime: number } => {
  const [startDateStr, endDateStr] = dateRangeStr.split(" ~ ");
  const startTime = dayjs(startDateStr).startOf('day').valueOf(); // milliseconds
  const endTime = dayjs(endDateStr).endOf('day').valueOf();
  return { startTime, endTime };
};

// ------------------------------------------ Main Component ------------------------------------------
export default function CustomerLoginRecord() {

  const [loginRecords, setLoginRecords] = useState<LoginRecordData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [fetchLoginRecords, { isLoading: recordsLoading, isError: recordsError }] = useSendDataMutation();

  // State for Search Form
  const [form, setForm] = useState<Record<string, string>>({
    companySapId: "",
    // Automatically set default string like "2026-05-01 ~ 2026-05-31"
    dateRange: `${dayjs().startOf('month').format('YYYY-MM-DD')} ~ ${dayjs().endOf('month').format('YYYY-MM-DD')}`, 
  });

  const [searchParams, setSearchParams] = useState({
    sapId: "",
    startTime: 0,
    endTime: 0,
  });

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);


  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const condition: Record<string, any> = {};
    if (searchParams.sapId) condition.sapId = searchParams.sapId;
    if (searchParams.startTime) condition.startTime = searchParams.startTime;
    if (searchParams.endTime) condition.endTime = searchParams.endTime;
      
    const payload = {
      service: "portal-user",
      url: "/ssoUser/pageListSsoUserLoginRecord",
      method: "POST",
      body: {
        condition,
        pagination: {
          current: page + 1,
          pageSize: rowsPerPage,
        },
      },
      showToast: false,
    };
      
    fetchLoginRecords(payload)
      .unwrap()
      .then((result) => {
        if (result.success || result.code === 200) {
          const list = result.data?.list || [];
          const transformed: LoginRecordData[] = list.map((item: LoginRecordApiItem) => ({
            id: item.id,
            prmId: "",                     // not provided – keep empty
            companySapId: item.sapId,
            companyName: item.companyName,
            loginEmail: item.email,
            region: item.region,
            branch: item.branch,
            district: item.district,
            clientIp: item.clientIp,
            loginTime: item.loginDateTime,
            logoutTime: item.logoutDateTime || "-",
          }));
          setLoginRecords(transformed);
          setTotalCount(result.data?.totalSize || 0);
        } else {
          notify.error(result.message || "Failed to load login records");
        }
      })
      .catch((err) => {
        console.error("Login records fetch error:", err);
        notify.error("An error occurred while loading login records");
    });
  }, [page, rowsPerPage, searchParams, fetchLoginRecords]);

  // --- Handlers ---
  const handleSearch = () => {
    const { startTime, endTime } = getDateTimestamps(form.dateRange);
    setSearchParams({
      sapId: form.companySapId,
      startTime,
      endTime,
    });
    setPage(0);
  };

  const handleReset = () => {
    const defaultDateRange = `${dayjs().startOf('month').format('YYYY-MM-DD')} ~ ${dayjs().endOf('month').format('YYYY-MM-DD')}`;
    setForm({ companySapId: "", dateRange: defaultDateRange });
    // const { startTime, endTime } = getDateTimestamps(defaultDateRange);
    setSearchParams({ sapId: "", startTime: 0, endTime: 0 });
    setPage(0);
  };

  const handleDownload = () => {
    console.log("Triggering Download for current filters:", form);
    // In production: trigger API download or convert recordsData to CSV
  };

  // --- Configurations for Lego Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "companySapId", label: "Company SAP ID", type: "text" },
    { name: "dateRange", label: "Date range", type: "dateRange" },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Download", 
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
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={[]} // Passing empty array ensures no advanced fields
            hasFoldButton={false} // Explicitly disabling the unfold button
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* 3. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            {recordsLoading && (
              <Box sx={{ textAlign: "center", p: 3 }}>
                <CircularProgress />
              </Box>
            )}
            {recordsError && (
              <Typography color="error" sx={{ textAlign: "center", p: 3 }}>
                Failed to load login records. Please try again.
              </Typography>
            )}
            {!recordsLoading && !recordsError && (
            <CustomTable<LoginRecordData>
              columns={LOGIN_RECORD_COLUMNS}
                data={loginRecords}
              page={page}
              rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              expandable={false} 
            />
            )}
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}