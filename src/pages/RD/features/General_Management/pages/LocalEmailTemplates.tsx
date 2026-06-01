// src/pages/RD/features/General_Management/pages/LocalEmailTemplates.tsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Grid,
  Tabs,
  Tab,
} from "@mui/material";
import { Add } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";

// --- Types ---
interface EmailTemplateData extends Record<string, unknown> {
  id: string | number;
  title: string;
  template: string;
  description: string;
  languages: string;
  country: string;
}

// --- Constants ---
const TABS = ["SSO", "Website", "Portal Web", "Portal APP"];
const COUNTRY_OPTIONS = ["Global", "India", "USA", "UK"];
const TEMPLATE_OPTIONS = ["Welcome Email", "Password Reset", "Order Confirmation", "Verification Code"];

const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "country", label: "Country", type: "select", options: COUNTRY_OPTIONS },
  { name: "template", label: "Template", type: "select", options: TEMPLATE_OPTIONS },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "title", label: "Title", minWidth: 150 },
  { id: "template", label: "Template", minWidth: 150 },
  { id: "description", label: "Description", minWidth: 200 },
  { id: "languages", label: "Languages", minWidth: 120 },
  { id: "country", label: "Country", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 150, align: "center" },
];

// --- Initial Dummy Data (Mapped by Tab Name) ---
const initialData: Record<string, EmailTemplateData[]> = {
  "SSO": [
    { id: 1, title: "SSO Login Success", template: "Welcome Email", description: "Sent upon successful SSO login", languages: "EN, FR", country: "Global" },
    { id: 2, title: "SSO Lockout", template: "Password Reset", description: "Sent when account is locked", languages: "EN", country: "India" },
  ],
  "Website": [
    { id: 3, title: "New Registration", template: "Welcome Email", description: "Welcome to website", languages: "EN, ES", country: "USA" },
  ],
  "Portal Web": [
    { id: 4, title: "Web Order Placed", template: "Order Confirmation", description: "Order confirmation receipt", languages: "EN", country: "UK" },
  ],
  "Portal APP": [
    { id: 5, title: "App Device Verify", template: "Verification Code", description: "OTP for new device login", languages: "EN, ZH", country: "Global" },
  ]
};

export default function LocalEmailTemplates() {
  const navigate = useNavigate();

  // Data & Tab State
  const [tabValue, setTabValue] = useState(0);
  const activeTabName = TABS[tabValue];
  const [tableDataMap, setTableDataMap] = useState(initialData);

  // Table State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchInput, setSearchInput] = useState({ country: "", template: "" });

  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<EmailTemplateData | null>(null);

  // 🟢 CORE LOGIC: Reset pagination and search whenever the tab changes!
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(0);
    setSearchInput({ country: "", template: "" });
  }, [tabValue]);

  // --- Handlers ---
  const handleSearchChange = <K extends keyof typeof searchInput>(field: K, value: (typeof searchInput)[K]) => {
    setSearchInput((prev) => ({ ...prev, [field]: value }));
  };

  const handleOperationClick = (action: string, row: EmailTemplateData) => {
    if (action === "Edit") {
      navigate(`/baseData/emailEdit?isEditing=1`);
    } else if (action === "Delete") {
      setRowToDelete(row);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = () => {
    if (rowToDelete) {
      setTableDataMap((prev) => ({
        ...prev,
        // Only delete the row from the currently active tab's array
        [activeTabName]: prev[activeTabName].filter((item) => item.id !== rowToDelete.id)
      }));
    }
    setIsDeleteModalOpen(false);
    setRowToDelete(null);
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        navigate(`/baseData/emailEdit`);
      },
    },
  ];

  const tableRenderers = {
    operation: (row: EmailTemplateData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  // Get the specific data array for the current tab
  const activeData = tableDataMap[activeTabName] || [];

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header & Tabs */}
        <Box sx={{ px: 3, pt: 2, borderBottom: "1px solid #f0f0f0" }}>
          <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} sx={{ minHeight: 40 }}>
            {TABS.map((tab) => (
              <Tab key={tab} label={tab} sx={{ textTransform: "none", minHeight: 40, minWidth: 125 }} />
            ))}
          </Tabs>
        </Box>

        {/* Dynamic Content Body (Written only once!) */}
        <Box sx={{ p: 3.5 }}>
          <Grid container direction="column" spacing={2}>
            
            <SearchSection
              primaryFields={PRIMARY_SEARCH_FIELDS}
              values={searchInput}
              onChange={(name, val) => handleSearchChange(name as keyof typeof searchInput, val)}
              onSearch={() => setPage(0)}
              onReset={() => {
                setSearchInput({ country: "", template: "" });
                setPage(0);
              }}
              layoutColumns={3} // Prevents the 2 fields from stretching too wide
            />

            <CTASection buttons={CTA_BUTTONS} />

            <Grid sx={{ width: "100%", minWidth: 0 }}>
              <CustomTable<EmailTemplateData>
                columns={TABLE_COLUMNS}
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
                selectable={false}
                expandable={false}
              />
            </Grid>

          </Grid>
        </Box>
      </Paper>

      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setRowToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this template?"
      />
    </Box>
  );
}