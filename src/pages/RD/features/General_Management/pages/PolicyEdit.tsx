// src/pages/RD/features/General_Management/pages/PolicyEdit.tsx

import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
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
} from "@mui/material";

import RichTextEditor from "@/components/RichTextEditor";


// --- Constants ---
const PORTAL_OPTIONS = ["RD Portal", "ePartner", "SRD"];
const TYPE_OPTIONS = ["Promotion", "Rebate", "Standard"];


// ---------------- Helper Component: Mandatory Label ----------------
const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}:
  </Typography>
);

export default function PolicyEdit() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Extract query parameters
  const isVersion = searchParams.get("isVersion") === "1";
  const policyId = searchParams.get("policyId");

  const [form, setForm] = useState({
    policyName: "",
    portal: "",
    type: "",
    versionName: "",
    versionContent: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log("Saving payload:", { ...form, policyId, isVersion });
    // Future API call goes here
    navigate(-1); // Go back to the list after saving
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Page Container */}
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header */}
        <Box sx={{ p: 2, px: 3, borderBottom: "1px solid #f0f0f0" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, color: "#333" }}>
            {isVersion ? "Create Version" : "Create Policy"}
          </Typography>
        </Box>

        {/* Form Body */}
        <Box sx={{ p: 4 }}>
          <Grid container spacing={4}>
            
            {/* Row 1 */}
            <Grid size={{ xs: 12, md: 4 }}>
              <RequiredLabel text="Policy Name" />
              <TextField
                fullWidth
                size="small"
                placeholder="Please input"
                value={form.policyName}
                onChange={(e) => handleInputChange("policyName", e.target.value)}
                disabled={isVersion} 
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <RequiredLabel text="Portal" />
              <FormControl fullWidth size="small">
                <Select
                  displayEmpty
                  value={form.portal}
                  onChange={(e) => handleInputChange("portal", e.target.value)}
                  disabled={isVersion}
                >
                  <MenuItem value="" disabled><Typography variant="body2" sx={{ color: "#aaa" }}>Please select</Typography></MenuItem>
                  {PORTAL_OPTIONS.map((opt) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <RequiredLabel text="Type" />
              <FormControl fullWidth size="small">
                <Select
                  displayEmpty
                  value={form.type}
                  onChange={(e) => handleInputChange("type", e.target.value)}
                  disabled={isVersion}
                >
                  <MenuItem value="" disabled><Typography variant="body2" sx={{ color: "#aaa" }}>Please select</Typography></MenuItem>
                  {TYPE_OPTIONS.map((opt) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Row 2 */}
            <Grid size={{ xs: 12, md: 4 }}>
              <RequiredLabel text="Version Name" />
              <TextField
                fullWidth
                size="small"
                placeholder="Please input"
                value={form.versionName}
                onChange={(e) => handleInputChange("versionName", e.target.value)}
              />
            </Grid>

            {/* Row 3 - Rich Text Editor */}
            <Grid size={{ xs: 12 }}>
              <RequiredLabel text="Version Content" />
              
              <RichTextEditor
                value={form.versionContent}
                onChange={(content) => handleInputChange("versionContent", content)}
                placeholder="Write your policy content here..."
              />
            </Grid>

          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, px: 4, display: "flex", justifyContent: "flex-end", gap: 1.5, bgcolor: "#f9fbfd", borderTop: "1px solid #f0f0f0" }}>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ px: 4, textTransform: "none", boxShadow: "none" }}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
            sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3, bgcolor: "#fff" }}
          >
            Back
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}