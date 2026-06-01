// src/pages/RD_Pages/Customer_Management/RoleManagement.tsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Grid, Tooltip, CircularProgress, Typography } from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import type { RoleData, TableColumnConfig } from "@/types/types";
import { formatTimestamp } from "@/utils/formatTimestamp";
import { notify } from "@/utils/notify";

import { useGetDataQuery } from "@/store/api/globalApi";
import { useSendDataMutation } from "@/store/api/globalApi";
import ConfirmationModal from "@/components/ConfirmationModal";



interface Country {
  id: number;
  name: string;
  countryCode: string;
}

// ------------------------------------------ Mock Data & Constants ------------------------------------------

const ROLE_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "roles", label: "Roles", minWidth: 200 },
  { id: "country", label: "Country", minWidth: 150 },
  { id: "roleType", label: "Role Type", minWidth: 200 },
  { id: "description", label: "Description", minWidth: 150 },
  { id: "creationTime", label: "CreationTime", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 200, align: "center" },
];


// ------------------------------------------ Main Component ------------------------------------------
export default function RoleManagement() {

  const navigate = useNavigate();

  // State for Table Data
  const [countryOptions, setCountryOptions] = useState<string[]>([]);
  const [roleList, setRoleList] = useState<RoleData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [fetchRoles, { isLoading: rolesLoading, isError: rolesError }] = useSendDataMutation();
  const [deleteRole] = useSendDataMutation();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<number | null>(null);

  const { data: countriesData } = useGetDataQuery({
    service: "portal-base",
    url: "/shared/fetchAvlCountriesByAdmin",
    params: {},      // no query parameters needed
    showToast: false // disable automatic success/error toasts for this background fetch
  });

  useEffect(() => {
    if (countriesData?.data && Array.isArray(countriesData.data)) {
      const names = countriesData.data.map((country: Country) => country.name);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCountryOptions(names);
    }
  }, [countriesData]);


  // State for Search Form
  const [form, setForm] = useState<Record<string, string>>({
    roles: "",
    countryName: "",
  });

  const [searchParams, setSearchParams] = useState({
    roleName: "",
    countryId: 0,
  });

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayedRows = roleList;

  // --- Handlers ---
  const handleSearch = () => {
    // Build search params from current form values
    const selectedCountry = countriesData?.data?.find((c: Country) => c.name === form.countryName);
    setSearchParams({
      roleName: form.roles,
      countryId: selectedCountry?.id ?? 0,
    });
    setPage(0);
  };

  const handleReset = () => {
    setForm({ roles: "", countryName: "" });
    setSearchParams({ roleName: "", countryId: 0 });
    setPage(0);
  };

  useEffect(() => {
    if (!countriesData?.data) return;

    // Helper functions used only inside effect
    const getCountryName = (countryId: number): string => {
      const country = countriesData.data.find((c: Country) => c.id === countryId);
      return country?.name || "";
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const transformRoleItem = (item: any): RoleData => ({
      id: item.id,
      roles: item.roleName,
      country: getCountryName(item.countryId),
      roleType: item.roleTypeDesc,
      description: item.description,
      creationTime: formatTimestamp(item.creationTime),
    });

    const loadRoles = async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const condition: any = {};
      if (searchParams.roleName) condition.roleName = searchParams.roleName;
      if (searchParams.countryId) condition.countryId = searchParams.countryId;

      const payload = {
        service: "portal-user",
        url: "/manage/role/queryPage",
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

      try {
        const result = await fetchRoles(payload).unwrap();
        if (result.success || result.code === 200) {
          const list = result.data?.list || [];
          const transformed = list.map(transformRoleItem);
          setRoleList(transformed);
          setTotalCount(result.data?.totalSize || 0);
        } else {
          notify.error(result.message || "Failed to load roles");
        }
      } catch (err) {
        console.error("Role fetch error:", err);
        notify.error("An error occurred while loading roles");
      }
    };

    loadRoles();
  }, [page, rowsPerPage, searchParams, countriesData, fetchRoles]);

  const handleDeleteClick = (roleId: number) => {
    setRoleToDelete(roleId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!roleToDelete) return;
    
    const payload = {
      service: "portal-user",
      url: "/access/mgr/DeleteRole",
      method: "POST", 
      params: { id: roleToDelete },
      showToast: false,
    };
    
    try {
      const result = await deleteRole(payload).unwrap();
      if (result.success || result.code === 200) {
        notify.success("Role deleted successfully");
        setDeleteConfirmOpen(false);
        setRoleToDelete(null);
        // Refresh the list – reset page to 0 (triggers re-fetch)
        setPage(0);
      } else {
        notify.error(result.failMsg || "Failed to delete role");
      }
    } catch (err) {
      console.error("Delete role error:", err);
      notify.error("An error occurred while deleting the role");
    }
  };

  // ------------------ Configurations for Lego Blocks ------------------
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "roles", label: "Roles", type: "text" },
    { name: "countryName", label: "Country Name", type: "select", options: countryOptions },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Add", 
      variant: "contained", 
      onClick: () => navigate('/userManage/roleAddOrEdit', { state: { mode: 'add' } })
    },
  ];

  const tableRenderers = {
    roleType: (row: RoleData) => {
      const isDefaultRole = row.roleType !== "User Defined";
      
      return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {row.roleType}
          {isDefaultRole && (
            <Tooltip title="Default Role Type" arrow placement="top">
              <VerifiedUserIcon sx={{ fontSize: 14, color: "#1890ff", ml: '2px' }} />
            </Tooltip>
          )}
        </Box>
      );
    },
    
    operation: (row: RoleData) => {
      // Logic check: Is this a default role type?
      const isDefaultRole = row.roleType !== "User Defined";

      return (
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <OperationButton 
            onClick={() => navigate('/userManage/roleAddOrEdit', { state: { mode: 'clone', roleId: row.id } })}
          >
            Clone
          </OperationButton>
          
          <OperationButton 
            onClick={() => navigate('/userManage/roleAddOrEdit', { state: { mode: 'edit', roleId: row.id } })}
          >
            Edit
          </OperationButton>

          {/* Conditional Tooltip for the Delete button */}
          <Tooltip 
            title={isDefaultRole ? "Default Role Types cannot be deleted." : ""} 
            placement="top"
            arrow
          >
            {/* The span wrapper is REQUIRED for the Tooltip to work on a disabled button */}
            <span style={{ cursor: isDefaultRole ? 'not-allowed' : 'pointer' }}>
              <OperationButton 
                onClick={() => handleDeleteClick(Number(row.id))}
                disabled={isDefaultRole}
                style={{ 
                  // Add some inline styling to make it visually look disabled
                  opacity: isDefaultRole ? 0.5 : 1,
                  pointerEvents: isDefaultRole ? 'none' : 'auto' // Prevents clicking but allows span to catch hover
                }}
              >
                Delete
              </OperationButton>
            </span>
          </Tooltip>
        </Box>
      );
    }
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 1. Search Section (Primary only, no fold button) */}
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
            {rolesLoading && (
              <Box sx={{ textAlign: "center", p: 3 }}>
                <CircularProgress />
              </Box>
            )}
            {rolesError && (
              <Typography color="error" sx={{ textAlign: "center", p: 3 }}>
                Failed to load roles. Please try again.
              </Typography>
            )}
            {!rolesLoading && !rolesError && (
              <CustomTable<RoleData>
                columns={ROLE_TABLE_COLUMNS}
                data={displayedRows}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={setPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                getRowId={(row) => row.id}
                customRenderers={tableRenderers}
                expandable={false}
              />
            )}
          </Grid>

        </Grid>

        <ConfirmationModal
          open={deleteConfirmOpen}
          message="Are you sure you want to delete this role? This action cannot be undone."
          onConfirm={handleConfirmDelete}
          onClose={() => {
            setDeleteConfirmOpen(false);
            setRoleToDelete(null);
          }}
          confirmText="Delete"
          cancelText="Cancel"
        />

      </Paper>
    </Box>
  );
}