// src/pages/RD_Pages/Customer_Management/RoleAddOrEdit.tsx

import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box, Paper, Grid, Typography, TextField, MenuItem, Select, FormControl,
  Button, Table, TableHead, TableRow, TableCell, TableBody, Divider
} from "@mui/material";
import YesNoSwitch from "@/components/YesNoSwitch";
import CheckboxTree, { type TreeNode } from "@/components/CheckboxTree";


import { useGetDataQuery, useSendDataMutation } from "@/store/api/globalApi";
import { notify } from "@/utils/notify";


interface Country {
  id: number;
  name: string;
  countryCode: string;
}

interface EnumItem {
  id: number;
  enumCode: string;
  value: number;
  name: string;
}

interface ResourceNode {
  id: number;
  name: string;
  children?: ResourceNode[];
}

interface RoleResourceItem {
  id: number;
  children?: RoleResourceItem[];
}

// ------------------- MOCK DATA -------------------

// Translated Page Button Permissions
const PAGE_BUTTON_PERMISSIONS = [
  { key: "recentPrice", desc: "Recently View module show/hide" },
  { key: "productPriceAndStock", desc: "Product list price and stock show/hide" },
  { key: "detailBtns", desc: "Product detail page price show/hide" },
  { key: "productCheckbox", desc: "Product list ordering/inventory show/hide" },
  { key: "productShopCart", desc: "Shopping cart show/hide" },
  { key: "orderValue", desc: "Order list (My Order) Order Value show/hide" },
  { key: "orderDetailPrice", desc: "Order detail page price area show/hide" },
  { key: "showAskQuestion", desc: "Ask Question show/hide" },
  { key: "showSearchGoods", desc: "Portal global search icon show/hide" },
  { key: "showExplore", desc: "ePartner Explore module show/hide" },
  { key: "showMyCustomerValue", desc: "HOME Home page My Customer module show/hide (India)" },
  { key: "showClearanceRuleValue", desc: "Clearance Rule module show/hide (India)" },
  { key: "showSelectionCar", desc: "Product Selection Car show/hide" },
  { key: "showProductCompare", desc: "Product Compare show/hide" }
];


// ------------------- MAIN COMPONENT -------------------
export default function RoleAddOrEdit() {
  const location = useLocation();
  const navigate = useNavigate();

  // Mode can be 'add', 'edit', or 'clone' passed from the previous page
  const mode = location.state?.mode || 'add';
  const isEdit = mode === 'edit';
  const pageTitle = isEdit ? "Role Edit" : "Role Add";

  const [formData, setFormData] = useState({
    roles: "",
    countryName: "India",
    roleType: "User Defined",
    roleDescription: "",
  });

  // State for Hierarchical Checkboxes
  const [checkedPermissions, setCheckedPermissions] = useState<string[]>([]);

  // State for Page Button Permissions (Using Lazy Initialization)
  const [buttonPermissions, setButtonPermissions] = useState<Record<string, boolean>>(() => {
    const initialBtnState: Record<string, boolean> = {};
    PAGE_BUTTON_PERMISSIONS.forEach(btn => initialBtnState[btn.key] = false);
    return initialBtnState;
  });

  const [countryOptions, setCountryOptions] = useState<string[]>([]);
  const [roleTypeOptions, setRoleTypeOptions] = useState<string[]>([]);
  const [permissionTree, setPermissionTree] = useState<TreeNode[]>([]);
  const [ancestorsMap, setAncestorsMap] = useState<Map<string, string[]>>(new Map());
  const [isTreeLoading, setIsTreeLoading] = useState(true);

  const { data: roleDetailData } = useGetDataQuery(
    {
      service: "portal-user",
      url: "/access/mgr/GetRoleDetail",
      params: { id: location.state?.roleId },
      showToast: false,
    },
    { 
      skip: !location.state?.roleId,   // only fetch if roleId exists
      refetchOnMountOrArgChange: true  // Force refetch on mount
    } 
  );

  const { data: countriesData } = useGetDataQuery({
    service: "portal-base",
    url: "/shared/fetchAvlCountriesByAdmin",
    params: {},
    showToast: false,
  });

  const { data: enumData } = useGetDataQuery({
    service: "portal-base",
    url: "/shared/GetEnumList",
    params: { enumCode: "roleType" },
    showToast: false,
  });

  const { data: resourcesData, isLoading: resourcesLoading, error: resourcesError } = useGetDataQuery({
    service: "portal-user",
    url: "/access/mgr/GetAllResources",
    params: {},
    showToast: false,
  });

  const [addRole, { isLoading: isSaving }] = useSendDataMutation();
  const [updateRole, { isLoading: isUpdating }] = useSendDataMutation();

  useEffect(() => {
    if (resourcesData?.data && Array.isArray(resourcesData.data)) {
      const transformNode = (node: ResourceNode): TreeNode => ({
        id: String(node.id),
        label: node.name,
        children: node.children?.map(transformNode) || [],
      });
      const tree = resourcesData.data.map(transformNode);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPermissionTree(tree);
      setIsTreeLoading(false);

      // Build ancestors map for each node
      const map = new Map<string, string[]>();
      const buildAncestors = (nodes: TreeNode[], ancestors: string[] = []) => {
        nodes.forEach(node => {
          map.set(node.id, ancestors);
          const newAncestors = [...ancestors, node.id];
          if (node.children) buildAncestors(node.children, newAncestors);
        });
      };
      buildAncestors(tree);
      setAncestorsMap(map);
    } else if (resourcesData && !resourcesData.data) {
      setPermissionTree([]);
      setIsTreeLoading(false);
      setAncestorsMap(new Map());
    }
  }, [resourcesData]);

  useEffect(() => {
    if (countriesData?.data && Array.isArray(countriesData.data)) {
      const names = countriesData.data.map((country: Country) => country.name);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCountryOptions(names);
    }
  }, [countriesData]);

  useEffect(() => {
    if (enumData?.data && Array.isArray(enumData.data)) {
      const names = enumData.data.map((item: EnumItem) => item.name);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRoleTypeOptions(names);
    }
  }, [enumData]);


  useEffect(() => {
    if (roleDetailData?.data && (mode === 'edit' || mode === 'clone')) {
      const getCountryNameById = (countryId: number): string => {
        const country = countriesData?.data?.find((c: Country) => c.id === countryId);
        return country?.name || "";
      };

      const detail = roleDetailData.data;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        roles: detail.roleName,
        countryName: getCountryNameById(detail.countryId),
        roleType: detail.roleTypeDesc,
        roleDescription: detail.description || "",
      });

      // Pre‑fill the checked permissions (resource IDs)
      const collectResourceIds = (resources: RoleResourceItem[]): string[] => {
        let ids: string[] = [];
        resources.forEach(res => {
          ids.push(String(res.id));
          if (res.children && res.children.length) {
            ids = ids.concat(collectResourceIds(res.children));
          }
        });
        return ids;
      };
      const resourceIds = detail.resources ? collectResourceIds(detail.resources) : [];
      setCheckedPermissions(resourceIds);

      // Pre‑fill page button permissions
      if (detail.pagePermissionDTO) {
        setButtonPermissions(detail.pagePermissionDTO);
      }
    }
  }, [roleDetailData, mode, countriesData?.data]);


  const handleTreeToggle = useCallback((newCheckedArray: string[]) => {
    setCheckedPermissions(newCheckedArray);
  }, []);

  const handleBtnPermissionChange = (key: string, value: boolean) => {
    setButtonPermissions(prev => ({ ...prev, [key]: value }));
  };

  const getCountryId = (countryName: string): number => {
    const country = countriesData?.data?.find((c: Country) => c.name === countryName);
    return country?.id ?? 0;
  };

  const getRoleTypeValue = (roleTypeName: string): number => {
    const item = enumData?.data?.find((e: EnumItem) => e.name === roleTypeName);
    return item?.value;
  };

  const handleSave = async () => {
    console.log("Saving Data:", { formData, checkedPermissions, buttonPermissions });
    // Validation
    if (!formData.roles) {
      notify.warning("Please enter a Role name");
      return;
    }

    const countryId = getCountryId(formData.countryName);
    if (!countryId) {
      notify.warning("Please select a valid country");
      return;
    }

    const roleTypeValue = getRoleTypeValue(formData.roleType);
    if (formData.roleType && roleTypeValue === undefined) {
      notify.warning("Please select a valid role type");
      return;
    }

    const activeButtonPermissions = Object.fromEntries(
      Object.entries(buttonPermissions).filter(([, value]) => value === true)
    );

    // Compute all resource IDs including ancestors
    const allResourceIds = new Set<string>(checkedPermissions);
    checkedPermissions.forEach(id => {
      const ancestors = ancestorsMap.get(id) || [];
      ancestors.forEach(ancestor => allResourceIds.add(ancestor));
    });

    // Base payload (common for add and update)
    const basePayload = {
      roleName: formData.roles,
      countryId: countryId,
      type: roleTypeValue,
      description: formData.roleDescription,
      resourceIds: Array.from(allResourceIds),
      pagePermissionDTO: activeButtonPermissions,
    };

    try {
      let result;
      if (mode === 'edit') {
        // Update existing role
        const payload = {
          service: "portal-user",
          url: "/access/mgr/UpdateRole",
          method: "POST",
          body: {
            id: String(location.state?.roleId), // role ID as string
            ...basePayload,
          },
          showToast: false,
        };
        result = await updateRole(payload).unwrap();
      } else {
        // Add new role (add & clone modes)
        const payload = {
          service: "portal-user",
          url: "/access/mgr/AddRole",
          method: "POST",
          body: basePayload,
          showToast: false,
        };
        result = await addRole(payload).unwrap();
      }

      if (result.success || result.code === 200) {
        notify.success(mode === 'edit' ? "Role updated successfully" : "Role added successfully");
        navigate('/userManage/RoleManagement');
      } else {
        notify.error(result.failMsg || "Failed to save role");
      }
    } catch (err) {
      console.error("Save role error:", err);
      notify.error("An error occurred while saving the role");
    }
  };

  return (
    <Box sx={{ pb: 5 }}>
      <Paper elevation={0} sx={{ p: 4, borderRadius: 1, border: "1px solid #E1E4E8" }}>
        {/* Title */}
        <Typography sx={{ fontWeight: 700, fontSize: "1rem", mb: 2, color: '#353535' }}>
            {pageTitle}
        </Typography>

        <Divider sx={{ mb: 4 }} />
        
        {/* Top 4 Fields */}
        <Grid container spacing={4} sx={{ mb: 5 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: '#555' }}><span style={{ color: 'red' }}>*</span> Roles</Typography>
            <TextField 
              fullWidth size="small" 
              value={formData.roles} 
              onChange={e => setFormData({ ...formData, roles: e.target.value })} 
              placeholder="Please Input"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: '#555' }}>Country Name</Typography>
            <FormControl fullWidth size="small">
              <Select value={formData.countryName} onChange={e => setFormData({ ...formData, countryName: e.target.value })}>
                {countryOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: '#555' }}>Role Type</Typography>
            <FormControl fullWidth size="small">
              <Select value={formData.roleType} onChange={e => setFormData({ ...formData, roleType: e.target.value })}>
                {roleTypeOptions.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: '#555' }}>Role Description</Typography>
            <TextField 
              fullWidth size="small" 
              value={formData.roleDescription} 
              onChange={e => setFormData({ ...formData, roleDescription: e.target.value })} 
              placeholder="Please Input"
            />
          </Grid>
        </Grid>

        <Divider sx={{ mb: 4 }} />

        {/* Permissions Sections */}
        <Grid container spacing={4}>
          
          {/* Left: Role Permission Tree */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Role Permission :</Typography>
            <Box sx={{ border: '1px solid #E1E4E8', borderRadius: 1, p: 2, minHeight: 400, bgcolor: '#FAFAFA' }}>
              {resourcesLoading || isTreeLoading ? (
                <Typography variant="body2" sx={{ textAlign: 'center', py: 4 }}>Loading permissions...</Typography>
              ) : resourcesError ? (
                <Typography variant="body2" color="error" sx={{ textAlign: 'center', py: 4 }}>
                  Failed to load permission tree. Please try again.
                </Typography>
              ) : permissionTree.length === 0 ? (
                <Typography variant="body2" sx={{ textAlign: 'center', py: 4 }}>No permissions available</Typography>
              ) : (
                <CheckboxTree 
                  data={permissionTree} 
                  checked={checkedPermissions} 
                  onCheckChange={handleTreeToggle} 
                />
              )}
            </Box>
          </Grid>

          {/* Right: Page Button Permission Table */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Page Button Permission</Typography>
            <Box sx={{ border: '1px solid #E1E4E8', borderRadius: 1, overflow: 'hidden' }}>
              <Table size="medium">
                <TableHead sx={{ bgcolor: '#F7F8FA' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, width: '25%' }}>Key</TableCell>
                    <TableCell sx={{ fontWeight: 600, width: '55%' }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 600, width: '20%', textAlign: 'center' }}>Permission</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {PAGE_BUTTON_PERMISSIONS.map((row) => (
                    <TableRow key={row.key} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ color: '#555' }}>{row.key}</TableCell>
                      <TableCell sx={{ color: '#555' }}>{row.desc}</TableCell>
                      <TableCell align="center">
                        <YesNoSwitch 
                        //   size="small"
                          checked={!!buttonPermissions[row.key]} 
                          onChange={(e) => handleBtnPermissionChange(row.key, e.target.checked)} 
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Grid>
        </Grid>

        {/* Footer Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 5 }}>
          <Button 
            variant="outlined" 
            onClick={() => navigate(-1)} 
            sx={{ color: '#666', borderColor: '#ccc', px: 4, textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={isSaving || isUpdating}
            sx={{ px: 4, textTransform: 'none' }}
          >
            {isSaving || isUpdating ? "Saving..." : "Confirm"}
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}