// src/pages/RD/features/System_Administration/components/BankListModal.tsx

import { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Typography, TextField,
  Button, Box,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CascaderSelect from "@/components/CascaderSelect";
import { useSendDataMutation } from "@/store/api/globalApi";
import { notify } from "@/utils/notify";

// TreeNode interface (or import from a shared types file)
interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

interface ProvinceData {
  provinceId: number;
  provinceName: string;
  cityList: CityData[];
}

interface CityData {
  cityId: number;
  cityName: string;
}

// --- Type definition for the form state ---
export interface BankListForm {
  Country: string;
  IFSCCode: string;
  bankName: string;
  bankbranchName: string;
  province: string;      // selected province name
  city: string;          // selected city name (empty for "All")
  bankBranchAddress: string;
}

const initialFormState: BankListForm = {
  Country: "India",
  IFSCCode: "",
  bankName: "",
  bankbranchName: "",
  province: "",
  city: "",
  bankBranchAddress: "",
};

interface BankListModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (formData: BankListForm) => void;
  initialData?: BankListForm | null;
  loading?: boolean;
}

// ---------------- Helper Component: Form Row Layout ----------------
const FormRow = ({ label, required, children }: { label: string, required?: boolean, children: React.ReactNode }) => (
  <Box sx={{ display: "flex", mb: 2.5, alignItems: "flex-start" }}>
    {/* Right-aligned label area */}
    <Box sx={{ width: 140, textAlign: "right", pr: 2, pt: 1, flexShrink: 0 }}>
      {required && <span style={{ color: "red", marginRight: "4px" }}>*</span>}
      <Typography variant="body2" sx={{ color: "#333", display: "inline" }}>
        {label}:
      </Typography>
    </Box>
    {/* Input area */}
    <Box sx={{ flex: 1, display: "flex", gap: 1 }}>
      {children}
    </Box>
  </Box>
);

export default function BankListModal({ open, onClose, onConfirm, initialData, loading }: BankListModalProps) {
  const [form, setForm] = useState<BankListForm>(initialFormState);
  const countryName = localStorage.getItem("countryName") || "N/A";
  const [cityTree, setCityTree] = useState<TreeNode[]>([]);
  const [cityIdToNames, setCityIdToNames] = useState<Map<string, { province: string; city: string }>>(new Map());
  const [selectedCityId, setSelectedCityId] = useState("");
  const [sendProvinceRequest, { isLoading: provinceLoading }] = useSendDataMutation();

  // Fetch province/city data when modal opens
  useEffect(() => {
    if (!open) return;
    const fetchProvinces = async () => {
      try {
        const payload = {
          service: "portal-base",
          url: "/getRdProvinceCityListByCountryCode",
          method: "POST",
          body: { countryCode: "IN" },
          showToast: false,
        };
        const result = await sendProvinceRequest(payload).unwrap();
        const provinces = result?.data || [];
        const tree: TreeNode[] = [];
        const mapping = new Map<string, { province: string; city: string }>();

        provinces.forEach((province: ProvinceData) => {
          const provinceNode: TreeNode = {
            id: `province_${province.provinceId}`,
            label: province.provinceName,
            children: [],
          };
          (province.cityList || []).forEach((city: CityData) => {
            const cityId = `city_${city.cityId}`;
            const cityNode = { id: cityId, label: city.cityName };
            provinceNode.children!.push(cityNode);
            mapping.set(cityId, {
              province: province.provinceName,
              city: city.cityName,
            });
          });
          tree.push(provinceNode);
        });
        setCityTree(tree);
        setCityIdToNames(mapping);

        // 🟢 NEW: Find and set the correct Cascader ID based on initialData
        if (initialData?.province) {
          let matchedCityId = "";
          if (initialData.city) {
            for (const [id, names] of mapping.entries()) {
              if (names.province === initialData.province && names.city === initialData.city) {
                matchedCityId = id;
                break;
              }
            }
          } else {
            // Handle the case where they only selected a province ("All" cities)
            const provNode = tree.find((n) => n.label === initialData.province);
            if (provNode) {
              matchedCityId = `all_${provNode.id.replace("province_", "")}`;
            }
          }
          setSelectedCityId(matchedCityId);
        }

      } catch (err) {
        console.error("Failed to fetch provinces:", err);
      }
    };
    fetchProvinces();
  }, [open, sendProvinceRequest, initialData]);

  // --- Render-Phase State Update (Safe from ESLint warnings) ---
  const [prevOpen, setPrevOpen] = useState(open);
  const [prevInitialData, setPrevInitialData] = useState(initialData);

  if (open !== prevOpen || initialData !== prevInitialData) {
    setPrevOpen(open);
    setPrevInitialData(initialData);
    if (open) {
      setForm(initialData || initialFormState);
      // Only reset the cascader if we are ADDING a new bank (no initialData)
      if (!initialData) {
        setSelectedCityId(""); 
      }
    }
  }

  // --- Handlers ---
  const handleCascaderChange = (cityId: string) => {
    setSelectedCityId(cityId);
    if (cityId.startsWith("all_")) {
      const provinceId = cityId.replace("all_", "");
      const findProvinceName = (nodes: TreeNode[], targetId: string): string => {
        for (const node of nodes) {
          if (node.id === targetId) return node.label;
        }
        return "";
      };
      const provinceName = findProvinceName(cityTree, provinceId);
      setForm((prev) => ({
        ...prev,
        province: provinceName,
        city: "",
      }));
      return;
    }

    const names = cityIdToNames.get(cityId);
    if (names) {
      setForm((prev) => ({
        ...prev,
        province: names.province,
        city: names.city,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        province: "",
        city: "",
      }));
    }
  };

  // 🟢 Updated to accept string or string array
  const handleInputChange = (name: keyof BankListForm, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 🟢 NEW: Handler to remove a specific chip from the multi-select field
//   const handleChipDelete = (name: keyof CityManagementForm, chipToDelete: string) => {
//     setForm((prev) => {
//       const currentArray = prev[name] as string[];
//       return { ...prev, [name]: currentArray.filter((item) => item !== chipToDelete) };
//     });
//   };

  const handleSubmit = () => {
    if (!form.IFSCCode || !form.bankName || !form.bankbranchName || !form.bankBranchAddress || !form.province) {
      notify.warning("Please fill in all mandatory fields (marked with *).");
      return;
    }
    onConfirm(form);
    handleClose();
  };

  const handleClose = () => {
    setSelectedCityId("");
    setForm(initialFormState);
    onClose();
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
      <DialogContent sx={{ p: 4 }}>
        <Box sx={{ maxWidth: 500, mx: "auto", pt: 4 }}>
          <FormRow label="Country">
             <Typography variant="body2" sx={{ pt: 1, color: "#333", fontWeight: 500 }}>
               {countryName}
             </Typography>
          </FormRow>
          <FormRow label="IFSC Code" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter IFSC Code"
              value={form.IFSCCode}
              onChange={(e) => handleInputChange("IFSCCode", e.target.value)}
              disabled={!!initialData}
            />
          </FormRow>
          <FormRow label="Bank Name" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter bank name"
              value={form.bankName}
              onChange={(e) => handleInputChange("bankName", e.target.value)}
            />
          </FormRow>
          <FormRow label="Bank Branch Name" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter bank branch name"
              value={form.bankbranchName}
              onChange={(e) => handleInputChange("bankbranchName", e.target.value)}
            />
          </FormRow>

          <FormRow label="Bank Branch State/City" required>
            {provinceLoading ? (
              <Typography variant="body2">Loading...</Typography>
            ) : (
              <CascaderSelect
                label="Select State/City"
                value={selectedCityId}
                onChange={handleCascaderChange}
                options={cityTree}
              />
            )}
          </FormRow>

           <FormRow label="Bank Branch Address" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please enter bank branch address"
              value={form.bankBranchAddress}
              onChange={(e) => handleInputChange("bankBranchAddress", e.target.value)}
            />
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
          disabled={loading}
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