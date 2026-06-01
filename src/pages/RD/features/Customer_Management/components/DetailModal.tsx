// src/pages/RD_Pages/Customer_Management/components/DetailModal.tsx

import CloseIcon from "@mui/icons-material/Close";
import { FieldRow, FieldCell } from "@/components/FieldLayout";

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DetailModal({ open, onClose }: DetailModalProps) {
  if (!open) return null;

  // Dummy Data
  const DUMMY_DETAIL_DATA = {
    b2bInfo: {
      salesOrg: "8304",
      mobile: "9447903909",
      email: "info@ajddistributorcochin.com",
      grade: "",
      area: "T1",
      region: "Delhi",
      priceGroup: "",
      userGroup: "003",
      district: "",
      pan: "",
      gst: "",
      purchaseEmail: "",
      financeEmail: "",
      allowAddressEditing: "Yes",
      allowStockDisplay: "Yes",
      salesName: "Ayush",
      salesEmail: "345689@QQ.COM",
      branchManagerName: "Prasad",
      regionalManagerName: "Ayush Prasad",
      shippingAddress: "A.J Distributor, 91-04844045015, 39,5771 B1,K.C Joshep Road, Kochi, Delhi, null, 682036",
      billingAddress: "A.J Distributor, 91-04844045015, 39,5771 B1,K.C Joshep Road, Kochi, Delhi, null, 682036",
    },
    crmInfo: {
      partnerNo: "",
      region: "India",
      crmLeadId: "",
      crmOwnerName: "",
      esalesAccountId: "",
      active: "Activated",
      status: "Registed",
      companyName: "A.J Distributor",
      city: "Kochi",
      stateProvince: "Delhi",
      phone: "9447903909",
      addressLine1: "",
      zipCode: "",
      addressLine2: "",
      taxId: "",
      companyType: "Distributor",
      numberOfEmployees: "",
      website: "",
      totalSecurityRevenue: "",
      totalCCTVRevenue: "",
      avgVideoInstSize: "",
      createdTime: "2025-06-19 08:03:36",
      approvedTime: "2026-02-18 16:46:08",
      companyEmail: "info@ajddistributorcochin.com",
      modifiedTime: "2026-02-18 03:30:11",
      isAuthorized: "",
      businessLicenseNumber: "",
      createdBy: "zhengkun",
      modifiedBy: "zhengkun",
      vaspStatus: "",
    }
  };

  const data = DUMMY_DETAIL_DATA;

  return (
    // Overlay
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1301,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
    }} onClick={onClose}>
      
      {/* Modal Container */}
      <div 
        style={{
          backgroundColor: '#fff', width: '95%', maxWidth: '1400px', borderRadius: '8px',
          boxShadow: '0px 8px 24px rgba(0,0,0,0.12)', display: 'flex', flexDirection: 'column',
          maxHeight: '95vh', overflow: 'hidden',
        }} 
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '16px 24px', borderBottom: '1px solid #E0E0E0'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#333' }}>
            Detail
          </h2>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', color: '#666' }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Content (Scrollable) */}
        <div style={{ padding: '24px', overflowY: 'auto' }}>
          
          {/* --- Section 1: B2B/SAP Information --- */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600, color: '#333' }}>
              B2B/SAP Information
            </div>

            <div style={{ border: '1px solid #E0E0E0', borderBottom: 'none' }}>
              <FieldRow>
                <FieldCell label="Sales Organization" value={data.b2bInfo.salesOrg} width="33.33%" />
                <FieldCell label="Mobile" value={data.b2bInfo.mobile} width="33.33%" />
                <FieldCell label="Email" value={data.b2bInfo.email} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Grade" value={data.b2bInfo.grade} width="33.33%" />
                <FieldCell label="Area" value={data.b2bInfo.area} width="33.33%" />
                <FieldCell label="Region" value={data.b2bInfo.region} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Price Group" value={data.b2bInfo.priceGroup} width="33.33%" />
                <FieldCell label="User Group" value={data.b2bInfo.userGroup} width="33.33%" />
                <FieldCell label="District" value={data.b2bInfo.district} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="PAN" value={data.b2bInfo.pan} width="33.33%" />
                <FieldCell label="GST" value={data.b2bInfo.gst} width="33.33%" />
                <FieldCell label="Purchase Email" value={data.b2bInfo.purchaseEmail} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Finance Email" value={data.b2bInfo.financeEmail} width="33.33%" />
                <FieldCell label="Allow Address Editing" value={data.b2bInfo.allowAddressEditing} width="33.33%" />
                <FieldCell label="Allow Stock Display" value={data.b2bInfo.allowStockDisplay} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Sales Name" value={data.b2bInfo.salesName} width="33.33%" />
                <FieldCell label="Sales Email" value={data.b2bInfo.salesEmail} width="33.33%" />
                <FieldCell label="Brach Manager Name" value={data.b2bInfo.branchManagerName} width="33.33%" noBorderRight />
              </FieldRow>
              {/* This row has only 1 item filled in the screenshot (1/3 width), others empty but border exists */}
              <FieldRow>
                <FieldCell label="Reginal Manager Name" value={data.b2bInfo.regionalManagerName} width="33.33%" />
                <FieldCell label="" value="" width="33.33%" />
                <FieldCell label="" value="" width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Shipping Address" value={data.b2bInfo.shippingAddress} width="100%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Billing Address" value={data.b2bInfo.billingAddress} width="100%" noBorderRight />
              </FieldRow>
            </div>
          </div>

          {/* --- Section 2: CRM Information --- */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600, color: '#333' }}>
              CRM Information
            </div>

            <div style={{ border: '1px solid #E0E0E0', borderBottom: 'none' }}>
              <FieldRow>
                <FieldCell label="Partner No." value={data.crmInfo.partnerNo} width="33.33%" />
                <FieldCell label="Region" value={data.crmInfo.region} width="33.33%" />
                <FieldCell label="CRM Lead ID" value={data.crmInfo.crmLeadId} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="CRM Owner Name" value={data.crmInfo.crmOwnerName} width="33.33%" />
                <FieldCell label="Esales Account ID" value={data.crmInfo.esalesAccountId} width="33.33%" />
                <FieldCell label="Active" value={data.crmInfo.active} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Status" value={data.crmInfo.status} width="33.33%" />
                <FieldCell label="Company Name" value={data.crmInfo.companyName} width="33.33%" />
                <FieldCell label="City" value={data.crmInfo.city} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="State/Province" value={data.crmInfo.stateProvince} width="33.33%" />
                <FieldCell label="Phone" value={data.crmInfo.phone} width="33.33%" />
                <FieldCell label="Address Line 1" value={data.crmInfo.addressLine1} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Zip Code" value={data.crmInfo.zipCode} width="33.33%" />
                <FieldCell label="Address Line 2" value={data.crmInfo.addressLine2} width="33.33%" />
                <FieldCell label="Tax Id" value={data.crmInfo.taxId} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Company Type" value={data.crmInfo.companyType} width="33.33%" />
                <FieldCell label="Number of Employees" value={data.crmInfo.numberOfEmployees} width="33.33%" />
                <FieldCell label="Website" value={data.crmInfo.website} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Total Security Revenue" value={data.crmInfo.totalSecurityRevenue} width="33.33%" />
                <FieldCell label="Total CCTV Revenue" value={data.crmInfo.totalCCTVRevenue} width="33.33%" />
                <FieldCell label="Average Video Installation Size" value={data.crmInfo.avgVideoInstSize} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Created Time" value={data.crmInfo.createdTime} width="33.33%" />
                <FieldCell label="Approved Time" value={data.crmInfo.approvedTime} width="33.33%" />
                <FieldCell label="Company Email" value={data.crmInfo.companyEmail} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Modified Time" value={data.crmInfo.modifiedTime} width="33.33%" />
                <FieldCell label="Is Authorized" value={data.crmInfo.isAuthorized} width="33.33%" />
                <FieldCell label="Business License Number" value={data.crmInfo.businessLicenseNumber} width="33.33%" noBorderRight />
              </FieldRow>
              <FieldRow>
                <FieldCell label="Created By" value={data.crmInfo.createdBy} width="33.33%" />
                <FieldCell label="Modified By" value={data.crmInfo.modifiedBy} width="33.33%" />
                <FieldCell label="Vasp Status" value={data.crmInfo.vaspStatus} width="33.33%" noBorderRight />
              </FieldRow>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}