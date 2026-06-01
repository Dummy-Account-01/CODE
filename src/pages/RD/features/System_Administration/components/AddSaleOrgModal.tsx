// src/pages/RD/features/System_Administration/components/AddSaleOrgModal.tsx

import { useState } from "react"; 
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  Typography,
  IconButton,
  Autocomplete,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export interface AddSaleOrgModalData {
  parentSalesOrg: string;
  factoryId: string;
  factoryName: string;
  normalStockLocations: string[];
  specialStockLocations: string[];
}

interface AddSaleOrgModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: AddSaleOrgModalData) => void;
  initialData?: AddSaleOrgModalData | null;
}

const DEFAULT_VALUES: AddSaleOrgModalData = {
  parentSalesOrg: "IN", 
  factoryId: "",
  factoryName: "",
  normalStockLocations: [],
  specialStockLocations: [],
};

export default function AddSaleOrgModal({ open, onClose, onConfirm, initialData }: AddSaleOrgModalProps) {
  const [modalValues, setModalValues] = useState<AddSaleOrgModalData>(DEFAULT_VALUES);

  const [prevOpen, setPrevOpen] = useState(open);
  const [prevInitialData, setPrevInitialData] = useState(initialData);

  if (open !== prevOpen || initialData !== prevInitialData) {
    setPrevOpen(open);
    setPrevInitialData(initialData);
    if (open) {
      // If initialData exists, use it (Edit Mode), otherwise use DEFAULT_VALUES (Add Mode)
      setModalValues(initialData || DEFAULT_VALUES);
    }
  }
  // ----------------------------------------------------------------

  const handleChange = (field: keyof AddSaleOrgModalData, value: unknown) => {
    setModalValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleOk = () => {
    onConfirm(modalValues);
  };

  const renderLabel = (text: string, required: boolean = false) => (
    <Typography sx={{ textAlign: "right", fontSize: "0.9rem", color: "#333", mt: 1 }}>
      {required && <span style={{ color: "#ff4d4f", marginRight: "4px" }}>*</span>}
      {text}:
    </Typography>
  );

  const isSubmitDisabled = !modalValues.factoryId.trim() || !modalValues.factoryName.trim();

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 1 } }}>
      
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2, m: 0 }}>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
          {initialData ? "Edit" : "Add"} 
        </Typography>
        <IconButton size="small" onClick={onClose} sx={{ color: "#999" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 4 }}>
        <Grid container spacing={3} alignItems="flex-start">
          
          <Grid size={{ xs: 4 }}>{renderLabel("Parents SalesOrganization")}</Grid>
          <Grid size={{ xs: 8 }}>
            <TextField
              select
              size="small"
              fullWidth
              value={modalValues.parentSalesOrg}
              onChange={(e) => handleChange("parentSalesOrg", e.target.value)}
              disabled={true}
            >
              <MenuItem value="IN">IN</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 4 }}>{renderLabel("factoryId", true)}</Grid>
          <Grid size={{ xs: 8 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="Please input"
              value={modalValues.factoryId}
              onChange={(e) => handleChange("factoryId", e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 4 }}>{renderLabel("Factory Name", true)}</Grid>
          <Grid size={{ xs: 8 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="Please input"
              value={modalValues.factoryName}
              onChange={(e) => handleChange("factoryName", e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 4 }}>{renderLabel("Normal Stock Location")}</Grid>
          <Grid size={{ xs: 8 }}>
            <Autocomplete
              multiple
              freeSolo
              options={[]}
              value={modalValues.normalStockLocations}
              onChange={(_, newValue) => handleChange("normalStockLocations", newValue)}
              renderTags={(value: readonly string[], getTagProps) =>
                value.map((option: string, index: number) => {
                  const { key, ...tagProps } = getTagProps({ index });
                  return <Chip variant="outlined" label={option} size="small" key={key} {...tagProps} />;
                })
              }
              renderInput={(params) => <TextField {...params} size="small" placeholder="+ New Tag (Press Enter)" />}
            />
          </Grid>

          <Grid size={{ xs: 4 }}>{renderLabel("Special Stock Location")}</Grid>
          <Grid size={{ xs: 8 }}>
            <Autocomplete
              multiple
              freeSolo
              options={[]}
              value={modalValues.specialStockLocations}
              onChange={(_, newValue) => handleChange("specialStockLocations", newValue)}
              renderTags={(value: readonly string[], getTagProps) =>
                value.map((option: string, index: number) => {
                  const { key, ...tagProps } = getTagProps({ index });
                  return <Chip variant="outlined" label={option} size="small" key={key} {...tagProps} />;
                })
              }
              renderInput={(params) => <TextField {...params} size="small" placeholder="+ New Tag (Press Enter)" />}
            />
          </Grid>

        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined" sx={{ textTransform: "none", color: "#666", borderColor: "#d9d9d9" }}>
          Cancel
        </Button>
        <Button 
          onClick={handleOk} 
          variant="contained" 
          disableElevation 
          disabled={isSubmitDisabled}
          sx={{ textTransform: "none" }}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}