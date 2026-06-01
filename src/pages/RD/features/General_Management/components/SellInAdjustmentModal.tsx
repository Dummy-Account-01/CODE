// src/pages/RD/features/General_Management/components/SellInAdjustmentModal.tsximport { useState, useEffect } from "react";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { notify } from "@/utils/notify";

// Helper for required labels
const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 0.5, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}
  </Typography>
);

const StandardLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 0.5, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    {text}
  </Typography>
);

export interface AdjustmentForm {
  rdId: string;
  companyName: string;
  materialCode: string;
  mopPrice: string | number;
  quantity: string | number;
  reason: string;
}

const initialForm: AdjustmentForm = {
  rdId: "",
  companyName: "",
  materialCode: "",
  mopPrice: "",
  quantity: "",
  reason: "",
};

interface SellInAdjustmentModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: AdjustmentForm & { changeAmount: number; type: string }) => void;
  initialData?: AdjustmentForm | null;
  adjustType: string; // "Increase" or "Decrease"
}

export default function SellInAdjustmentModal({
  open,
  onClose,
  onSave,
  initialData,
  adjustType,
}: SellInAdjustmentModalProps) {
  const [form, setForm] = useState<AdjustmentForm>(initialForm);

  // Auto-calculate Change Amount
  const changeAmount = (Number(form.mopPrice) || 0) * (Number(form.quantity) || 0);

  useEffect(() => {
    if (open) {
      if (initialData) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setForm(initialData);
      } else {
        setForm(initialForm);
      }
    }
  }, [open, initialData]);

  const handleInputChange = (field: keyof AdjustmentForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!form.rdId || !form.materialCode || !form.mopPrice || !form.quantity) {
      notify.warning("Please fill in all mandatory fields.");
      return;
    }

    onSave({
      ...form,
      type: adjustType,
      changeAmount: changeAmount, // Pass the calculated amount back
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography variant="subtitle1" component="div" sx={{ fontWeight: 600 }}>
          Sell-in Adjustment
        </Typography>
        <IconButton onClick={onClose} sx={{ color: (theme) => theme.palette.grey[500] }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 4 }}>
        <Grid container direction="column" spacing={2.5}>
          <Grid>
            <RequiredLabel text="RD ID" />
            <TextField fullWidth size="small" placeholder="Please input sap ID" value={form.rdId} onChange={(e) => handleInputChange("rdId", e.target.value)} />
          </Grid>

          <Grid>
            <StandardLabel text="Type" />
            <TextField fullWidth size="small" disabled value={adjustType} sx={{ backgroundColor: "#f5f5f5" }} />
          </Grid>

          <Grid>
            <StandardLabel text="Company Name" />
            {/* Kept editable for now, but often this is auto-filled by the backend based on RD ID */}
            <TextField fullWidth size="small" disabled value={form.companyName} sx={{ backgroundColor: "#f5f5f5" }} />
          </Grid>

          <Grid>
            <RequiredLabel text="Material Code" />
            <TextField fullWidth size="small" placeholder="Please input" value={form.materialCode} onChange={(e) => handleInputChange("materialCode", e.target.value)} />
          </Grid>

          <Grid>
            <RequiredLabel text="MOP Price" />
            <TextField fullWidth size="small" type="number" placeholder="Please input a non-zero number" value={form.mopPrice} onChange={(e) => handleInputChange("mopPrice", e.target.value)} />
          </Grid>

          <Grid>
            <RequiredLabel text="Quantity" />
            <TextField fullWidth size="small" type="number" placeholder="Please input a non-zero number" value={form.quantity} onChange={(e) => handleInputChange("quantity", e.target.value)} />
          </Grid>

          <Grid>
            <StandardLabel text="Change Amount" />
            {/* Auto-calculated and disabled */}
            <TextField fullWidth size="small" disabled value={changeAmount.toFixed(2)} sx={{ backgroundColor: "#f5f5f5" }} />
          </Grid>

          <Grid>
            <StandardLabel text="Reason" />
            <TextField fullWidth size="small" multiline rows={3} placeholder="Please input" value={form.reason} onChange={(e) => handleInputChange("reason", e.target.value)} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button variant="contained" onClick={handleSave} sx={{ px: 3, textTransform: "none", boxShadow: "none" }}>
          Save
        </Button>
        <Button variant="outlined" onClick={onClose} sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3 }}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}