
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  IconButton,
  Button,
  FormLabel,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

// import DndSideSearchtree, { type TreeItem } from "@/components/DndSideSearchtree";
import DndSideSearchtree, { type TreeItem } from "./DndSideSearchtree";

// --- Type definition for the form state ---
export interface AddRoleForm {
  roleId?: number;
  roleName: string;
  roleDesc: string;
  specialAuthority: string[];
  menuPermissions: string[];
}

const initialFormState: AddRoleForm = {
  roleName: "",
  roleDesc: "",
  specialAuthority: [],
  menuPermissions: [],
};

interface AddRoleModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (
    dropInfo: { nodeId: string; parentId: string | null } | null,
  ) => void;
  onReset: () => void;
  initialData?: AddRoleForm | null;
  menuTreeData: TreeItem[];
  menuIdToPermissions?: Map<number, number[]>;
  permissionToNodeId?: Map<number, string>;
  enableDnd?: boolean;
}

const RequiredLabel = ({ text }: { text: string }) => (
  <FormLabel
    component="legend"
    sx={{ mb: 1, color: "#555", fontSize: "0.85rem", fontWeight: 500 }}
  >
    <span style={{ color: "red", marginRight: "3px" }}>*</span> {text}
  </FormLabel>
);



export default function RegionStructureModifyModal({
  open,
  onClose,
  onConfirm,
  onReset,
  initialData,
  menuTreeData,
  enableDnd,
}: AddRoleModalProps) {


  const [form, setForm] = useState<AddRoleForm>(initialFormState);
  const [checkedMenuIds, setCheckedMenuIds] = useState<string[]>([]);
  const [lastDropInfo, setLastDropInfo] = useState<{
    nodeId: string;
    parentId: string | null;
  } | null>(null);


  // When initialData changes (e.g., editing a role), compute checkedMenuIds from existing permissionIds
  useEffect(() => {
    if (open) {
      if (initialData) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setForm(initialData);
        const newChecked = new Set<string>();
        initialData.menuPermissions.forEach(() => {
          // const nodeId = permissionToNodeId.get(Number(permId));
          const nodeId = "1";
          if (nodeId) newChecked.add(nodeId);
        });
        setCheckedMenuIds(Array.from(newChecked));
      } else {
        setForm(initialFormState);
        setCheckedMenuIds([]);
      }
    }
  }, [open, initialData]);

  // --- Handlers ---
  const handleInputChange = (
    name: keyof AddRoleForm,
    value: string | string[], // Updated type to accept array
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handler to remove a specific chip from the multi-select field
  const handleChipDelete = (name: keyof AddRoleForm, chipToDelete: string) => {
    setForm((prev) => {
      const currentArray = prev[name] as string[];
      return {
        ...prev,
        [name]: currentArray.filter((item) => item !== chipToDelete),
      };
    });
  };

  const handleClose = () => {
    setForm(initialFormState);
    setCheckedMenuIds([]);
    onClose();
  };

  const handleReset = () => {
    onReset();
  };

  // Handle tree selection change
  const handleTreeCheck = (newCheckedIds: string[]) => {
    setCheckedMenuIds(newCheckedIds);
    const newPermissions: number[] = [];

    newCheckedIds.forEach((id) => {
      if (id.startsWith("btn_")) {
        // Button node: extract permissionId
        const permId = Number(id.slice(4));
        newPermissions.push(permId);
      } else {
        // Menu node: get its descendant permissionIds
        // const menuId = Number(id);
        // const perms = menuIdToPermissions.get(menuId) || [];
        // const perms = [];
        // newPermissions.push(...perms);
      }
    });

    const uniquePermissions = Array.from(new Set(newPermissions));
    handleInputChange("menuPermissions", uniquePermissions.map(String));
  };

  const handleNodeDrop = (nodeId: string, parentId: string | null) => {
    setLastDropInfo({
      nodeId,
      parentId,
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      {/* Title */}
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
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
          {"Modify"}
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
          {/* 🟢 Role Menu Section */}
          <Grid size={{ xs: 12 }} margin={2}>
            <DndSideSearchtree
              data={menuTreeData}
              isActiveSearch={false}
              showExpandCollapse={false} // 💥 Shows the Expand/Collapse buttons
              selectionMode="single"
              checkedIds={checkedMenuIds}
              enableDnd={enableDnd}
              onNodeDrop={handleNodeDrop}
              onCheck={handleTreeCheck}
            />
          </Grid>
        </Grid>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button
          variant="outlined"
          onClick={handleReset}
          sx={{
            color: "#666",
            borderColor: "#ccc",
            textTransform: "none",
            px: 3,
          }}
        >
          Reset
        </Button>
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{
            color: "#666",
            borderColor: "#ccc",
            textTransform: "none",
            px: 3,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={() => onConfirm(lastDropInfo)}
          sx={{
            bgcolor: "#2F75EC",
            px: 3,
            textTransform: "none",
            "&:hover": { bgcolor: "#1e5abb" },
            boxShadow: "none",
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
