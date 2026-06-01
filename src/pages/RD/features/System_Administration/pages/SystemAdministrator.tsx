// src/pages/RD/features/System_Administration/pages/SystemAdministrator.tsx

import { useState, useRef, useEffect } from "react";
import { Box, Paper, Grid, Chip, Typography, Tooltip } from "@mui/material";
import { Add } from "@mui/icons-material";
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import AddAdminModal, { type AddAdminForm } from "../components/AddAdminModal";
import { useLazyGetDataQuery, useSendDataMutation } from "@/store/api/globalApi";
import ConfirmationModal from "@/components/ConfirmationModal";
import toast from "react-hot-toast";
import type { SystemAdminData, TableColumnConfig } from "@/types/types";

// ------------------------------------------ Table Columns ------------------------------------------
const ADMIN_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "adminId", label: "Admin Unique ID", minWidth: 150 },
  { id: "adminName", label: "Name", minWidth: 150 },
  { id: "roleNames", label: "Role", minWidth: 150 },
  { id: "adminEmailCipher", label: "Email", minWidth: 200 },
  { id: "saleOrgIDs", label: "Sales Org", minWidth: 150 },
  { id: "userIds", label: "User ID", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 180, align: "center" },
];

// ------------------------------------------ Main Component ------------------------------------------
export default function SystemAdministrator() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AddAdminForm | null>(null);
  const [recordsData, setRecordsData] = useState<SystemAdminData[]>([]);
  const [page, setPage] = useState(0);
  const [disableSync, setDisableSync] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rolelist, setRoleList] = useState<{ roleName: string; roleId: string }[]>([]);
  const [hierarchylist, setHierarchyOptions] = useState<any[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteRow, setDeleteRow] = useState<string | number>();
  const originalRecordsData = useRef<SystemAdminData[]>([]);

  const [form, setForm] = useState<Record<string, string>>({
    adminId: "",
    adminName: "",
    roleName: "",
  });

  const [sendData] = useSendDataMutation();
  const [fetchData] = useLazyGetDataQuery();

  // ------------------------------------------ Fetch Table Data ------------------------------------------
  const fetchRegions = async (customForm = form) => {
    try {
      const payload = {
        pagination: { current: 1, pageSize: rowsPerPage },
        condition: {
          adminId: customForm.adminId,
          adminName: customForm.adminName,
          roleName: customForm.roleName,
        },
      };

      const res = await sendData({
        service: "b2b-user",
        url: "/adminManage/admin/list",
        method: "POST",
        body: payload,
        headers: {
          Authorization: "Bearer xyz",
          "x-session-buid": 5,
        },
        showToast: false,
      }).unwrap();

      const list = res?.data?.list || [];
      setRecordsData(list);
      originalRecordsData.current = list;
      setPage(0);
      return list;
    } catch {
      return [];
    }
  };

  // ------------------------------------------ Fetch Role & Hierarchy Lists ------------------------------------------
  const handleGetRoles = async () => {
    try {
      const res = await fetchData({
        service: "b2b-user",
        url: "/adminManage/role/listAll",
        params: {},
        showToast: false,
      }).unwrap();

      const roles = res.data.map((item: any) => ({
        roleName: item.roleName || item.id,
        roleId: item.roleId || item.id,
      }));
      setRoleList(roles);
    } catch {}
  };

  const handleGetHierarchy = async () => {
    try {
      const res = await fetchData({
        service: "portal-base",
        url: "/business-unit/mgr/GetAllBusinessUnitNodes",
        params: {},
        showToast: false,
      }).unwrap();

      const formattedData = res.data.map((item: any) => ({
        id: String(item.id),
        name: item.name,
        children: (item.children || []).map((child: any) => ({
          id: String(child.id),
          name: child.name,
          children: child.children || [],
        })),
      }));

      setHierarchyOptions(formattedData);
    } catch {}
  };

  const handleGetUserOrgList = async () => {
    try {
      await fetchData({
        service: "b2b-user",
        url: "/userManage/getUserOrganizeList",
        params: {},
        showToast: false,
      }).unwrap();
    } catch {}
  };

  useEffect(() => {
    fetchRegions();
    handleGetRoles();
    handleGetUserOrgList();
    handleGetHierarchy();
  }, []);

  // ------------------------------------------ Helpers ------------------------------------------
  const getHierarchyItem = (arr: any[], id: number) => {
    for (const item of arr) {
      if (Number(item.id) === Number(id)) return { id: item.id, label: item.label };
      if (item.children) {
        const found = getHierarchyItem(item.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const handleDelete = async () => {
    if (!deleteRow) return;
    try {
      const res = await sendData({
        service: "b2b-user",
        url: "/adminManage/admin/delete",
        method: "POST",
        body: { adminId: deleteRow },
        headers: {
          Authorization: "Bearer xyz",
          "x-session-buid": 5,
        },
        showToast: true,
      }).unwrap();

      if (res.success) {
        toast.success("Deleted Successfully");
        setIsDeleteModalOpen(false);
        fetchRegions();
      } else {
        toast.error("Delete failed");
      }
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleOperationClick = async (action: string, row: SystemAdminData) => {
    if (action === "Edit") {
      const res = await fetchData({
        service: "portal-base",
        url: "/businessUnitAdminManage/getAdminMultiBusinessUnitId",
        params: { adminId: row.adminId },
        showToast: false,
      }).unwrap();

      const data = getHierarchyItem(hierarchylist, res.data[0]);
      const formDataToEdit: AddAdminForm = {
        adminId: row.adminId,
        name: row.adminName,
        email: row.adminEmailCipher,
        userId: [""],
        position: row.positionList,
        hierarchyAuthority: data ? [data] : [],
        mobile: row.adminMobileCipher,
        roles: rolelist.filter((role) => row.roleNames.includes(role.roleName)),
      };

      setDisableSync(true);
      setEditingAdmin(formDataToEdit);
      setIsAddModalOpen(true);
    } else if (action === "Delete") {
      setDeleteRow(row.adminId);
      setIsDeleteModalOpen(true);
      setDisableSync(false);
    }
  };

  // ------------------------------------------ Table Renderers ------------------------------------------
  const tableRenderers = {
    userId: (row: SystemAdminData) => {
      const ids = row.userId || [];
      const displayIds = ids.slice(0, 2);
      const remainingCount = ids.length - 2;

      return (
        <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", alignItems: "center" }}>
          {displayIds.map((id) => (
            <Chip
              key={id}
              label={id}
              size="small"
              sx={{ height: 22, fontSize: "0.75rem", bgcolor: "#f0f2f5", color: "#333" }}
            />
          ))}
          {remainingCount > 0 && (
            <Tooltip title={ids.join(", ")} arrow placement="top">
              <Typography
                variant="caption"
                sx={{ color: "#1890ff", fontSize: "0.75rem", ml: 0.5, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
              >
                +{remainingCount} more
              </Typography>
            </Tooltip>
          )}
        </Box>
      );
    },
    operation: (row: SystemAdminData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  const displayedRows = recordsData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // ------------------------------------------ Search & CTA Configs ------------------------------------------
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "adminId", label: "Admin Unique ID", type: "text" },
    { name: "adminName", label: "Name", type: "text" },
    { name: "roleName", label: "Role", type: "select", options: rolelist },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add Admin",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        setEditingAdmin(null);
        setIsAddModalOpen(true);
        setDisableSync(false);
      },
    },
  ];

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            hasFoldButton={false}
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={() => fetchRegions()}
            onReset={() => {
              const resetForm = { adminId: "", adminName: "", roleName: "" };
              setForm(resetForm);
              fetchRegions(resetForm);
            }}
          />

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<SystemAdminData>
              columns={ADMIN_TABLE_COLUMNS}
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={recordsData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.adminId}
              customRenderers={tableRenderers}
              expandable={false}
              selectable={false}
            />
          </Grid>
        </Grid>
      </Paper>

      <AddAdminModal
        open={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingAdmin(null);
        }}
        initialData={editingAdmin}
        roleOptions={rolelist}
        hierarchyOptions={hierarchylist}
        disableSync={disableSync}
        refreshTable={fetchRegions}
        onConfirm={() => {
          setIsAddModalOpen(false);
          setEditingAdmin(null);
        }}
      />

      <ConfirmationModal
        open={isDeleteModalOpen}
        message="Are you sure you want to delete?"
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
      />
    </Box>
  );
}