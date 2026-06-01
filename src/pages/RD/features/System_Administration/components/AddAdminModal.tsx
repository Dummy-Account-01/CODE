// src/pages/RD/features/System_Administration/components/AddAdminModal.tsx

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  IconButton,
  Button,
  Box,
  Checkbox,
  FormControlLabel,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { notify } from "@/utils/notify";
import toast from "react-hot-toast";
import {
  useLazyGetDataQuery,
  useSendDataMutation,
} from "@/store/api/globalApi";
import HierarchyDropdown from "./HierarchyDropdown";
import type { NodeType } from "@/types/types";

// --- MOCK OPTIONS FOR DROPDOWNS & CHECKBOXES ---
const POSITION_OPTIONS = ["HQ Sales" , "RSM" , "AVP" , "PM" , "Stakeholder"];
const USER_ID_OPTIONS = ["U-1001", "U-1002", "U-1003", "U-1004", "U-1005"];

// --- Type definition for the form state ---


type RoleType = {
  roleId: number;
  roleName: string;
};




export interface AddAdminForm {
  adminId: string;
  name: string;
  position: string[];
  hierarchyAuthority:  { id: string; label: string }[];
  userId: string[];
  email: string;
  mobile: string;
  roles: RoleType[];
}

// Default initial state
const initialFormState: AddAdminForm = {
  adminId: "",
  name: "",
  position: [],
  hierarchyAuthority: [],
  userId: [],
  email: "",
  mobile: "",
  roles: [],
};

interface AddAdminModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (formData: AddAdminForm) => void;
  initialData?: AddAdminForm | null;
  roleOptions: string[];
  hierarchyOptions: NodeType[];
  disableSync:boolean;
  refreshTable: () => void;
}

// ---------------- Helper Component: Form Row Layout ----------------
const FormRow = ({
  label,
  required,
  children,
  suffixAction,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  suffixAction?: React.ReactNode;
}) => (
  <Box sx={{ display: "flex", mb: 2.5, alignItems: "flex-start" }}>
    {/* Right-aligned label area */}
    <Box sx={{ width: 180, textAlign: "right", pr: 2, pt: 1, flexShrink: 0 }}>
      {required && <span style={{ color: "red", marginRight: "4px" }}>*</span>}
      <Typography variant="body2" sx={{ color: "#333", display: "inline" }}>
        {label}:
      </Typography>
    </Box>
    {/* Input area */}
    <Box sx={{ flex: 1, display: "flex", gap: 1 }}>
      {children}
      {suffixAction && <Box sx={{ flexShrink: 0 }}>{suffixAction}</Box>}
    </Box>
  </Box>
);

export default function AddAdminModal({
  open,
  onClose,
  onConfirm,
  initialData,
  roleOptions,
  hierarchyOptions,
  refreshTable,
  disableSync,
}: AddAdminModalProps) {
  const [form, setForm] = useState<AddAdminForm>(initialFormState);

  const [prevOpen, setPrevOpen] = useState(open);
  const [prevInitialData, setPrevInitialData] = useState(initialData);
  const [fetchData] = useLazyGetDataQuery();
  const [sendData, { data }] = useSendDataMutation();


  useEffect(() => {
  if (open) {
     console.log("API Response:", initialData);
    setForm(initialData || initialFormState);
  }
}, [open, initialData]);

  // If the modal just opened OR the initialData changed, update the form state immediately.
  if (open !== prevOpen || initialData !== prevInitialData) {
    setPrevOpen(open);
    setPrevInitialData(initialData);

    if (open) {
      setForm(initialData || initialFormState);
    }
  }

  const handleInputChange = (
    name: keyof AddAdminForm,
    value: string | string[],
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handler to remove a specific chip from a multi-select field
  const handleChipDelete = (name: keyof AddAdminForm, chipToDelete: string) => {
    setForm((prev) => {
      const currentArray = prev[name] as string[];
      return {
        ...prev,
        [name]: currentArray.filter((item) => item !== chipToDelete),
      };
    });
  };

  // Handler specifically for the checkbox grid
 const handleRoleToggle = (role: RoleType) => {
  setForm((prev) => {
    const exists = prev.roles.some(
      (r) => r.roleId === role.roleId
    );

    return {
      ...prev,
      roles: exists
        ? prev.roles.filter(
            (r) => r.roleId !== role.roleId
          )
        : [...prev.roles, role],
    };
  });
};

  const handleSetMultiBusUnitAdmin = async () => {
    const url = "/businessUnitAdminManage/SetMultiBusinessUnitAdmin";
    const payload = {
      adminId: form.adminId,
      unitIds: [form.hierarchyAuthority[0].id],
    };

    try {
      // RTK Query automatically stringifies the body
      await sendData({
        service: "portal-base",
        url: url,
        method: "POST",
        body: payload,
        headers: {
          Authorization: "Bearer xyz",
          "x-session-buid": 5,
        },
        showToast: true,
      }).unwrap();
    } catch (err) {
      console.error("Fetch failed:", err);
    }
    console.log("data", data);
  };

  const handleaddOrUpdate = async () => {
    const roleIds = form.roles.map((item) => item.roleId);
    const url = "/adminManage/admin/addOrUpdate";
    const payload = {
      adminId: form.adminId,
      adminName: form.name,
      hierarchyAuthorityIds: [form.hierarchyAuthority[0]],
      adminEmailCipher: form.email,
      adminMobileCipher: form.mobile,
      roleIds: roleIds,
      userIds: form.userId,
      positionList: form.position,
      setPositionNullFlag: "",
    };

    try {
      // RTK Query automatically stringifies the body
     const res = await sendData({
        service: "b2b-user",
        url: url,
        method: "POST",
        body: payload,
        headers: {
          Authorization: "Bearer xyz",
         "x-session-saleorganizeid": 8304
        },
        showToast: true,
      }).unwrap();
        if (res.success) {
          toast.success("Admin Added Successfully!!");
           refreshTable();
        }else{
          toast.error(`${res.err}`)
        }
    } catch (err) {
      console.error("Fetch failed:", err);
    }
    console.log("data", data);
  };

  const handleSubmit = () => {
    if (
      !form.adminId ||
      !form.name ||
      !form.hierarchyAuthority ||
      !form.email ||
      form.roles.length === 0
    ) {
      notify.warning("Please fill in all mandatory fields *");
      return;
    }
    handleSetMultiBusUnitAdmin();
    handleaddOrUpdate();
    onConfirm(form);
    handleClose();
  };

  const handleSync = async () => {
    const url = `/b2b/sync-employee/${form.adminId}`;

    try {
      const res = await fetchData({
        service: "third-party",
        url: url,
        params: {},
        showToast: false,
      }).unwrap();

      console.log("callback data sync-employee", res);
      const temp = [""];
      if(res.data){
       const formDataToEdit: AddAdminForm = {
              adminId: res.data.employeeId,
              name: res.data.firstname,
              email: res.data.emailId,
              userId: temp,
              position: [res.data.designation],
              hierarchyAuthority: [res.data.department],
              mobile: res.data.mobileNo || "",
              roles: [],
            };

            setForm(formDataToEdit);
          

      if(res.success){
        toast.success("Successfully Synced");
      }else{
         toast.error(`${res.errorMessage}`);
      }
    }else{
       toast.error(`${res.errorMessage}`);
    }
    } catch (err) {
      console.log("err", err);
     
    }
  };

  const handleClose = () => {
    setForm(initialFormState);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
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
          {initialData ? `Edit Admin - ${initialData.adminId}` : "Add Admin"}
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
      <DialogContent>
        <Box sx={{ maxWidth: 700, mx: "auto", p: 4 }}>
          <FormRow
            label="Admin Unique ID"
            suffixAction={
              <Button
                variant="contained"
                onClick={() => handleSync()}
                disabled={disableSync}
              >
                Sync
              </Button>
            }
            required
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={form.adminId}
              onChange={(e) => handleInputChange("adminId", e.target.value)}
              disabled={!!initialData}
            />
          </FormRow>

          <FormRow label="Name" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={form.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
          </FormRow>

          {/* 🟢 Updated Position Field (Multi-select with deletable chips) */}
          <FormRow label="Position">
            <FormControl fullWidth size="small">
              <Select
                multiple
                displayEmpty
                value={form.position}
                onChange={(e) =>
                  handleInputChange("position", e.target.value as string[])
                }
                renderValue={(selected) => {
                  if (selected?.length === 0) {
                    return (
                      <Typography variant="body2" sx={{ color: "#aaa" }}>
                        Please select
                      </Typography>
                    );
                  }
                  return (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip
                          key={value}
                          label={value}
                          size="small"
                          onDelete={() => handleChipDelete("position", value)}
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
                {POSITION_OPTIONS.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FormRow>

          <FormRow label="Hierarchy Authority" required>
            <FormControl fullWidth size="small">
              <HierarchyDropdown
                key={hierarchyOptions.length}
                value={form.hierarchyAuthority}
                onChange={(val) => (console.log('val', val), handleInputChange("hierarchyAuthority", val))}
                data={hierarchyOptions}
              />
            </FormControl>
          </FormRow>

          {/* Updated User ID Field (Multi-select with deletable chips) */}
          <FormRow
            label="User ID"
            suffixAction={
              <Button
                variant="outlined"
                onClick={() => handleInputChange("userId", USER_ID_OPTIONS)}
                sx={{
                  textTransform: "none",
                  color: "#666",
                  borderColor: "#ccc",
                }}
              >
                Select All
              </Button>
            }
          >
            <FormControl fullWidth size="small">
              <Select
                multiple
                displayEmpty
                value={form.userId}
                onChange={(e) =>
                  handleInputChange("userId", e.target.value as string[])
                }
                renderValue={(selected) => {
                  if (selected?.length === 0) {
                    return (
                      <Typography variant="body2" sx={{ color: "#aaa" }}>
                        Please select
                      </Typography>
                    );
                  }
                  return (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {(selected as string[]).map((value) => (
                        <Chip
                          key={value}
                          label={value}
                          size="small"
                          onDelete={() => handleChipDelete("userId", value)}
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
                {USER_ID_OPTIONS.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FormRow>

          <FormRow label="Email" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={form.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
          </FormRow>

          <FormRow label="Mobile">
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={form.mobile}
              onChange={(e) => handleInputChange("mobile", e.target.value)}
            />
          </FormRow>

          <FormRow label="Role" required>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 0.5 }}>
              {roleOptions.map((role, id) => (
                <FormControlLabel
                  key={id}
                  control={
                    <Checkbox
                      size="small"
                      value={role.roleId}
                      // checked={form.roles.includes(role.roleId)}
                      checked={form.roles.some(
                        (selectedRole) => selectedRole.roleId === role.roleId,
                      )}
                      // checked={form.roles.some((r) => 1 === Number(role.roleId))}
                      onChange={() => handleRoleToggle(role)}
                      sx={{ color: "#ccc", padding: "4px 8px" }}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ color: "#555" }}>
                      {role.roleName}
                    </Typography>
                  }
                  sx={{ mr: 1, ml: 0 }}
                />
              ))}
            </Box>
          </FormRow>
        </Box>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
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
          onClick={handleSubmit}
          sx={{ px: 3, textTransform: "none", boxShadow: "none" }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}
