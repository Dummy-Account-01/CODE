// src/components/CategorySettingsModal.tsx
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import {
  useLazyGetDataQuery,
  useSendDataMutation,
} from "@/store/api/globalApi";
import toast from "react-hot-toast";

type TreeItems = {
  id: string;
  label: string;
  children?: TreeItems[];
};

export interface CategoryFormData {
  brand: string[];
  parentCategory: string[];
  categoryName: string;
  categorySort: string;
  showInHome: "0" | "1";
  displayUserGroup: string[];
  attribute: string[];
  productline: string[];
}

interface CategorySettingsModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: CategoryFormData) => void;
  brandOptions: string[];
  parentCategoryOptions: TreeItems[];
  initialData?: CategoryFormData;
}

const defaultForm: CategoryFormData = {
  brand: [],
  parentCategory: [],
  categoryName: "",
  categorySort: "",
  showInHome: "Yes",
  displayUserGroup: [],
  attribute: [],
  productline: [],
};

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

export default function CategorySettingsModal({
  open,
  onClose,
  onConfirm,
  brandOptions,
  parentCategoryOptions,
  initialData,
}: CategorySettingsModalProps) {
  const [form, setForm] = useState<CategoryFormData>(defaultForm);
  const [productOptionChild, setProductOptionChild] = useState<string[]>([]);
  const [displayUsergroupList, setDisplayUsergroupList] = useState<string[]>(
    [],
  );
  const [productLine, setProductLine] = useState<string[]>([]);
  const [additonalField, setAdditonalField] = useState<boolean>(false);
  const [editFlag, setEditFlag]  = useState(false);
  const [brandId, setBrandId] = useState<string>();
  const [fetchData] = useLazyGetDataQuery();
  const [sendData] = useSendDataMutation();

  const handleProductLine = async () => {
    try {
      const res = await fetchData({
        service: "b2b-product",
        url: `/productTypeManage/getProductLineSelection`, // example endpoint
        params: {},
        showToast: false,
      }).unwrap();
      console.log("res list", res);
      setProductLine(res.data);
    } catch (err) {
      console.error("Failed to fetch resource groups:", err);
    }
  };

  const fetchResourceGroups = async (BrandId: string) => {
    try {
      const res = await fetchData({
        service: "b2b-user",
        url: `/listResourceGroup`, // example endpoint
        params: { brand: BrandId },
        showToast: false,
      }).unwrap();
      console.log("res fetchResourceGroups", res);
      setDisplayUsergroupList(res.data);
      setBrandId(BrandId);
    } catch (err) {
      console.error("Failed to fetch resource groups:", err);
    }
  };

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
      fetchResourceGroups(initialData.brand);
      setEditFlag(initialData.editFlag);
    } else {
      setForm(defaultForm);
    }
    handleProductLine();
  }, [initialData, open]);

  const handleInputChange = (
    name: keyof CategoryFormData,
    value: string | string[],
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBrandSelect = (value: string | string[]) => {
    const selectedParent = parentCategoryOptions.find(
      (item) => String(item.label) === String(value),
    );

    const childrens = selectedParent?.children || [];
    setProductOptionChild(childrens);
    fetchResourceGroups(selectedParent?.id);
  };

  const handleSubmit = () => {
    if (!form.brand || !form.categoryName || !form.showInHome) {
      if (additonalField) {
        if (!form.displayUserGroup) {
          alert("Please fill in all required fields.");
        }
      }
      alert("Please fill in all required fields.");
      return;
    }
    onConfirm(form);
    setAdditonalField(false);
    onClose();
  };

  const handleDisadditonalField = () => {
    setAdditonalField(true);
  };

  const handleaddProductType = async () => {
    const payload = {
      brand: brandId,
      parentId: Number(form.parentCategory),
      typeName: form.categoryName, // category name value
      indexShowStatus: form.showInHome, // yes - 0 , no - 1
      groupIds: form.displayUserGroup, // Dividen group index
      attributeId: "Prama", // Prama
      productLine: form.productline, // productline Id
    };

    const response = await sendData({
      service: "b2b-product",
      url: "/productTypeManage/addProductType",
      method: "POST",
      body: payload,
      showToast: true,
    });

    console.log("response", response);
    if (response.data.success) {
      toast.success(`${response.data.message}`);
    } else {
      toast.error(`${response.data.errorMessage}`);
    }
  };

  const handleChipDelete = (
    field: keyof CategoryFormData,
    chipToDelete: string,
  ) => {
    setForm((prev) => {
      const currentArray = prev[field] as string[];
      return {
        ...prev,
        [field]: currentArray.filter((item) => item !== chipToDelete),
      };
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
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
          Category Settings
        </Typography>
        <IconButton
          aria-label="close"
          onClick={() => {
            onClose();
            setAdditonalField(false);
          }}
          sx={{ color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ maxWidth: 700, mx: "auto", p: 5 }}>
          <FormRow label="Brand" required>
            <FormControl fullWidth size="small">
              <Select
                value={form.brand}
                disabled={editFlag}
                onChange={(e) => {
                  handleInputChange("brand", e.target.value);
                  handleBrandSelect(e.target.value);
                }}
              >
                {brandOptions.map((opt) => (
                  <MenuItem key={opt} value={opt}>
                    {opt}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FormRow>
          <FormRow label="Parent Category">
            <FormControl fullWidth size="small">
              <Select
                value={form.parentCategory}
                disabled={editFlag}
                onChange={(e) => {
                  handleInputChange("parentCategory", e.target.value);
                  handleDisadditonalField();
                }}
              >
                {productOptionChild.map((item, index) => (
                  <MenuItem key={index} value={item.id}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FormRow>

          <FormRow label="Category Name" required>
            <TextField
              fullWidth
              size="small"
              placeholder="Please input"
              value={form.categoryName}
              onChange={(e) =>
                handleInputChange("categoryName", e.target.value)
              }
            />
          </FormRow>
          <FormRow label="Category Sort">
            <TextField
              size="small"
              type="number"
              fullWidth
              value={form.categorySort}
              onChange={(e) =>
                handleInputChange("categorySort", e.target.value)
              }
              helperText="SORT: display the categories in ascending order of SORT"
            />
          </FormRow>
          {additonalField ? (
            <>
              <FormRow label="Display User Group" required>
                <Select
                  value={form.displayUserGroup}
                  fullWidth
                  onChange={(e) => {
                    handleInputChange("displayUserGroup", e.target.value);
                  }}
                >
                  {displayUsergroupList.map((item, index) => (
                    <MenuItem key={index} value={item.optCode}>
                      {item.optName}
                    </MenuItem>
                  ))}
                </Select>
              </FormRow>

              {/* <FormRow label="Attribute" required>
                <Select
                  fullWidth
                  value={form.attribute}
                  onChange={(e) => {
                    handleInputChange("attribute", "Prama");
                  }}
                >
                  {/* {productOptionChild.map((item, index) => (
                  <MenuItem key={index} value={item.label}>
                    {item.label}
                  </MenuItem>
                ))} 
                </Select> 
              </FormRow> */}
              <FormRow label="Product Line">
                <Select
                  fullWidth
                  value={form.productline}
                  onChange={(e) => {
                    handleInputChange("productline", e.target.value);
                  }}
                >
                  {productLine.map((item, index) => (
                    <MenuItem key={index} value={item.optCode}>
                      {item.optName}
                    </MenuItem>
                  ))}
                </Select>
              </FormRow>
            </>
          ) : (
            <></>
          )}

          <FormRow label="Show in Home" required>
            <RadioGroup
              row
              value={form.showInHome}
              onChange={(e) => handleInputChange("showInHome", e.target.value)}
            >
              <FormControlLabel value="0" control={<Radio />} label="Yes" />
              <FormControlLabel value="1" control={<Radio />} label="No" />
            </RadioGroup>
          </FormRow>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button
          onClick={() => {
            onClose();
            setAdditonalField(false);
          }}
          variant="outlined"
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            handleSubmit();
            handleaddProductType();
          }}
          variant="contained"
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}
