// src/pages/RD/features/General_Management/pages/MessageRecords.tsx

import { useState, useEffect } from "react";
import { Box, Paper, Grid, Tabs, Tab} from "@mui/material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import EmailDetailModal from "../components/EmailDetailModal";

// --- Types ---
interface SmsRecordData extends Record<string, unknown> {
  id: string | number;
  phoneNumber: string;
  content: string;
  system: string;
  function: string;
  sendTime: string;
  effectiveTime: string;
  status: string;
  otp: string;
  backfill: string;
  oneHikId: string;
}

interface EmailRecordData extends Record<string, unknown> {
  id: string | number;
  subject: string;
  receiverAddress: string;
  senderAddress: string;
  system: string;
  status: string;
  sendTime: string;
  template: string;
  creatorId: string;
  otp: string;
  backfill: string;
  content?: string;
}

type MessageRecord = SmsRecordData | EmailRecordData;

// --- Options Constants ---
const STATUS_OPTIONS = ["Success", "Failed", "Pending"];
const FUNCTION_OPTIONS = ["Login", "Register", "Password Reset", "Verification"];
const SYSTEM_OPTIONS = ["Portal Web", "Portal APP", "SSO"];
const TEMPLATE_OPTIONS = ["Welcome Email", "Order Alert", "System Notice"];

// ================= SMS CONFIGURATION =================
const SMS_PRIMARY_SEARCH: SearchFieldConfig[] = [
  { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
  { name: "function", label: "Functions", type: "select", options: FUNCTION_OPTIONS },
  { name: "phoneNumber", label: "Phone Number", type: "text" },
];
const SMS_ADVANCED_SEARCH: SearchFieldConfig[] = [
  { name: "sendDate", label: "Send Date", type: "dateRange" },
  { name: "system", label: "System", type: "select", options: SYSTEM_OPTIONS },
];
const SMS_COLUMNS: TableColumnConfig[] = [
  { id: "id", label: "ID", minWidth: 80 },
  { id: "phoneNumber", label: "Phone Number", minWidth: 140 },
  { id: "content", label: "Content", minWidth: 200, truncateText: true },
  { id: "system", label: "System", minWidth: 120 },
  { id: "function", label: "Function", minWidth: 120 },
  { id: "sendTime", label: "Send Time", minWidth: 160 },
  { id: "effectiveTime", label: "Effective Time", minWidth: 160 },
  { id: "status", label: "Status", minWidth: 100 },
  { id: "otp", label: "OTP", minWidth: 80 },
  { id: "backfill", label: "Backfill", minWidth: 100 },
  { id: "oneHikId", label: "OneHikID", minWidth: 120 },
];

// ================= EMAIL CONFIGURATION =================
const EMAIL_PRIMARY_SEARCH: SearchFieldConfig[] = [
  { name: "receiverAddress", label: "Receiver Address", type: "text" },
  { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
  { name: "subject", label: "Subject", type: "text" },
];
const EMAIL_ADVANCED_SEARCH: SearchFieldConfig[] = [
  { name: "sendDate", label: "Send Date", type: "dateRange" },
  { name: "template", label: "Template", type: "select", options: TEMPLATE_OPTIONS },
  { name: "creatorId", label: "Creator ID", type: "text" },
];
const EMAIL_COLUMNS: TableColumnConfig[] = [
  { id: "id", label: "ID", minWidth: 80 },
  { id: "subject", label: "Subject", minWidth: 180, truncateText: true },
  { id: "receiverAddress", label: "Receiver Address", minWidth: 180 },
  { id: "senderAddress", label: "Sender Address", minWidth: 180 },
  { id: "system", label: "System", minWidth: 120 },
  { id: "status", label: "Status", minWidth: 100 },
  { id: "sendTime", label: "Send Time", minWidth: 160 },
  { id: "template", label: "Template", minWidth: 140, truncateText: true },
  { id: "creatorId", label: "Creator ID", minWidth: 120 },
  { id: "otp", label: "OTP", minWidth: 80 },
  { id: "backfill", label: "Backfill", minWidth: 100 },
  { id: "operation", label: "Operation", minWidth: 150, align: "center" },
];

// --- Dummy Data ---
const dummySmsData: SmsRecordData[] = [
  { id: 101, phoneNumber: "+91 9876543210", content: "Your OTP is 123456 someone is typing a very very very very long content text over here which needs to be tested", system: "Portal APP", function: "Login", sendTime: "2026-04-20 10:00", effectiveTime: "2026-04-20 10:05", status: "Success", otp: "123456", backfill: "-", oneHikId: "HIK-992" },
];

const dummyEmailData: EmailRecordData[] = [
  { 
    id: 201, 
    subject: "Welcome to Prama!", 
    receiverAddress: "user@example.com", 
    senderAddress: "noreply@prama.com", 
    system: "Portal Web", 
    status: "Success", 
    sendTime: "2026-04-21 14:30", 
    template: "Welcome Email", 
    creatorId: "admin_01", 
    otp: "-", 
    backfill: "-",
    content: '<p><span style="font-size:16px">Dear All,</span></p>\n\n<p>An abnormality has been detected in the Product data interface synchronization. Details from system logs are as follows:</p>\n\n<p><strong>1. Execution Time</strong></p>\n\n<p>The synchronization was scheduled to start at 2026-04-24 03:00:11.</p>\n\n<p><strong>2. Query Results</strong></p>\n\n<p>The query aimed to obtain The security code data for 20260423.Suggesting data loss.</p>\n\n<p><strong>3. Exception Details</strong></p>\n\n<p>404</p>\n\n<p>Please look into this promptly. Thank you!</p>\n'
  },
];

export default function MessageRecords() {
  const [tabValue, setTabValue] = useState(0);

  // Unified Search State
  const [searchInput, setSearchInput] = useState<Record<string, unknown>>({});

  // Table State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<EmailRecordData | null>(null);

  // Reset search and pagination when switching tabs
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchInput({});
    setPage(0);
  }, [tabValue]);

  // --- Handlers ---
  const handleSearchChange = (name: string, value: unknown) => {
    setSearchInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleOperationClick = (action: string, row: EmailRecordData) => {
    if (action === "Detail") {
      setSelectedRecord(row);
      setIsDetailModalOpen(true);
    } else if (action === "Resend") {
      console.log(`Resending Email ID: ${row.id}`);
    }
  };

  // --- Dynamic Assignments based on Active Tab ---
  const activePrimarySearch = tabValue === 0 ? SMS_PRIMARY_SEARCH : EMAIL_PRIMARY_SEARCH;
  const activeAdvancedSearch = tabValue === 0 ? SMS_ADVANCED_SEARCH : EMAIL_ADVANCED_SEARCH;
  const activeColumns = tabValue === 0 ? SMS_COLUMNS : EMAIL_COLUMNS;
  const activeData = tabValue === 0 ? dummySmsData : dummyEmailData;

  const tableRenderers = {
    operation: (row: MessageRecord) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Detail", row as EmailRecordData)}>Detail</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Resend", row as EmailRecordData)}>Resend</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Tabs Header */}
        <Box sx={{ px: 3, pt: 2, borderBottom: "1px solid #f0f0f0" }}>
          <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} sx={{ minHeight: 40 }}>
            <Tab label="SMS Records" sx={{ textTransform: "none", minHeight: 40, minWidth: 120 }} />
            <Tab label="E-mail Records" sx={{ textTransform: "none", minHeight: 40, minWidth: 120 }} />
          </Tabs>
        </Box>

        {/* Dynamic Body */}
        <Box sx={{ p: 3.5 }}>
          <Grid container direction="column" spacing={2}>
            
            {/* Search Section dynamically updates based on active config */}
            <SearchSection
              primaryFields={activePrimarySearch}
              advancedFields={activeAdvancedSearch}
              hasFoldButton={true}
              defaultUnfold={true} // Per your requirement
              values={searchInput}
              onChange={handleSearchChange}
              onSearch={() => setPage(0)}
              onReset={() => {
                setSearchInput({});
                setPage(0);
              }}
              layoutColumns={3}
            />

            {/* Minor spacing where CTA section normally goes */}
            <Box sx={{ height: 16 }} /> 

            {/* Table dynamically updates based on active config */}
            <Grid sx={{ width: "100%", minWidth: 0 }}>
              <CustomTable<MessageRecord>
                columns={activeColumns}
                data={activeData}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={activeData.length}
                onPageChange={setPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                getRowId={(row) => row.id}
                customRenderers={tableRenderers}
              />
            </Grid>

          </Grid>
        </Box>
      </Paper>

      <EmailDetailModal
        open={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        record={selectedRecord}
      />

    </Box>
  );
}