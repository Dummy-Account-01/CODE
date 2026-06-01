// src/pages/RD/features/General_Management/pages/HelpCenterEdit.tsx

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
const SUPER_HELP_OPTIONS = ["How to use our website", "Account Management", "Transactions", "Policies"];

// ---------------- Helper Components ----------------
const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text} :
  </Typography>
);

const StandardLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    {text} :
  </Typography>
);

export default function HelpCenterEdit() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // If an ID is passed in the URL, we are editing. Otherwise, we are adding.
  const isEditing = Boolean(searchParams.get("id"));

  // Form State
  const [form, setForm] = useState({
    helpTitle: "",
    sequenceNumber: "0",
    superHelpTitle: "",
    content: "",
  });

  const handleInputChange = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirm = () => {
    console.log("Saving Help Center Payload:", form);
    navigate(-1);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header */}
        <Box sx={{ p: 2, px: 3, borderBottom: "1px solid #f0f0f0" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, color: "#333" }}>
            {isEditing ? "Edit" : "Add"}
          </Typography>
        </Box>

        {/* Form Body */}
        <Box sx={{ p: 4 }}>
          <Grid container spacing={4}>
            
            {/* ROW 1 */}
            <Grid size={{xs: 12, md: 6}}>
              <RequiredLabel text="Help Title" />
              <TextField 
                fullWidth 
                size="small" 
                placeholder="Please input" 
                value={form.helpTitle} 
                onChange={(e) => handleInputChange("helpTitle", e.target.value)} 
              />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
              <RequiredLabel text="Sequence Number" />
              <TextField 
                fullWidth 
                size="small" 
                type="number" 
                value={form.sequenceNumber} 
                onChange={(e) => handleInputChange("sequenceNumber", e.target.value)} 
              />
            </Grid>

            {/* ROW 2 */}
            <Grid size={{xs: 12, md: 6}}>
              <RequiredLabel text="Super Help Title" />
              <FormControl fullWidth size="small">
                <Select 
                  displayEmpty 
                  value={form.superHelpTitle} 
                  onChange={(e) => handleInputChange("superHelpTitle", e.target.value)}
                >
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {SUPER_HELP_OPTIONS.map((opt) => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Rich Text Editor Section */}
            <Grid size={{xs: 12}}>
              <StandardLabel text="Content" />
              <RichTextEditor
                value={form.content}
                onChange={(content) => handleInputChange("content", content)}
                height={350}
              />
            </Grid>

          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, px: 4, display: "flex", justifyContent: "flex-end", gap: 1.5, bgcolor: "#f9fbfd", borderTop: "1px solid #f0f0f0" }}>
          <Button 
            variant="contained" 
            onClick={handleConfirm} 
            sx={{ px: 4, textTransform: "none", boxShadow: "none" }}
          >
            Confirm
          </Button>
          <Button 
            variant="outlined" 
            onClick={() => navigate(-1)} 
            sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3, bgcolor: "#fff" }}
          >
            Cancel
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}