// src/pages/RD/features/General_Management/pages/PolicyManagement.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Grid
} from "@mui/material";
import { Add } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import RenamePolicyModal from "../components/RenamePolicyModal";

// --- Types ---
interface PolicyVersion extends Record<string, unknown>{
  id: string | number;
  versionId: string;
  versionName: string;
  createDate: string;
  creator: string;
}

interface PolicyData extends Record<string, unknown> {
  id: string | number;
  policyId: string;
  policyName: string;
  portal: string;
  type: string;
  createDate: string;
  creator: string;
  versions: PolicyVersion[];
}

// --- Constants ---
const PORTAL_OPTIONS = ["RD Portal", "ePartner", "SRD"];
const TYPE_OPTIONS = ["Promotion", "Rebate", "Standard"];
const BRAND_OPTIONS = ["Brand A", "Brand B", "Brand C", "Brand D"];

const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "policyId", label: "Policy ID", type: "text" },
  { name: "policyName", label: "Policy Name", type: "text" },
  { name: "portal", label: "Portal", type: "select", options: PORTAL_OPTIONS },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "type", label: "Type", type: "select", options: TYPE_OPTIONS },
  { name: "brand", label: "Brand", type: "multiselect", options: BRAND_OPTIONS },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "expand", label: "" }, // Required by CustomTable for the expand toggle
  { id: "policyId", label: "Policy ID", minWidth: 120 },
  { id: "policyName", label: "Policy Name", minWidth: 150 },
  { id: "portal", label: "Portal", minWidth: 120 },
  { id: "type", label: "Type", minWidth: 120 },
  { id: "createDate", label: "Create Date", minWidth: 120 },
  { id: "creator", label: "Creator", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 235, align: "center" },
];

const SUBTABLE_COLUMNS: TableColumnConfig[] = [
  { id: "versionId", label: "Version ID", minWidth: 120 },
  { id: "versionName", label: "Version Name", minWidth: 150 },
  { id: "createDate", label: "Create Date", minWidth: 120 },
  { id: "creator", label: "Creator", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 120, align: "center" },
];

// --- Dummy Data ---
const dummyData: PolicyData[] = [
  {
    id: 1,
    policyId: "POL-001",
    policyName: "Q1 Spring Promotion",
    portal: "RD Portal",
    type: "Promotion",
    createDate: "2026-03-01",
    creator: "Ayush Prasad",
    versions: [
      { id: "v1-2", versionId: "V-002", versionName: "Spring Promo v2", createDate: "2026-03-10", creator: "Ayush Prasad" },
      { id: "v1-1", versionId: "V-001", versionName: "Spring Promo v1", createDate: "2026-03-01", creator: "Ayush Prasad" },
    ],
  },
  {
    id: 2,
    policyId: "POL-002",
    policyName: "Annual Rebate Scheme",
    portal: "ePartner",
    type: "Rebate",
    createDate: "2026-01-15",
    creator: "System Admin",
    versions: [
      { id: "v2-1", versionId: "V-001", versionName: "Base Rebate", createDate: "2026-01-15", creator: "System Admin" },
    ],
  },
];

export default function PolicyManagement() {

  const navigate = useNavigate();


  // Search State
  const [searchInput, setSearchInput] = useState({
    policyId: "",
    policyName: "",
    portal: "",
    type: "",
    brand: [] as string[], // Multiselect array
  });

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [renamingPolicy, setRenamingPolicy] = useState<PolicyData | null>(null);

  // --- Handlers ---
  const handleSearch = () => {
    console.log("Searching with:", searchInput);
    setPage(0);
  };

  const handleReset = () => {
    setSearchInput({
      policyId: "",
      policyName: "",
      portal: "",
      type: "",
      brand: [],
    });
    setPage(0);
  };

  const handleOperationClick = (action: string, row: PolicyData | PolicyVersion) => {
    if (action === "New Version") {
      const policyRow = row as PolicyData;
      navigate(`/baseData/legalPolicyEdit?policyId=${policyRow.policyId}&action=add&isVersion=1`);
    } else if (action === "Rename") {
      setRenamingPolicy(row as PolicyData);
      setIsRenameModalOpen(true);
    }
  };

  const handleRenameSave = (newName: string) => {
    console.log(`Renaming Policy ID ${renamingPolicy?.policyId} to: ${newName}`);
    // Future API call to rename goes here
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "New Policy",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        navigate("/baseData/legalPolicyEdit?action=add");
      },
    },
  ];

  const tableRenderers = {
    operation: (row: PolicyData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("New Version", row)}>New Version</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Rename", row)}>Rename</OperationButton>
      </Box>
    ),
  };


  const renderExpandedRow = (row: PolicyData) => {
    // Custom renderers specific to the subtable
    const subtableRenderers = {
      operation: (version: PolicyVersion) => (
        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
          <OperationButton onClick={() => handleOperationClick("Edit", version)}>
            Edit
          </OperationButton>
        </Box>
      ),
    };

    return (
      <Box sx={{ p: 3}}>
        <CustomTable<PolicyVersion>
          columns={SUBTABLE_COLUMNS}
          data={row.versions}
          // Pagination is disabled for the subtable, but we still pass dummy values to satisfy the required props
          page={0}
          rowsPerPage={row.versions.length || 10}
          totalCount={row.versions.length}
          onPageChange={() => {}}
          onRowsPerPageChange={() => {}}
          getRowId={(version) => version.id}
          customRenderers={subtableRenderers}
          showPagination={false} // Hides the pagination footer
          tableBgColor="#fff"
        />
      </Box>
    );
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
            <CustomTable<PolicyData>
              columns={TABLE_COLUMNS}
              data={dummyData}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={dummyData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              expandable={true}
              renderExpandedRow={renderExpandedRow}
              selectable={false}
            />
          </Grid>

        </Grid>
      </Paper>

      <RenamePolicyModal
        open={isRenameModalOpen}
        onClose={() => {
          setIsRenameModalOpen(false);
          setRenamingPolicy(null);
        }}
        onSave={handleRenameSave}
        initialName={renamingPolicy?.policyName || ""}
      />

    </Box>
  );
}