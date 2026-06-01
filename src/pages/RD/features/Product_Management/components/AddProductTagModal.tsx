// src/pages/RD/features/Product_Management/components/AddProductTagModal.tsx

import { useState, useMemo, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, TextField, Button, Box, IconButton, MenuItem, Tooltip, Chip, CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

// --- Global API ---
import { useSendDataMutation } from "@/store/api/globalApi"; 
import { notify } from "@/utils/notify";


interface AddProductTagModalProps {
  open: boolean;
  onClose: () => void;
  mode?: "add" | "edit";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData?: any; 
}

// Helper component to replicate the specific "Label on left, Input on right" layout
const FormRow = ({ 
  label, required, tooltip, children, errorText 
}: { 
  label: string, required?: boolean, tooltip?: string, children: React.ReactNode, errorText?: string 
}) => (
  <Box sx={{ display: 'flex', mb: errorText ? 3 : 2.5, position: 'relative' }}>
    <Box 
      sx={{ 
        width: 180, 
        textAlign: 'right', 
        mr: 2, 
        pt: 0.75, 
        display: 'flex', 
        alignItems: 'flex-start', 
        justifyContent: 'flex-end' 
      }}
    >
      {required && <span style={{ color: "red", marginRight: 4 }}>*</span>}
      <Typography variant="body2" sx={{ color: "#333", fontWeight: 500 }}>
        {label}:
      </Typography>
      {tooltip && (
        <Tooltip title={tooltip} placement="top" arrow>
          <InfoOutlinedIcon sx={{ ml: 0.5, fontSize: 16, color: "#999" }} />
        </Tooltip>
      )}
    </Box>
    <Box sx={{ flex: 1, position: 'relative' }}>
      {children}
      {errorText && (
        <Typography variant="caption" color="error" sx={{ position: 'absolute', bottom: -20, left: 0 }}>
          {errorText}
        </Typography>
      )}
    </Box>
  </Box>
);

const REQUIRED_FIELDS = ["tags", "startFrom", "startEnd", "productDisplayValue"];

export default function AddProductTagModal({ open, onClose, mode = "add", initialData }: AddProductTagModalProps) {
  
  // --- API Hook ---
  const [sendData, { isLoading: isSubmitting }] = useSendDataMutation();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [form, setForm] = useState<Record<string, any>>({
    tags: "",
    startFrom: "",
    startEnd: "",
    useTo: [], 
    productDisplayValue: "",
    tagDisplayValue: "",
    homepageDisplayName: "",
  });

  // --- File Upload States ---
  const [pictureFile, setPictureFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImageId, setUploadedImageId] = useState<number | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // --- Prefill Logic ---
  useEffect(() => {
    if (open) {
      if (mode === "edit" && initialData) {
        setForm({
          tags: initialData.tagName || "", 
          startFrom: initialData.startTimeYmd || "",
          startEnd: initialData.endTimeYmd || "", 
          useTo: initialData.useToList || [], 
          productDisplayValue: initialData.sort ? String(initialData.sort) : "",
          tagDisplayValue: initialData.tagDisplayValue || "",
          homepageDisplayName: initialData.homepageDisplayName || "",
        });
        
        // Prefill image data if available
        setUploadedImageId(initialData.image || null);
        setUploadedImageUrl(initialData.imageUrl || null);
      } else {
        // Reset form completely for 'Add' mode
        setForm({
          tags: "",
          startFrom: "",
          startEnd: "",
          useTo: [], 
          productDisplayValue: "",
          tagDisplayValue: "",
          homepageDisplayName: "",
        });
        setUploadedImageId(null);
        setUploadedImageUrl(null);
      }
      setTouched({});
      setPictureFile(null);
    }
  }, [open, mode, initialData]);

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    REQUIRED_FIELDS.forEach((field) => {
      if (typeof form[field] === "string" && (!form[field] || form[field].trim() === "")) {
        errs[field] = "This field is required";
      }
    });
    return errs;
  }, [form]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // --- INTEGRATED FILE UPLOAD ---
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setPictureFile(file); // Update UI to show filename

      // Construct FormData for multipart/form-data request
      const formData = new FormData();
      formData.append("businessOperate", "productTag");
      formData.append("file", file);

      setIsUploading(true);
      
      try {
        const res = await sendData({
          service: "portal-base", // Updated to match portal-base endpoint
          url: "/uploadFileByOperateGroup",
          method: "POST",
          body: formData, // RTK Query automatically sets the correct boundary/headers for FormData
        }).unwrap();

        if (res.code === 200 && res.data && res.data.length > 0) {
          const uploadedData = res.data[0];
          setUploadedImageId(uploadedData.id);
          setUploadedImageUrl(uploadedData.url);
          notify.success("Image uploaded successfully");
        } else {
          notify.error(res.message || "Failed to upload image");
          setPictureFile(null); // Revert UI if upload failed
    }
      } catch (error) {
        console.error("Upload error:", error);
        notify.error("An error occurred while uploading the image");
        setPictureFile(null);
      } finally {
        setIsUploading(false);
        // Clear input value so the same file can be re-selected if necessary
        event.target.value = '';
      }
    }
  };

  const handleSubmit = async () => {
    const allTouched = REQUIRED_FIELDS.reduce((acc, field) => ({ ...acc, [field]: true }), {});
    setTouched(allTouched);

    if (Object.keys(errors).length === 0) {
        try {
          const payload = {
          // If editing, pass the ID back up
          ...(mode === "edit" && initialData ? { productTagId: initialData.productTagId } : {}),
            tagName: form.tags,
            startTimeYmd: form.startFrom,
            endTimeYmd: form.startEnd,
            useToList: form.useTo,
            sort: parseInt(form.productDisplayValue, 10),
            tagDisplayValue: form.tagDisplayValue ? parseInt(form.tagDisplayValue, 10) : null,
            homepageDisplayName: form.homepageDisplayName,
          
          // --- Use the dynamically uploaded IDs/URLs ---
          image: uploadedImageId, 
          imageUrl: uploadedImageUrl, 
          };

        // Determine URL based on the mode
        const endpoint = mode === "add" 
          ? "/productTagManage/addProductTag" 
          : "/productTagManage/editProductTag"; // Update this with your actual edit endpoint

          const res = await sendData({
          service: "b2b-product",
          url: endpoint,
            method: "POST",
            body: payload,
          }).unwrap();

          if (res.code === 200) {
          notify.success("The item has been saved successfully"); 
          onClose(); 
        } else {
          notify.error(res.errorMessage || res.message || "Something went wrong while saving"); // Toast added for backend-driven failure
          }
        } catch (error) {
        console.error(`Failed to ${mode} product tag:`, error);
        notify.error(`Failed to ${mode} product tag`); 
      }
    }
  };

  const hasError = (field: string) => touched[field] && !!errors[field];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      {/* Header */}
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography component="span" variant="subtitle1" fontWeight={600}>
          {mode === "edit" ? "Edit" : "Add"}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "grey.500" }}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 4, mt: 2 }}>
        <Box sx={{ maxWidth: 600, mx: "auto" }}>
          
          <FormRow label="Tags" required errorText={hasError("tags") ? errors.tags : ""}>
            <TextField fullWidth size="small" placeholder="Please input" value={form.tags} onChange={(e) => handleChange("tags", e.target.value)} onBlur={() => handleBlur("tags")} error={hasError("tags")} />
          </FormRow>

          <FormRow label="Start From" required errorText={hasError("startFrom") ? errors.startFrom : ""}>
            <TextField fullWidth size="small" type="date" InputLabelProps={{ shrink: true }} value={form.startFrom} onChange={(e) => handleChange("startFrom", e.target.value)} onBlur={() => handleBlur("startFrom")} error={hasError("startFrom")} />
          </FormRow>

          <FormRow label="Start End" required errorText={hasError("startEnd") ? errors.startEnd : ""}>
            <TextField fullWidth size="small" type="date" InputLabelProps={{ shrink: true }} value={form.startEnd} onChange={(e) => handleChange("startEnd", e.target.value)} onBlur={() => handleBlur("startEnd")} error={hasError("startEnd")} />
          </FormRow>

          <FormRow label="Use to">
            <TextField 
              fullWidth 
              size="small" 
              select 
              SelectProps={{
                multiple: true,
                renderValue: (selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {(selected as string[]).map((value) => (
                      <Chip
                        key={value}
                        label={value}
                        size="small"
                        onMouseDown={(e) => e.stopPropagation()}
                        onDelete={() => {
                          const newArray = (form.useTo as string[]).filter((item) => item !== value);
                          handleChange("useTo", newArray);
                        }}
                        sx={{ height: 20, fontSize: "0.75rem" }}
                      />
                    ))}
                  </Box>
                ),
              }}
              value={form.useTo} 
              onChange={(e) => handleChange("useTo", e.target.value)}
            >
              <MenuItem value="01">Scheme</MenuItem>
            </TextField>
          </FormRow>

          <FormRow 
            label="Product Display Value" 
            required 
            tooltip="Define product display order. Sum up value for each tag under particular goods. Goods with greatest value display at first place." 
            errorText={hasError("productDisplayValue") ? errors.productDisplayValue : ""}
          >
            <TextField 
              fullWidth 
              size="small" 
              type="number"
              placeholder="1 - 10"
              InputProps={{ inputProps: { min: 1, max: 10 } }}
              value={form.productDisplayValue} 
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") return handleChange("productDisplayValue", "");
                const num = parseInt(val, 10);
                if (!isNaN(num) && num >= 1 && num <= 10) {
                  handleChange("productDisplayValue", num.toString());
                }
              }} 
              onBlur={() => handleBlur("productDisplayValue")} 
              error={hasError("productDisplayValue")} 
            />
          </FormRow>

          <FormRow label="Tag Display Value" tooltip="Define tag display order. Higher numbers stand more forward.">
            <TextField 
              fullWidth 
              size="small" 
              type="number"
              placeholder="1 - 999"
              InputProps={{ inputProps: { min: 1, max: 999 } }}
              value={form.tagDisplayValue} 
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") return handleChange("tagDisplayValue", "");
                const num = parseInt(val, 10);
                if (!isNaN(num) && num >= 1 && num <= 999) {
                  handleChange("tagDisplayValue", num.toString());
                }
              }} 
            />
          </FormRow>

          {/* Picture Field with Loading State */}
          <FormRow label="Picture(1280*200)">
            <Box 
              component="label" 
              sx={{ 
                width: 100, height: 100, border: "1px dashed #d9d9d9", borderRadius: 1, 
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
                cursor: isUploading ? "default" : "pointer", 
                bgcolor: "#fafafa", "&:hover": { borderColor: isUploading ? "#d9d9d9" : "#1677ff" },
                overflow: "hidden", px: 1 
              }}
            >
              <input type="file" hidden accept="image/*" onChange={handleFileUpload} disabled={isUploading} />
              
              {isUploading ? (
                <CircularProgress size={24} sx={{ color: "#1677ff" }} />
              ) : pictureFile ? (
                <Typography variant="caption" color="primary" align="center" sx={{ wordBreak: 'break-all' }}>
                  {pictureFile.name}
                </Typography>
              ) : uploadedImageUrl ? (
                <Typography variant="caption" color="primary" align="center" sx={{ wordBreak: 'break-all' }}>
                  Existing Image
                </Typography>
              ) : (
                <>
                  <AddIcon sx={{ color: "#999", mb: 0.5 }} />
                  <Typography variant="caption" color="textSecondary">Upload</Typography>
                </>
              )}
            </Box>
          </FormRow>

          <FormRow label="Homepage Display Name">
            <TextField fullWidth size="small" placeholder="Please input" value={form.homepageDisplayName} onChange={(e) => handleChange("homepageDisplayName", e.target.value)} />
          </FormRow>

        </Box>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions sx={{ p: 2, px: 3, borderTop: "1px solid #eee" }}>
        <Button variant="outlined" onClick={onClose} disabled={isSubmitting || isUploading} sx={{ color: "#666", borderColor: "#ccc", textTransform: "none", px: 3 }}>
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={handleSubmit} 
          disabled={isSubmitting || isUploading}
          startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : null}
          sx={{ px: 3, textTransform: "none", boxShadow: "none" }}
        >
          {isSubmitting ? "Saving..." : "OK"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}