// src/pages/RD/features/Marketing_Management/components/CreateTrainingInfoModal.tsx

import { useState, useMemo } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, TextField, Button, Box, IconButton, MenuItem, Grid
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";

import RichTextEditor from "@/components/RichTextEditor";
import DateRangePickerInput from "@/utils/DateRangePickerInput";

// Move this outside the component so it's not re-created on every render
const REQUIRED_FIELDS = [
  "publishTo", "trainingName", "type", "role", "productLine", 
  "country", "timeZone", "trainingTime", "displayTime", 
  "registerTime", "trainingContent", "maxCapacity"
];

interface CreateTrainingInfoModalProps {
  open: boolean;
  onClose: () => void;
}

const Label = ({ text, required }: { text: string, required?: boolean }) => (
  <Typography variant="body2" sx={{ mb: 0.5, color: "#333", fontWeight: 500 }}>
    {required && <span style={{ color: "red", marginRight: 4 }}>*</span>}
    {text}
  </Typography>
);

export default function CreateTrainingInfoModal({ open, onClose }: CreateTrainingInfoModalProps) {
  const [form, setForm] = useState<Record<string, string>>({
    trainingId: "",
    publishTo: "",
    trainingName: "",
    type: "",
    role: "",
    productLine: "",
    country: "",
    timeZone: "",
    trainingTime: "",
    displayTime: "",
    registerTime: "",
    trainingContent: "",
    trainingLocation: "",
    maxCapacity: "",
    webinarNumber: "",
    webinarPassword: "",
    webinarUrl: "",
    liveChatUrl: "",
    liveVideoUrl: "",
    playbackVideoUrl: "",
    trainingTemplate: "",
    richTextContent: "",
  });

  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    REQUIRED_FIELDS.forEach((field) => {
      if (!form[field] || form[field].trim() === "") {
        errs[field] = "This field is required";
      }
    });
    if (!bannerFile) errs["banner"] = "Banner is required";
    return errs;
  }, [form, bannerFile]); // No longer depends on a locally scoped variable

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setBannerFile(event.target.files[0]);
      setTouched((prev) => ({ ...prev, banner: true }));
    }
  };

  const handleSubmit = () => {
    const allTouched = REQUIRED_FIELDS.reduce((acc, field) => ({ ...acc, [field]: true }), {});
    setTouched({ ...allTouched, banner: true });

    if (Object.keys(errors).length === 0) {
      console.log("Submitting Training Info:", form);
      onClose();
    }
  };

  const hasError = (field: string) => touched[field] && !!errors[field];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg" sx={{ "& .MuiDialog-paper": { height: '90vh' } }}>
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography variant="subtitle1" fontWeight={600}>Create Training Info</Typography>
        <IconButton onClick={onClose} sx={{ color: "grey.500" }}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0, bgcolor: "#fcfcfc" }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3, pt: 2, bgcolor: "#fff" }}>
          <Typography variant="body2" sx={{ color: "#1677ff", borderBottom: "2px solid #1677ff", display: "inline-block", pb: 1, fontWeight: 500 }}>
            Training Info Properties
          </Typography>
        </Box>

        <Box sx={{ p: 4, pt: 3 }}>
          <Grid container spacing={3}>
            {/* Form Fields... (rest of your JSX remains exactly the same) */}
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Training ID" />
              <TextField fullWidth size="small" disabled placeholder="Training ID" value={form.trainingId} />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Publish to" required />
              <TextField fullWidth size="small" select value={form.publishTo} onChange={(e) => handleChange("publishTo", e.target.value)} onBlur={() => handleBlur("publishTo")} error={hasError("publishTo")} helperText={hasError("publishTo") ? errors.publishTo : ""}>
                <MenuItem value="All">All</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="Trainng Name" required />
              <TextField fullWidth size="small" placeholder="Training Name" value={form.trainingName} onChange={(e) => handleChange("trainingName", e.target.value)} onBlur={() => handleBlur("trainingName")} error={hasError("trainingName")} helperText={hasError("trainingName") ? errors.trainingName : ""} />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Type" required />
              <TextField fullWidth size="small" select value={form.type} onChange={(e) => handleChange("type", e.target.value)} onBlur={() => handleBlur("type")} error={hasError("type")} helperText={hasError("type") ? errors.type : ""}>
                <MenuItem value="Online">Online</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{xs: 12}}>
              <Label text="Role" required />
              <TextField fullWidth size="small" placeholder="Please select" value={form.role} onChange={(e) => handleChange("role", e.target.value)} onBlur={() => handleBlur("role")} error={hasError("role")} helperText={hasError("role") ? errors.role : ""} />
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="Product Line" required />
              <TextField fullWidth size="small" placeholder="Please select" value={form.productLine} onChange={(e) => handleChange("productLine", e.target.value)} onBlur={() => handleBlur("productLine")} error={hasError("productLine")} helperText={hasError("productLine") ? errors.productLine : ""} />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Country" required />
              <TextField fullWidth size="small" placeholder="Please select" value={form.country} onChange={(e) => handleChange("country", e.target.value)} onBlur={() => handleBlur("country")} error={hasError("country")} helperText={hasError("country") ? errors.country : ""} />
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="Time Zone" required />
              <TextField fullWidth size="small" select value={form.timeZone} onChange={(e) => handleChange("timeZone", e.target.value)} onBlur={() => handleBlur("timeZone")} error={hasError("timeZone")} helperText={hasError("timeZone") ? errors.timeZone : ""}>
                <MenuItem value="IST">IST</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Training Time" required />
              <DateRangePickerInput value={form.trainingTime} onChange={(val) => handleChange("trainingTime", val)} labelText="" />
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="Display Time" required />
              <DateRangePickerInput value={form.displayTime} onChange={(val) => handleChange("displayTime", val)} labelText="" />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Register Time" required />
              <DateRangePickerInput value={form.registerTime} onChange={(val) => handleChange("registerTime", val)} labelText="" />
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="Training Content" required />
              <TextField fullWidth multiline rows={3} value={form.trainingContent} onChange={(e) => handleChange("trainingContent", e.target.value)} onBlur={() => handleBlur("trainingContent")} error={hasError("trainingContent")} helperText={hasError("trainingContent") ? errors.trainingContent : ""} />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <Label text="Training Location" />
              <TextField fullWidth multiline rows={3} value={form.trainingLocation} onChange={(e) => handleChange("trainingLocation", e.target.value)} />
            </Grid>

            <Grid size={{xs: 12, md: 6}}>
              <Label text="maxCapacity" required />
              <TextField fullWidth size="small" value={form.maxCapacity} onChange={(e) => handleChange("maxCapacity", e.target.value)} onBlur={() => handleBlur("maxCapacity")} error={hasError("maxCapacity")} helperText={hasError("maxCapacity") ? errors.maxCapacity : ""} />
            </Grid>
            
            <Grid size={{xs: 12}}>
              <RichTextEditor value={form.richTextContent} onChange={(val) => handleChange("richTextContent", val)} height={300} />
            </Grid>

            <Grid size={{xs: 12}}>
              <Label text="Upload Banner(1920*?550)" required />
              <Box component="label" sx={{ width: 100, height: 100, border: `1px dashed ${hasError("banner") ? "red" : "#d9d9d9"}`, borderRadius: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", bgcolor: "#fafafa" }}>
                <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
                {bannerFile ? (
                  <Typography variant="caption" color="primary" align="center" sx={{ px: 1, wordBreak: 'break-all' }}>{bannerFile.name}</Typography>
                ) : (
                  <>
                    <AddIcon sx={{ color: "#999" }} />
                    <Typography variant="caption" color="textSecondary">Upload</Typography>
                  </>
                )}
              </Box>
              {hasError("banner") && <Typography variant="caption" color="error">{errors.banner}</Typography>}
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee", bgcolor: "#fff" }}>
        <Button variant="outlined" onClick={onClose} sx={{ color: "#666", borderColor: "#ccc", textTransform: "none", px: 3 }}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} sx={{ px: 3, textTransform: "none" }}>OK</Button>
      </DialogActions>
    </Dialog>
  );
}