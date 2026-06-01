// src/pages/RD_Pages/Customer_Management/components/SAPInfoFormModal.tsx

import React, { useState } from "react";
import { 
  Dialog, 
  Box, 
  Typography, 
  IconButton, 
  Grid,  
  type SelectChangeEvent, 
  Button
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ModalFormField from "./ModalFormField";


// ----------------------------------------- Main Component -----------------------------------------
interface SAPInfoFormModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SAPInfoFormModal({ open, onClose }: SAPInfoFormModalProps) {
  const [form, setForm] = useState({
    userSapId: "", userName: "", userEmail: "",
    userTelephone: "", userMobile: "", countryName: "",
    currency: "", saleOrg: "", saleDept: "",
    saleGroup: "", saleSapId: "", state: "",
    gst: "", pan: "", userGroup: "",
    priceGroup: "", userGrade: "", userArea: "",
    branch: "", docusignEmail: "", financeEmail: "",
    purchaseEmail: "", domesticTradeBusiness: "", domesticTradeBusinessEmail: "",
    hierarchyAuthority: "", creatToCountry: "", displayUserGroup: "", attribute: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Reset form when modal closes (optional, but good practice similar to AddCustomerModal)
  const handleCloseLocal = () => {
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCloseLocal} maxWidth="xl" fullWidth PaperProps={{ sx: { maxWidth: '1400px' } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>Get Info From SAP</Typography>
        <IconButton onClick={handleCloseLocal} size="small"><CloseIcon /></IconButton>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={4}>
          {/* Column 1 */}
          <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <ModalFormField label="User SAP ID" name="userSapId" value={form.userSapId} onChange={handleChange} />
            <ModalFormField label="User Telephone" name="userTelephone" value={form.userTelephone} onChange={handleChange} />
            <ModalFormField label="Currency" name="currency" value={form.currency} onChange={handleChange} />
            <ModalFormField label="Sale Group" name="saleGroup" value={form.saleGroup} onChange={handleChange} />
            <ModalFormField label="GST" name="gst" value={form.gst} onChange={handleChange} />
            <ModalFormField label="Price Group" name="priceGroup" value={form.priceGroup} onChange={handleChange} />
            <ModalFormField label="Branch" name="branch" value={form.branch} onChange={handleChange} />
            <ModalFormField label="Purchase Email" name="purchaseEmail" value={form.purchaseEmail} onChange={handleChange} />
            <ModalFormField label="Hierarchy Authority" name="hierarchyAuthority" required isSelect value={form.hierarchyAuthority} onChange={handleChange} />
            <ModalFormField label="Display User Group" name="displayUserGroup" required isSelect value={form.displayUserGroup} onChange={handleChange} />
          </Grid>

          {/* Column 2 */}
          <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <ModalFormField label="User Name" name="userName" value={form.userName} onChange={handleChange} />
            <ModalFormField label="User Mobile" name="userMobile" value={form.userMobile} onChange={handleChange} />
            <ModalFormField label="Sale Org" name="saleOrg" value={form.saleOrg} onChange={handleChange} />
            <ModalFormField label="Sale SapId" name="saleSapId" value={form.saleSapId} onChange={handleChange} />
            <ModalFormField label="PAN" name="pan" value={form.pan} onChange={handleChange} />
            <ModalFormField label="User Grade" name="userGrade" isSelect value={form.userGrade} onChange={handleChange} />
            <ModalFormField label="Docusign Email" name="docusignEmail" value={form.docusignEmail} onChange={handleChange} />
            <ModalFormField label="Domestic Trade Business" name="domesticTradeBusiness" value={form.domesticTradeBusiness} onChange={handleChange} />
            <ModalFormField label="Creat To Country" name="creatToCountry" isSelect value={form.creatToCountry} onChange={handleChange} />
            <ModalFormField label="Attribute" name="attribute" required isSelect value={form.attribute} onChange={handleChange} />
          </Grid>

          {/* Column 3 */}
          <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <ModalFormField label="User Email" name="userEmail" value={form.userEmail} onChange={handleChange} />
            <ModalFormField label="Country Name" name="countryName" value={form.countryName} onChange={handleChange} />
            <ModalFormField label="Sale Dept" name="saleDept" value={form.saleDept} onChange={handleChange} />
            <ModalFormField label="State" name="state" value={form.state} onChange={handleChange} />
            <ModalFormField label="User Group" name="userGroup" value={form.userGroup} onChange={handleChange} />
            <ModalFormField label="User Area" name="userArea" isSelect value={form.userArea} onChange={handleChange} />
            <ModalFormField label="Finance Email" name="financeEmail" value={form.financeEmail} onChange={handleChange} />
            <ModalFormField label="Domestic Trade Business Email" name="domesticTradeBusiness Email" value={form.domesticTradeBusinessEmail} onChange={handleChange} />
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ p: 2, borderTop: '1px solid #E0E0E0', display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button onClick={handleCloseLocal} variant="outlined" sx={{ color: 'text.primary', borderColor: '#d9d9d9', textTransform: 'none' }}>Cancel</Button>
        <Button variant="contained" sx={{ textTransform: 'none' }}>OK</Button>
      </Box>
    </Dialog>
  );
}