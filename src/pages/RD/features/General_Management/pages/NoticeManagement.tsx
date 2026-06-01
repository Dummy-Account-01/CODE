// src/pages/RD/features/General_Management/pages/NoticeManagement.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Grid,
  Tooltip,
} from "@mui/material";
import { Add } from "@mui/icons-material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";

// --- Types ---
interface NoticeData extends Record<string, unknown> {
  id: string | number;
  noticeId: string;
  title: string;
  summary: string;
  topStatus: string;
  sequence: number;
  startDate: string;
  endDate: string;
  jumpNotice: string;
  noticeType: string;
  uv: number;
  pv: number;
}

// --- Constants ---
const YES_NO_OPTIONS = ["Yes", "No"];

const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "topStatus", label: "TopStatus", type: "select", options: YES_NO_OPTIONS },
  { name: "dateRange", label: "Date Range", type: "dateRange" },
  { name: "title", label: "Title", type: "text" },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "jumpNotice", label: "Jump Notice", type: "select", options: YES_NO_OPTIONS },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "noticeId", label: "Notice Id", minWidth: 120 },
  { id: "title", label: "Title", minWidth: 180 },
  { id: "summary", label: "Summary", minWidth: 200 },
  { id: "topStatus", label: "TopStatus", minWidth: 100 },
  { id: "sequence", label: "Sequence", minWidth: 100 },
  { id: "startDate", label: "Start Date", minWidth: 120 },
  { id: "endDate", label: "End Date", minWidth: 120 },
  { id: "jumpNotice", label: "Jump Notice", minWidth: 120 },
  { id: "noticeType", label: "Notice Type", minWidth: 120 },
  {
    id: "uv",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        UV
        <Tooltip title="Unique HIK ID Pop-up news read times + News details view times" placement="top" arrow>
          <InfoOutlinedIcon sx={{ fontSize: 16, color: "#888", cursor: "pointer" }} />
        </Tooltip>
      </Box>
    ),
    minWidth: 100,
  },
  {
    id: "pv",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        PV
        <Tooltip title="Pop-up news read times + News details view times" placement="top" arrow>
          <InfoOutlinedIcon sx={{ fontSize: 16, color: "#888", cursor: "pointer" }} />
        </Tooltip>
      </Box>
    ),
    minWidth: 100,
  },
  { id: "operation", label: "Operation", minWidth: 275, align: "center" },
];

// --- Dummy Data ---
const dummyData: NoticeData[] = [
  {
    id: 1,
    noticeId: "NT-2026-001",
    title: "System Maintenance Notice",
    summary: "Scheduled downtime for server upgrade.",
    topStatus: "Yes",
    sequence: 1,
    startDate: "2026-04-20",
    endDate: "2026-04-21",
    jumpNotice: "No",
    noticeType: "System",
    uv: 1420,
    pv: 3500,
  },
  {
    id: 2,
    noticeId: "NT-2026-002",
    title: "New Policy Update",
    summary: "Important updates to the Q2 Rebate Policy.",
    topStatus: "No",
    sequence: 2,
    startDate: "2026-04-15",
    endDate: "2026-05-15",
    jumpNotice: "Yes",
    noticeType: "Policy",
    uv: 850,
    pv: 1200,
  },
];

export default function NoticeManagement() {

  const navigate = useNavigate();

  const [tableData, setTableData] = useState<NoticeData[]>(dummyData);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [noticeToDelete, setNoticeToDelete] = useState<NoticeData | null>(null);

  // Search State
  const [searchInput, setSearchInput] = useState({
    topStatus: "",
    dateRange: "",
    title: "",
    jumpNotice: "",
  });

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    console.log("Searching with:", searchInput);
    setPage(0);
  };

  const handleReset = () => {
    setSearchInput({
      topStatus: "",
      dateRange: "",
      title: "",
      jumpNotice: "",
    });
    setPage(0);
  };

  const handleOperationClick = (action: string, row: NoticeData) => {
    if (action === "Delete") {
      setNoticeToDelete(row);
      setIsDeleteModalOpen(true);
    } else if (action === "Edit") {
      console.log(`Edit clicked for Notice ID: ${row.noticeId}`);
    } else if (action === "Push Email") {
      navigate(`/baseData/noticeSendEmail?id=${row.noticeId}`);
    } else {
      console.log(`${action} clicked for Notice ID: ${row.noticeId}`);
    }
  };

  const handleConfirmDelete = () => {
    if (noticeToDelete) {
      console.log("Deleting Notice ID:", noticeToDelete.noticeId);
      // Remove the item from the local table state
      setTableData((prev) => prev.filter((item) => item.id !== noticeToDelete.id));
    }
    // Close and reset modal
    setIsDeleteModalOpen(false);
    setNoticeToDelete(null);
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        navigate("/baseData/noticeComplie"); 
      },
    },
  ];

  const tableRenderers = {
    operation: (row: NoticeData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Push Email", row)}>Push Email</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* Search Section */}
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true}
            defaultUnfold={true}
            values={searchInput}
            onChange={(name, value) => setSearchInput((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* Action Buttons */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* Data Table */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<NoticeData>
              columns={TABLE_COLUMNS}
              data={tableData}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={tableData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              selectable={false}
              expandable={false}
            />
          </Grid>

        </Grid>
      </Paper>

      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setNoticeToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete it?"
      />

    </Box>
  );
}