// src/pages/RD/features/System_Administration/pages/SystemRoles.tsx

import { useState, useMemo, useEffect } from "react";
import { Box, Paper, Grid, CircularProgress, Typography } from "@mui/material";

import type { MenuItem } from '@/types/auth';
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { type TreeItem } from '@/components/SideSearchtree';
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";
import { formatTimestamp } from '@/utils/formatTimestamp';
import { notify } from '@/utils/notify';

import AddRoleModal from "../components/AddRoleModal";

import {
  useGetAllRolesQuery,
  useGetUserOrganizeListQuery,
  useAddOrUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetRoleMenusQuery,
} from '@/store/api/roleApi';
import { useGetAllMenusByRolesQuery } from '@/store/api/authApi';

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { AddOrUpdateRoleRequest, AddRoleForm, RoleMenuItem, RoleTableRow, TableColumnConfig } from "@/types/types";



// ------------------------------------------ Constants ------------------------------------------
const ROLE_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "roleId", label: "ID", minWidth: 100 },
  { id: "roleName", label: "Role Name", minWidth: 150 },
  { id: "roleDesc", label: "Role Desc", minWidth: 200 },
  { id: "addTime", label: "Add Time", minWidth: 120 },
  { id: "creator", label: "Creator", minWidth: 120 },
  { id: "updateTime", label: "Update Time", minWidth: 120 },
  { id: "lastModify", label: "Last Modify", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 180, align: "center" },
];


// Helper to convert menu API response to TreeItem and permission maps
const processMenuData = (menus: MenuItem[]) => {
  const tree: TreeItem[] = [];
  const menuIdToPermissions = new Map<number, number[]>();
  const permissionToNodeId = new Map<number, string>();

  const getCleanedLabel = (desc: string | null, parentLabel?: string): string => {
    if (!desc) return '';
    if (parentLabel && desc.startsWith(parentLabel + '-')) {
      return desc.slice(parentLabel.length + 1).trim();
    }
    return desc;
  };

  const build = (item: MenuItem, parentLabel?: string): TreeItem => {
    const nodeId = item.menuId;
    const nodePermissionId = item.permissionId;

    if (nodePermissionId !== null) {
      permissionToNodeId.set(nodePermissionId, String(nodeId));
    }

    const label = getCleanedLabel(item.menuName, parentLabel) || 'Untitled';

    // Build children: first menu children, then buttons
    const menuChildren = item.childMenuDTOList?.map(child => build(child, label)) ?? [];

    const buttonNodes: TreeItem[] = [];
    const buttonList = item.buttonDTOList as Array<{
      buttonId: number;
      buttonName: string;
      buttonCode: string;
      buttonSort: number;
      permissionId: number | null;
    }> | undefined;

    if (buttonList) {
      buttonList.forEach(button => {
        if (button.permissionId !== null) {
          const btnNodeId = `${button.permissionId}`;
          buttonNodes.push({
            id: btnNodeId,
            label: button.buttonName,
            children: undefined,
          });
          permissionToNodeId.set(button.permissionId, btnNodeId);
        }
      });
    }

    const children = [...menuChildren, ...buttonNodes];

    // Gather all descendant permissionIds
    const allPermissions: number[] = [];
    if (nodePermissionId !== null) allPermissions.push(nodePermissionId);

    menuChildren.forEach(child => {
      const childPermissions = menuIdToPermissions.get(Number(child.id)) || [];
      allPermissions.push(...childPermissions);
    });

    buttonNodes.forEach(btnNode => {
      if (btnNode.id.startsWith('btn_')) {
        const permId = Number(btnNode.id.slice(4));
        allPermissions.push(permId);
      }
    });

    menuIdToPermissions.set(nodeId, allPermissions);

    return {
      id: String(nodeId),
      label,
      children: children.length ? children : undefined,
      menuRoute: item.menuRoute
    };
  };

  menus.forEach(menu => {
    tree.push(build(menu));
  });

  return { tree, menuIdToPermissions, permissionToNodeId };
};

// Helper to extract permission IDs from roleMenus response
const extractPermissionIdsFromRoleMenus = (menus: RoleMenuItem[]): number[] => {
  const ids: number[] = [];
  const traverse = (item: RoleMenuItem) => {
    // collect menu permissionId
    if (item.permissionId !== null && item.permissionId !== undefined) {
      ids.push(item.permissionId);
    }

    // collect button permissionIds
    if (item.buttonDTOList) {
      item.buttonDTOList.forEach(btn => {
        if (btn.permissionId !== null && btn.permissionId !== undefined) {
          ids.push(btn.permissionId);
        }
      });
    }

    // recurse into children
    if (item.childMenuDTOList) {
      item.childMenuDTOList.forEach(traverse);
    }
  };
  menus.forEach(traverse);
  return ids;
};


// ------------------------------------------ Main Component ------------------------------------------
export default function SystemRoles() {
  // Pagination state (client-side)
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<AddRoleForm | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [editingRoleId, setEditingRoleId] = useState<number | null>(null);

  const [checkedMenuIds, setCheckedMenuIds] = useState<string[]>([]);

  // Fetch roles
  const {
    data: rolesData,
    isLoading: isLoadingRoles,
    isError: isRolesError,
    error: rolesError,
    refetch
  } = useGetAllRolesQuery();


  // Fetch menu permissions 
  const { data: menusData } = useGetAllMenusByRolesQuery({ showAll: true, saleOrganizeId: "", adminId: "" });
  console.log('data', menusData)

  // Fetch role menus when editing
  const { data: roleMenusData, isLoading: isLoadingRoleMenus, isFetching, refetch: refetchRoleMenuData } = useGetRoleMenusQuery(editingRoleId!, {
    skip: !editingRoleId,
    refetchOnMountOrArgChange: true,
  });

  // console.log('roleMenusData', roleMenusData?.data)


  const [addOrUpdateRole, { isLoading: isSaving }] = useAddOrUpdateRoleMutation();

  const [deleteRole, { isLoading: isDeleting }] = useDeleteRoleMutation();

  const { tree: menuTree, menuIdToPermissions, permissionToNodeId } = useMemo(() => {
    if (!menusData?.data) return { tree: [], menuIdToPermissions: new Map(), permissionToNodeId: new Map() };
    return processMenuData(menusData.data);
  }, [menusData]);

  // Fetch organization list (currently not in use, may be used later)
  const {
    // data: _organizeData, 
    isLoading: isLoadingOrganize
  } = useGetUserOrganizeListQuery();

  // When role menus data arrives, set the editing role and open the modal
  useEffect(() => {
    if (roleMenusData?.data && editingRoleId && !isFetching) {
      const originalRole = rolesData?.data.find(r => r.roleId === editingRoleId);
      if (originalRole) {
        const permissionIds = extractPermissionIdsFromRoleMenus(roleMenusData.data);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEditingRole({
          roleId: originalRole.roleId,
          roleName: originalRole.roleName,
          roleDesc: originalRole.roleDesc ?? '',
          specialAuthority: originalRole.specialAuthorityList || [],
          permissionIdList: permissionIds.map(String),
          specialAuthorityList: originalRole.specialAuthorityList || []
        });
        // setEditingRoleId(null); // reset so we don't fetch again
      }
    }
  }, [roleMenusData, editingRoleId, rolesData, isFetching]);

  const isLoading = isLoadingRoles || isLoadingOrganize || isSaving || isDeleting || isLoadingRoleMenus;

  // Transform API response to table data structure
  const tableData = useMemo((): RoleTableRow[] => {
    if (!rolesData?.data) return [];
    return rolesData.data.map((role) => ({
      id: role.roleId,
      roleId: role.roleId,
      roleName: role.roleName,
      roleDesc: role.roleDesc ?? '—',
      addTime: formatTimestamp(role.creationTime),
      creator: role.createdBy ?? '—',
      updateTime: formatTimestamp(role.modificationTime),
      lastModify: role.modifiedBy ?? '—',
    }));
  }, [rolesData]);

  const displayedRows = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const totalCount = tableData.length;

  const handleOperationClick = (action: string, row: RoleTableRow) => {
    if (action === 'Edit') {
      setEditingRoleId(row.roleId);
      setIsAddModalOpen(true);
      refetchRoleMenuData()
    } else if (action === 'Delete') {
      setSelectedRoleId(row.roleId);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirm = async (formData: AddRoleForm) => {
    try {
      const permissionIdList = (formData.permissionIdList ?? []).map(Number);

      const payload: AddOrUpdateRoleRequest = {
        roleName: formData.roleName,
        roleDesc: formData.roleDesc,
        specialAuthorityList: formData.specialAuthority,
        permissionIdList,
        ...(formData.roleId && { roleId: formData.roleId })
      };

      // console.log('payload Ids', permissionIdList)

      if (formData.roleId) {
        payload.roleId = formData.roleId;
      }

      const result = await addOrUpdateRole(payload).unwrap();

      if (result.success) {
        notify.success(formData.roleId ? "Role updated successfully." : "Role added successfully.");
        refetch();               // refresh the role table
        if (formData.roleId) {
          refetchRoleMenuData()
        }
        setIsAddModalOpen(false);
        // setEditingRole(null);
        // console.log('payload', payload)
      } else {
        notify.error(result.errorMessage || "Operation failed.");
      }
    } catch (err: unknown) {
      console.error('Role operation error:', err);
      const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
      notify.error(errorMessage);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedRoleId) return;
    try {
      const roleToDelete = rolesData?.data.find(r => r.roleId === selectedRoleId);
      const result = await deleteRole({
        roleId: selectedRoleId,
        roleName: roleToDelete?.roleName || '',
      }).unwrap();

      if (result.success) {
        notify.success('Role deleted successfully.');
        refetch(); // refresh the table
        setIsDeleteModalOpen(false);
        setSelectedRoleId(null);
      } else {
        notify.error(result.errorMessage || result.message || 'Failed to delete role.');
      }
    } catch (err: unknown) {
      console.error('Delete role error:', err);
      const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
      notify.error(errorMessage);
    }
  };

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: '+ Add Role',
      variant: 'contained',
      onClick: () => {
        setEditingRole(null);
        setIsAddModalOpen(true);
      },
    },
  ];

  const tableRenderers = {
    operation: (row: RoleTableRow) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick('Edit', row)}>
          Edit
        </OperationButton>
        <OperationButton onClick={() => handleOperationClick('Delete', row)}>
          Delete
        </OperationButton>
      </Box>
    ),
  };

  const getErrorMessage = (error: FetchBaseQueryError | SerializedError): string => {
    if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
      return (error.data as { message: string }).message;
    }
    if ('message' in error && error.message) {
      return error.message;
    }
    return 'Failed to load roles.';
  };

  isLoading && (
    <Box sx={{ textAlign: 'center', p: 3 }}>
      <CircularProgress />
    </Box>
  )

  !isLoading && isRolesError && (
    <Typography color="error" sx={{ textAlign: 'center', p: 3 }}>
      {getErrorMessage(rolesError)}
    </Typography>
  )

  return (
    <Box sx={{ boxShadow: '0 0 10px rgba(0, 21, 41, 0.08)' }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: '#fff' }}>
        <Grid container direction="column" spacing={2}>
          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: '100%', minWidth: 0 }}>
            <CustomTable<RoleTableRow>
              columns={ROLE_TABLE_COLUMNS}
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={totalCount}
              onPageChange={(newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              expandable={false}
              selectable={false}
            />
          </Grid>
        </Grid>
      </Paper>

      <AddRoleModal
        open={isAddModalOpen}
        initialData={editingRole}
        menuTreeData={menuTree}
        menuIdToPermissions={menuIdToPermissions}
        permissionToNodeId={permissionToNodeId}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingRole(null);
        }}
        onConfirm={handleConfirm}
      />

      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        message="Are you sure to delete this role data?"
      />
    </Box>
  );
}