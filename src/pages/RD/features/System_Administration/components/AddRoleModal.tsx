// src/pages/RD/features/System_Administration/components/AddRoleModal.tsx
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  IconButton,
  Button,
  Box,
  Chip,
  FormLabel,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import SideSearchtree from "@/components/SideSearchtree";

import { notify } from "@/utils/notify";
import { SimpleTreeView, TreeItem } from "@mui/x-tree-view";
import type { AddRoleForm, AddRoleModalProps, TreeItems } from "@/types/types";

// --- MOCK OPTIONS ---
const AUTHORITY_OPTIONS = [
  "Promotion Approval",
  "Admin",
  "Super Admin",
];


// --- Type definition for the form state ---


interface Role {
  id: number;
  name: string;
  permissions: number[];
  data: any[];
}


const initialFormState: AddRoleForm = {
  roleName: "",
  roleDesc: "",
  specialAuthority: [],
  permissionIdList: [],
  specialAuthorityList: [],
};

const RequiredLabel = ({ text }: { text: string }) => (
  <FormLabel
    component="legend"
    sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}
  >
    <span style={{ color: "red", marginRight: "3px" }}>*</span> {text}
  </FormLabel>
);

export default function AddRoleModal({
  open,
  onClose,
  onConfirm,
  initialData,
  menuTreeData,
  menuIdToPermissions,
  permissionToNodeId,
}: AddRoleModalProps) {
  const [form, setForm] = useState<AddRoleForm>(initialFormState);
  const [checkedMenuIds, setCheckedMenuIds] = useState<string[]>([...menuIdToPermissions.values()].flatMap(arr => arr.map(String)));


  console.log('initialData', initialData)

  // When initialData changes (e.g., editing a role), compute checkedMenuIds from existing permissionIds
  useEffect(() => {
    if (open && initialData) {
      // if (initialData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(initialData);
      const newChecked = new Set<string>();
      initialData.permissionIdList.forEach(permId => {
        const nodeId = permissionToNodeId.get(Number(permId));
        if (nodeId) newChecked.add(nodeId);
      });
      setCheckedMenuIds(Array.from(newChecked));
      // } else {
      //   setForm(initialFormState);
      //   setCheckedMenuIds([]);
      // }
    }
  }, [open, initialData, permissionToNodeId]);


  // const allPermissions = [...menuIdToPermissions.values()].flatMap(arr => arr.map(String));


  // const defaultIds = menuTreeData.flatMap(item => [
  //   `${item.id}`,
  //   ...(item.children?.map(child => `${child.id}`) || []),
  //   ...(item.children?.flatMap(child => child.children?.map(grand => `${grand.id}`)) || [])
  // ]);

  // --- Handlers ---
  const handleInputChange = (
    name: keyof AddRoleForm,
    value: string | string[] // Updated type to accept array
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handler to remove a specific chip from the multi-select field
  const handleChipDelete = (name: keyof AddRoleForm, chipToDelete: string) => {
    setForm((prev) => {
      const currentArray = prev[name] as string[];
      return { ...prev, [name]: currentArray.filter((item) => item !== chipToDelete) };
    });
  };

  const handleSubmit = () => {
    // 🟢 Updated validation to also check permissionIdList
    if (!form.roleName) {
      notify.warning("Please fill in all mandatory fields *");
      return;
    }
    const updatedForm: AddRoleForm = {
      ...form,
      permissionIdList: checkedMenuIds // ✅ stays string[]
    };
    onConfirm(updatedForm);
    handleClose();
  };

  const handleClose = () => {
    setForm(initialFormState);
    setCheckedMenuIds([]);
    onClose();
  };

  // Handle tree selection change
  const handleTreeCheck = (newCheckedIds: string[]) => {
    setCheckedMenuIds(newCheckedIds);
    const newPermissions = new Set<number>();   // 🟢 OPTIMIZED: Use a Set natively to prevent expensive array spreading in memory

    newCheckedIds.forEach(id => {
      if (id.startsWith('btn_')) {
        // Button node: extract permissionId
        newPermissions.add(Number(id.slice(4)));
      } else {
        // Menu node: get its descendant permissionIds
        const menuId = Number(id);
        const perms = menuIdToPermissions.get(menuId) || [];
        perms.forEach(p => newPermissions.add(p));
      }
    });

    handleInputChange('permissionIdList', Array.from(newPermissions).map(String));
  };

  const renderMenuLabel = (item: TreeItems, level: number) => {
    if (level !== 0) return item.label;

    const prefix = item.menuRoute?.toLowerCase().includes("srd")
      ? "[SRD] "
      : "[RD] ";

    return `${prefix}${item.label}`;
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={false} // Disables MUI's default breakpoints ('sm', 'md', etc.)
      scroll="body"
      PaperProps={{
        sx: {
          minWidth: "70vw",  // 80% of screen width
          maxWidth: "1200px" // Max width caps at 1200px
        }
      }}>
      {/* Title */}
      <DialogTitle
        sx={{
          m: 0,
          mb: 3,
          px: 2,
          py: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #eee",
        }}
      >
        <Typography
          variant="subtitle1"
          component="div"
          sx={{ fontWeight: 600 }}
        >
          {initialData ? "Edit Role" : "Add Role"}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* Form Content */}
      <DialogContent sx={{ p: 4, pt: 5 }}>
        <Grid container spacing={3} sx={{ maxWidth: 500, mx: "auto" }}>
          {/* Role Name */}

          <Grid size={{ xs: 12 }} >
            <RequiredLabel text="Role Name" />
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter role name"
              value={form.roleName}
              onChange={(e) => handleInputChange("roleName", e.target.value)}
            />
          </Grid>

          {/* Role Desc */}
          <Grid size={{ xs: 12 }}>
            <FormLabel
              component="legend"
              sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}
            >
              Role Desc
            </FormLabel>
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter role description"
              value={form.roleDesc}
              onChange={(e) => handleInputChange("roleDesc", e.target.value)}
            />
          </Grid>

          {/* Special Authority */}
          <Grid size={{ xs: 12 }}>
            <FormLabel
              component="legend"
              sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}
            >
              Special Authority
            </FormLabel>
            <FormControl fullWidth size="small">
              <Select
                multiple // Enables multi-selection
                displayEmpty
                value={form.specialAuthority}
                onChange={(e) =>
                  handleInputChange("specialAuthority", e.target.value as string[])
                }
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <Typography variant="body2" sx={{ color: "#aaa" }}>Please select</Typography>;
                  }
                  return (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip
                          key={value}
                          label={value}
                          size="small"
                          onDelete={() => handleChipDelete("specialAuthority", value)}
                          onMouseDown={(e) => e.stopPropagation()} // Prevents dropdown from opening when clicking 'x'
                          sx={{ height: 20, fontSize: "0.75rem" }}
                        />
                      ))}
                    </Box>
                  );
                }}
              >
                <MenuItem value="" disabled>
                  <Typography variant="body2" sx={{ color: "#aaa" }}>
                    Please select
                  </Typography>
                </MenuItem>

                {AUTHORITY_OPTIONS.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}

                {/* {initialData?.specialAuthorityList.map((opt: any, index) => (
                  <MenuItem key={index} value={opt}>
                    {opt || 'Promotion Approval'}
                  </MenuItem>
                ))} */}
              </Select>
            </FormControl>
          </Grid>

          {/* 🟢 Role Menu Section */}
          <Grid size={{ xs: 12 }}>
            <FormLabel
              component="legend"
              sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}
            >
              Role Menu
            </FormLabel>
            <Paper
              variant="outlined"
              sx={{ minheight: 300, p: 1, border: "none" }}
            >
              {/* 🟢 UPDATED: Instantiating your SideSearchtree component with new props */}
              {/* <SideSearchtree
                data={menuTreeData}
                isActiveSearch={false}
                showExpandCollapse={true} // Shows the Expand/Collapse buttons
                selectionMode="multiple"
                checkedIds={checkedMenuIds}
                renderLabel={renderMenuLabel}
                onCheck={handleTreeCheck}
              /> */}




              <SimpleTreeView
                selectedItems={checkedMenuIds}
                checkboxSelection
                multiSelect
                expansionTrigger="iconContainer"
                onSelectedItemsChange={(event, selectedIds) => {
                  if (!selectedIds) return;

                  // Recursive helper to find parents
                  const getParents = (nodes: typeof menuTreeData, targetId: string, parents: string[] = []): string[] | null => {
                    for (const node of nodes) {
                      if (node.id === targetId) return parents;
                      if (node.children) {
                        const result = getParents(node.children, targetId, [...parents, node.id]);
                        if (result) return result;
                      }
                    }
                    return null;
                  };

                  // Include parents for all selected nodes
                  const allSelectedWithParents = new Set<string>();

                  selectedIds.forEach((id) => {
                    allSelectedWithParents.add(id);
                    const parents = getParents(menuTreeData, id);
                    if (parents) parents.forEach((p) => allSelectedWithParents.add(p));
                  });

                  const finalSelectedIds = Array.from(allSelectedWithParents);

                  console.log("Selected IDs including parents:", finalSelectedIds);

                  setCheckedMenuIds(finalSelectedIds);
                  handleInputChange("permissionIdList", finalSelectedIds.map(String));
                }}
                sx={{
                  '& .css-1qch5wq-MuiTreeItem-content[data-selected]': {
                    backgroundColor: 'white'
                  }
                }}
              >
                {
                  menuTreeData.map((items) => {
                    const prefix = items.menuRoute?.toLowerCase().includes("srd") ? "[SRD]" : "[RD]";
                    return (
                      <TreeItem
                        itemId={items.id}
                        key={items.id}
                        label={`${prefix} ${items.label}`}
                        disableSelection
                      >
                        {items.children?.map((childItems) => (
                          <TreeItem itemId={childItems.id} key={childItems.id} label={childItems.label} >
                            {childItems.children?.map((grandChild) => (
                              <TreeItem itemId={grandChild.id} key={grandChild.id} label={grandChild.label} />
                            ))}
                          </TreeItem>
                        ))}
                      </TreeItem>
                    )
                  })
                }
              </SimpleTreeView>


              {/* <ul>
                {
                  checkedMenuIds.map((items) => (
                    <li>{items}
                    </li>
                  ))
                }
              </ul> */}

            </Paper>
          </Grid>
        </Grid>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{ color: "#666", borderColor: "#ccc", textTransform: "none", px: 3 }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            bgcolor: "#2F75EC",
            px: 3,
            textTransform: "none",
            "&:hover": { bgcolor: "#1e5abb" },
            boxShadow: "none",
          }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}