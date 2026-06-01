// src/pages/RD/features/General_Management/pages/NoticeCompile.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Grid,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { CloudUpload } from "@mui/icons-material";

import RichTextEditor from "@/components/RichTextEditor";
import DateRangePickerInput from "@/utils/DateRangePickerInput";

// --- Constants ---
const TOP_STATUS_OPTIONS = ["Yes", "No"];
const NOTICE_TYPE_OPTIONS = ["System", "Policy", "Maintenance"];
const COUNTRY_OPTIONS = ["India", "Global"];
const ACCESS_LEVEL_OPTIONS = ["Guest", "User", "Admin"];
const USER_GROUP_OPTIONS = ["All Users", "Internal", "External"];

// ---------------- Helper Components ----------------
const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}
  </Typography>
);

const StandardLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    {text}
  </Typography>
);

export default function NoticeCompile() {
  const navigate = useNavigate();

  // Form State
  const [form, setForm] = useState({
    title: "",
    sequence: "200", // Default as per image
    topStatus: "",
    summary: "",
    noticeType: "",
    noticeCountry: "",
    noticeTime: "",
    approvalRemark: "",
    accessLevel: "Guest", // Default as per image
    displayUserGroup: "",
    isPopupEnabled: false,
    popupTime: "",
    bannerFile: null as File | null,
    isBannerList: false,
    noticeDetail: "",
  });

  const handleInputChange = <K extends keyof typeof form,>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm((prev) => ({ ...prev, bannerFile: e.target.files![0] }));
    }
  };

  const handleSave = () => {
    console.log("Saving Notice Payload:", form);
    navigate(-1);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header */}
        <Box sx={{ p: 2, px: 3, borderBottom: "1px solid #f0f0f0" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, color: "#333" }}>
            Add
          </Typography>
        </Box>

        {/* Form Body */}
        <Box sx={{ p: 4 }}>
          <Grid container spacing={4}>
            
            {/* ROW 1 */}
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Title" />
              <TextField fullWidth size="small" placeholder="Please input" value={form.title} onChange={(e) => handleInputChange("title", e.target.value)} />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Sequence" />
              <TextField fullWidth size="small" type="number" value={form.sequence} onChange={(e) => handleInputChange("sequence", e.target.value)} />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="TopStatus" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.topStatus} onChange={(e) => handleInputChange("topStatus", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {TOP_STATUS_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            {/* ROW 2 */}
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Summary" />
              <TextField fullWidth size="small" placeholder="Please input" value={form.summary} onChange={(e) => handleInputChange("summary", e.target.value)} />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Notice Type" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.noticeType} onChange={(e) => handleInputChange("noticeType", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {NOTICE_TYPE_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Notice Country" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.noticeCountry} onChange={(e) => handleInputChange("noticeCountry", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {COUNTRY_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            {/* ROW 3 */}
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Notice Time" />
              <DateRangePickerInput value={form.noticeTime} onChange={(val) => handleInputChange("noticeTime", val)} />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <StandardLabel text="Approval Remark" />
              <TextField fullWidth size="small" placeholder="Please input" value={form.approvalRemark} onChange={(e) => handleInputChange("approvalRemark", e.target.value)} />
            </Grid>
            <Grid size={{xs: 12, md: 4}}>
              <StandardLabel text="Access Level" />
              <FormControl fullWidth size="small">
                <Select value={form.accessLevel} onChange={(e) => handleInputChange("accessLevel", e.target.value)}>
                  {ACCESS_LEVEL_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            {/* ROW 4 */}
            <Grid size={{xs: 12, md: 4}}>
              <RequiredLabel text="Display User Group" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.displayUserGroup} onChange={(e) => handleInputChange("displayUserGroup", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {USER_GROUP_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            {/* Checkbox Section 1: Popup Settings */}
            <Grid size={{xs: 12}} sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 1 }}>
              <FormControlLabel
                control={<Checkbox checked={form.isPopupEnabled} onChange={(e) => handleInputChange("isPopupEnabled", e.target.checked)} />}
                label={<Typography variant="body2" sx={{ color: "#555" }}>Select this to popup this notice when customer login at the first time. You can also setup the popup enable date as below.</Typography>}
              />
              {/* Only show Date Range if checkbox is ticked (or keep it always visible based on your preference, reference image shows it always) */}
              <Box sx={{ width: { xs: "100%", md: "33%" }, pl: 4 }}>
                 <DateRangePickerInput value={form.popupTime} onChange={(val) => handleInputChange("popupTime", val)} />
              </Box>
            </Grid>

            {/* Banner Upload Section */}
            <Grid size={{xs: 12}}>
              <Typography variant="body2" sx={{ mb: 1, color: "#555" }}>Upload Web Banner (413*130)</Typography>
              <Button variant="contained" component="label" startIcon={<CloudUpload />} sx={{ textTransform: "none", boxShadow: "none" }}>
                Upload
                <input hidden accept="image/*" type="file" onChange={handleFileUpload} />
              </Button>
              {form.bannerFile && (
                <Typography variant="caption" sx={{ ml: 2, color: "green" }}>{form.bannerFile.name} attached.</Typography>
              )}
            </Grid>

            {/* Checkbox Section 2: Banner List */}
            <Grid size={{xs: 12}}>
              <FormControlLabel
                control={<Checkbox checked={form.isBannerList} onChange={(e) => handleInputChange("isBannerList", e.target.checked)} />}
                label={<Typography variant="body2" sx={{ color: "#555" }}>Select this to display this notice in the banner list.</Typography>}
              />
            </Grid>

            {/* Rich Text Editor Section */}
            <Grid size={{xs: 12}}>
              <Typography sx={{ mb: 1, color: "#777", fontSize: "0.85rem", fontWeight: 500 }}>Notice Detail</Typography>
              <RichTextEditor
                value={form.noticeDetail}
                onChange={(content) => handleInputChange("noticeDetail", content)}
                height={350}
              />
            </Grid>

          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, px: 4, display: "flex", justifyContent: "flex-end", gap: 1.5, bgcolor: "#f9fbfd", borderTop: "1px solid #f0f0f0" }}>
          <Button variant="contained" onClick={handleSave} sx={{ px: 4, textTransform: "none", boxShadow: "none" }}>
            Add
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)} sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3, bgcolor: "#fff" }}>
            Cancel
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}