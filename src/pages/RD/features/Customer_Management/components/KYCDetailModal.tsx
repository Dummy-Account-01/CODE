// src/pages/RD_Pages/Customer_Management/components/KYCDetailModal.tsx

import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { FieldRow, FieldCell } from "@/components/FieldLayout";

interface KYCDetailModalProps {
  open: boolean;
  onClose: () => void;
}

export default function KYCDetailModal({ open, onClose }: KYCDetailModalProps) {
  if (!open) return null;

  const DUMMY_KYC_DATA = {
    system: {
      sapId: "602617",
      companyName: "A.J Distributor",
      gst: "",
      pan: "",
      loginEmail: "info@ajdistributor.com",
      state: "Delhi",
      city: "Kochi",
      pinCode: "682036",
      addressOfOrg: "39,5771 B1, K.C Joshep Road",
    },
    nonSystem: {
      tan: "",
      category: "Proprietor",
      accountant: {
        name: "5858",
        email: "wangchaowx7@hikvision.com",
        contact: "6123123002",
      },
      owner: {
        name: "6625",
        email: "wangchaowx7@hikvision.com",
        contact: "6123123002",
        designation: "6625",
      },
      incorporationDate: "18 June 2025",
    },
    attachments: {
      gstCertificate: "GST.pdf",
      panCopy: "PAN.pdf",
    },
  };

  // In the future, you can accept 'data' as a prop
  const data = DUMMY_KYC_DATA; 

  return (
    // Overlay (Fixed background)
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1301,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }} onClick={onClose}>
      
      {/* Modal Container (White box) */}
      <div 
        style={{
          backgroundColor: '#fff',
          width: '95%',
          maxWidth: '1400px',
          borderRadius: '8px',
          boxShadow: '0px 8px 24px rgba(0,0,0,0.12)',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '95vh',
          overflow: 'hidden',
        }} 
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 24px',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#333' }}>
            KYC Details
          </h2>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              color: '#666'
            }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Content (Scrollable) */}
        <div style={{ padding: '24px', overflowY: 'auto' }}>
          
          {/* --- Section 1: System Fields --- */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600, color: '#333' }}>
              System Fields 
              <span 
                title="Data shown here is from when the user applied. Click the update button to refresh with the latest SAP info." 
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <InfoOutlinedIcon 
                  style={{ fontSize: 16, color: '#999', cursor: 'help' }} 
                />
              </span>
            </div>

            <div style={{ border: '1px solid #E0E0E0', borderBottom: 'none' }}>
              {/* Row 1 */}
              <FieldRow>
                <FieldCell label="SAP ID" value={data.system.sapId} width="50%" />
                <FieldCell label="Company Name" value={data.system.companyName} width="50%" noBorderRight />
              </FieldRow>

              {/* Row 2 */}
              <FieldRow>
                <FieldCell label="GST" value={data.system.gst} width="33.33%" />
                <FieldCell label="PAN" value={data.system.pan} width="33.33%" />
                <FieldCell label="Login Email" value={data.system.loginEmail} width="33.33%" noBorderRight />
              </FieldRow>

              {/* Row 3 */}
              <FieldRow>
                <FieldCell label="State" value={data.system.state} width="33.33%" />
                <FieldCell label="City" value={data.system.city} width="33.33%" />
                <FieldCell label="PIN Code" value={data.system.pinCode} width="33.33%" noBorderRight />
              </FieldRow>

              {/* Row 4 */}
              <FieldRow>
                <FieldCell label="Address of Org" value={data.system.addressOfOrg} width="100%" />
              </FieldRow>
            </div>
          </div>

          {/* --- Section 2: Non-System Fields --- */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600, color: '#333' }}>
              Non-System Fields
            </div>

            <div style={{ border: '1px solid #E0E0E0', borderBottom: 'none' }}>
               {/* Row 1 */}
               <FieldRow>
                <FieldCell label="TAN" value={data.nonSystem.tan} width="50%" />
                <FieldCell label="Category" value={data.nonSystem.category} width="50%" noBorderRight />
              </FieldRow>
              
              {/* Row 2 */}
              <FieldRow>
                <FieldCell label="Name of Accountant" value={data.nonSystem.accountant.name} width="33.33%" />
                <FieldCell label="Email ID of Accountant" value={data.nonSystem.accountant.email} width="33.33%" />
                <FieldCell label="Contact Number of Accountant" value={data.nonSystem.accountant.contact} width="33.33%" noBorderRight />
              </FieldRow>

              {/* Row 3 */}
              <FieldRow>
                <FieldCell label="Name of Owner/Director/HOD" value={data.nonSystem.owner.name} width="33.33%" />
                <FieldCell label="Email of Owner/Director/HOD" value={data.nonSystem.owner.email} width="33.33%" />
                <FieldCell label="Contact Number of Owner/Director" value={data.nonSystem.owner.contact} width="33.33%" noBorderRight />
              </FieldRow>

               {/* Row 4 */}
               <FieldRow>
                <FieldCell label="Designation of Owner/Director" value={data.nonSystem.owner.designation} width="50%" />
                <FieldCell label="Date of Incorporation/Registration" value={data.nonSystem.incorporationDate} width="50%" noBorderRight />
              </FieldRow>
            </div>
          </div>

          {/* --- Section 3: Attachments --- */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: '#d32f2f', marginRight: '4px' }}>*</span>
                <span style={{ minWidth: '120px' }}>GST Certificate:</span>
                <a href="#" style={{ color: '#1976d2', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                   <AttachFileIcon style={{ fontSize: 16, transform: 'rotate(45deg)' }} /> 
                   {data.attachments.gstCertificate}
                </a>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: '#d32f2f', marginRight: '4px' }}>*</span>
                <span style={{ minWidth: '120px' }}>PAN Copy:</span>
                <a href="#" style={{ color: '#1976d2', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                   <AttachFileIcon style={{ fontSize: 16, transform: 'rotate(45deg)' }} /> 
                   {data.attachments.panCopy}
                </a>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}