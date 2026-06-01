// src/pages/RD/features/General_Management/pages/EmailEdit.tsx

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

import YesNoSwitch from "@/components/YesNoSwitch";
import RichTextEditor from "@/components/RichTextEditor";

// --- Constants ---
const TEMPLATE_OPTIONS = ["Welcome Email", "Password Reset", "Order Confirmation", "Verification Code"];
const COUNTRY_OPTIONS = ["Global", "India", "USA", "UK"];
const SUBSCRIBE_TYPE_OPTIONS = ["Type A", "Type B", "Type C"];
const TYPE_OPTIONS = ["System", "Marketing", "Alert"];

// ---------------- Helper Components ----------------
const RequiredLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    <span style={{ color: "red", marginRight: "4px" }}>*</span>{text}:
  </Typography>
);

const StandardLabel = ({ text }: { text: string }) => (
  <Typography sx={{ mb: 1, color: "#333", fontSize: "0.85rem", fontWeight: 500 }}>
    {text}:
  </Typography>
);

export default function EmailEdit() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Checking if we are editing an existing template
  const isEditing = Boolean(searchParams.get("isEditing"));         

  // Centralized Form State
  const [form, setForm] = useState({
    title: "",
    country: "",
    template: "",
    subscribeType: "",
    description: "",
    type: "",
    
    // Toggles & Contents
    sendEmail: false,
    emailContent: "",
    
    sendInternetEmail: false,
    internetMessageContent: "",
    
    sendPushMessage: false,
    pushMessageData: "",
    pushMessageTemplate: "",
  });

  const handleInputChange = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleConfirm = () => {
    console.log("Saving Email Template Payload:", form);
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
            
            {/* --- TOP SECTION: 2 COLUMNS --- */}
            <Grid size={{ xs: 12, md: 6 }}>
              <RequiredLabel text="Title" />
              <TextField fullWidth size="small" placeholder="Please input" value={form.title} onChange={(e) => handleInputChange("title", e.target.value)} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              {/* Based on image, Country does not have a red asterisk */}
              <StandardLabel text="Country" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.country} onChange={(e) => handleInputChange("country", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {COUNTRY_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <RequiredLabel text="Template" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.template} onChange={(e) => handleInputChange("template", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {TEMPLATE_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <RequiredLabel text="Subscribe type" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.subscribeType} onChange={(e) => handleInputChange("subscribeType", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {SUBSCRIBE_TYPE_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <RequiredLabel text="Description" />
              <TextField fullWidth size="small" placeholder="Please input" value={form.description} onChange={(e) => handleInputChange("description", e.target.value)} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <RequiredLabel text="Type" />
              <FormControl fullWidth size="small">
                <Select displayEmpty value={form.type} onChange={(e) => handleInputChange("type", e.target.value)}>
                  <MenuItem value="" disabled>Please select</MenuItem>
                  {TYPE_OPTIONS.map((opt) => (<MenuItem key={opt} value={opt}>{opt}</MenuItem>))}
                </Select>
              </FormControl>
            </Grid>

            {/* --- SECTION: SEND EMAIL --- */}
            <Grid size={{ xs: 12 }}>
              <StandardLabel text="Send Email" />
              <YesNoSwitch 
                  checked={form.sendEmail} 
                  onChange={(e) => handleInputChange("sendEmail", e.target.checked)} 
                />
            </Grid>
            <Grid size={{ xs: 12 }} sx={{ pt: "8px !important" }}>
              <StandardLabel text="Email Content" />
              <RichTextEditor
                value={form.emailContent}
                onChange={(content) => handleInputChange("emailContent", content)}
                height={350}
              />
            </Grid>

            {/* --- SECTION: SEND INTERNET EMAIL --- */}
            <Grid size={{ xs: 12 }}>
              <StandardLabel text="Send Internet Email" />
              <YesNoSwitch 
                  checked={form.sendInternetEmail} 
                  onChange={(e) => handleInputChange("sendInternetEmail", e.target.checked)} 
                />
            </Grid>
            <Grid size={{ xs: 12 }} sx={{ pt: "8px !important" }}>
              <StandardLabel text="Internet Message Template Content" />
              <TextField fullWidth multiline rows={4} placeholder="Please enter your work goals" value={form.internetMessageContent} onChange={(e) => handleInputChange("internetMessageContent", e.target.value)} />
            </Grid>

            {/* --- SECTION: SEND PUSH MESSAGE --- */}
            <Grid size={{ xs: 12 }}>
              <StandardLabel text="Send Push Message" />
              <YesNoSwitch 
                  checked={form.sendPushMessage} 
                  onChange={(e) => handleInputChange("sendPushMessage", e.target.checked)} 
                />
            </Grid>
            <Grid size={{ xs: 12 }} sx={{ pt: "8px !important" }}>
              <StandardLabel text="Push Message Data" />
              <TextField fullWidth multiline rows={4} value={form.pushMessageData} onChange={(e) => handleInputChange("pushMessageData", e.target.value)} />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <StandardLabel text="Push Message Template" />
              <TextField fullWidth multiline rows={4} value={form.pushMessageTemplate} onChange={(e) => handleInputChange("pushMessageTemplate", e.target.value)} />
            </Grid>

          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, px: 4, display: "flex", justifyContent: "flex-end", gap: 1.5, bgcolor: "#f9fbfd", borderTop: "1px solid #f0f0f0" }}>
          <Button variant="contained" onClick={handleConfirm} sx={{ px: 4, textTransform: "none", boxShadow: "none" }}>
            Confirm
          </Button>
          <Button variant="outlined" onClick={() => navigate(-1)} sx={{ color: "#666", borderColor: "#d9d9d9", textTransform: "none", px: 3, bgcolor: "#fff" }}>
            Cancel
          </Button>
        </Box>

      </Paper>
    </Box>
  );
}