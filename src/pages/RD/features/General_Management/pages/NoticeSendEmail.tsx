// src/pages/RD/features/General_Management/pages/NoticeSendEmail.tsx

import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Grid,
  Typography,
  Tabs,
  Tab,
  Button,
} from "@mui/material";
import { Send } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";

// --- Types ---
interface PortalUserData extends Record<string, unknown> {
  id: string | number;
  pushed: string;
  email: string;
  userName: string;
  companyName: string;
  companyType: string;
  partnerLevel: string;
  country: string;
}

interface B2BUserData extends Record<string, unknown> {
  id: string | number;
  pushed: string;
  email: string;
  name: string;
}

// --- Constants: Portal Tab ---
const PORTAL_PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "companyType", label: "Company Type", type: "select", options: ["Distributor", "Reseller", "Installer"] },
  { name: "companyPartnerType", label: "Company Partner Type", type: "select", options: ["Type A", "Type B"] },
  { name: "distributor", label: "Distributor", type: "select", options: ["Type 1", "Type 2"] },
];

const PORTAL_ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "partnerLevel", label: "Partner Level", type: "select", options: ["Gold", "Silver", "Bronze"] },
  { name: "keyWord", label: "KeyWord", type: "text" },
  { name: "pushed", label: "Pushed", type: "select", options: ["Yes", "No"] },
];

const PORTAL_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "pushed", label: "Pushed", minWidth: 100 },
  { id: "email", label: "Email", minWidth: 180 },
  { id: "userName", label: "User Name", minWidth: 150 },
  { id: "companyName", label: "Company Name", minWidth: 180 },
  { id: "companyType", label: "Company Type", minWidth: 150 },
  { id: "partnerLevel", label: "Partner Level", minWidth: 120 },
  { id: "country", label: "Country", minWidth: 120 },
];

// --- Constants: B2B Tab ---
const B2B_PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "keyWord", label: "KeyWord", type: "text" },
  { name: "pushed", label: "Pushed", type: "select", options: ["Yes", "No"] },
];

const B2B_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "pushed", label: "Pushed", minWidth: 100 },
  { id: "email", label: "Email", minWidth: 200 },
  { id: "name", label: "Name", minWidth: 180 },
];

// --- Dummy Data ---
const portalDummyData: PortalUserData[] = [
  { id: 1, pushed: "No", email: "admin@techcorp.in", userName: "TechCorp Admin", companyName: "TechCorp", companyType: "Distributor", partnerLevel: "Gold", country: "India" },
  { id: 2, pushed: "Yes", email: "info@securenet.com", userName: "Jane Doe", companyName: "SecureNet", companyType: "Installer", partnerLevel: "Silver", country: "Global" },
];

const b2bDummyData: B2BUserData[] = [
  { id: 1, pushed: "No", email: "purchasing@retailer.in", name: "Purchasing Dept" },
  { id: 2, pushed: "No", email: "manager@store.in", name: "Store Manager" },
];

// ---------------- MAIN COMPONENT ----------------
export default function NoticeSendEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const noticeId = searchParams.get("id");

  // Tab State
  const [tabValue, setTabValue] = useState(0);

  // --- PORTAL STATES ---
  const [portalSearch, setPortalSearch] = useState({ companyType: "", companyPartnerType: "", distributor: "", partnerLevel: "", keyWord: "", pushed: "" });
  const [portalPage, setPortalPage] = useState(0);
  const [portalRowsPerPage, setPortalRowsPerPage] = useState(10);
  const [portalSelected, setPortalSelected] = useState<(string | number)[]>([]);

  // --- B2B STATES ---
  const [b2bSearch, setB2bSearch] = useState({ keyWord: "", pushed: "" });
  const [b2bPage, setB2bPage] = useState(0);
  const [b2bRowsPerPage, setB2bRowsPerPage] = useState(10);
  const [b2bSelected, setB2bSelected] = useState<(string | number)[]>([]);

  // --- HANDLERS ---
  const handlePushEmail = () => {
    if (tabValue === 0) {
      console.log("Pushing to Portal users:", portalSelected, "for Notice ID:", noticeId);
    } else {
      console.log("Pushing to B2B users:", b2bSelected, "for Notice ID:", noticeId);
    }
  };

  // Generic Search Change Handler
  const handleSearchChange = <T, K extends keyof T>(setter: React.Dispatch<React.SetStateAction<T>>, field: K, value: T[K]) => {
    setter((prev) => ({ ...prev, [field]: value }));
  };

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Push",
      variant: "contained",
      startIcon: <Send />,
      onClick: handlePushEmail,
      disabled: tabValue === 0 ? portalSelected.length === 0 : b2bSelected.length === 0,
    },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header & Tabs */}
        <Box sx={{ px: 3, pt: 2, borderBottom: "1px solid #f0f0f0" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, color: "#333", mb: 2 }}>
            Push Email (Notice ID: {noticeId})
          </Typography>
          <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} sx={{ minHeight: 40 }}>
            <Tab label="Portal" sx={{ textTransform: "none", minHeight: 40 }} />
            <Tab label="B2B" sx={{ textTransform: "none", minHeight: 40 }} />
          </Tabs>
        </Box>

        {/* Tab Content */}
        <Box sx={{ p: 3.5 }}>
          <Grid container direction="column" spacing={2}>
            
            {/* --- PORTAL TAB CONTENT --- */}
            {tabValue === 0 && (
              <>
                <SearchSection
                  primaryFields={PORTAL_PRIMARY_SEARCH_FIELDS}
                  advancedFields={PORTAL_ADVANCED_SEARCH_FIELDS}
                  hasFoldButton={true}
                  defaultUnfold={true}
                  values={portalSearch}
                  onChange={(name, val) => handleSearchChange(setPortalSearch, name as keyof typeof portalSearch, val)}
                  onSearch={() => setPortalPage(0)}
                  onReset={() => {
                    setPortalSearch({ companyType: "", companyPartnerType: "", distributor: "", partnerLevel: "", keyWord: "", pushed: "" });
                    setPortalPage(0);
                  }}
                />
                <CTASection buttons={CTA_BUTTONS} />
                <CustomTable<PortalUserData>
                  columns={PORTAL_TABLE_COLUMNS}
                  data={portalDummyData}
                  page={portalPage}
                  rowsPerPage={portalRowsPerPage}
                  totalCount={portalDummyData.length}
                  onPageChange={setPortalPage}
                  onRowsPerPageChange={(e) => { setPortalRowsPerPage(Number(e.target.value)); setPortalPage(0); }}
                  getRowId={(row) => row.id}
                  selectable={true}
                  showSelectionBanner={true}
                  selected={portalSelected}
                  onSelectionChange={setPortalSelected}
                />
              </>
            )}

            {/* --- B2B TAB CONTENT --- */}
            {tabValue === 1 && (
              <>
                <SearchSection
                  primaryFields={B2B_PRIMARY_SEARCH_FIELDS}
                  values={b2bSearch}
                  onChange={(name, val) => handleSearchChange(setB2bSearch, name as keyof typeof b2bSearch, val)}
                  onSearch={() => setB2bPage(0)}
                  onReset={() => {
                    setB2bSearch({ keyWord: "", pushed: "" });
                    setB2bPage(0);
                  }}
                />
                <CTASection buttons={CTA_BUTTONS} />
                <CustomTable<B2BUserData>
                  columns={B2B_TABLE_COLUMNS}
                  data={b2bDummyData}
                  page={b2bPage}
                  rowsPerPage={b2bRowsPerPage}
                  totalCount={b2bDummyData.length}
                  onPageChange={setB2bPage}
                  onRowsPerPageChange={(e) => { setB2bRowsPerPage(Number(e.target.value)); setB2bPage(0); }}
                  getRowId={(row) => row.id}
                  selectable={true}
                  showSelectionBanner={true}
                  selected={b2bSelected}
                  onSelectionChange={setB2bSelected}
                />
              </>
            )}

          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, px: 4, display: "flex", justifyContent: "flex-end", bgcolor: "#f9fbfd", borderTop: "1px solid #f0f0f0" }}>
          <Button variant="outlined" onClick={() => navigate(-1)} sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3, bgcolor: "#fff" }}>
            Back
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}