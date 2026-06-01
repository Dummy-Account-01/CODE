// src/pages/RD_Pages/Customer_Management/CustomerManagement.tsx

// ✨✨MENU DATA FOR THIS PAGE WILL BE COMING FROM: getAllMenusByRoles api response > data > menuId=2 > menuId=709

import { useState, useRef, lazy, Suspense } from "react";
import {
  Box,
  Paper,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

import dayjs from "dayjs";

import {
  COMPANY_TYPE,
  CUSTOMER_ROLE,
  ACTIVE_STATUS,
  USER_AREA,
  USER_GRADE,
  STATE_LIST,
  DISTRICT_LIST,
  SALES_GROUP,
  DISPLAY_GROUP,
  USER_GROUP,
  KYC_STATUS,
} from "../constants";
import { 
  CUSTOMER_TABLE_COLUMNS, 
  CUSTOMER_TABLE_EXTENDED_COLUMNS,
  DUMMY_API_RESPONSE_CUSTOMER_DATA,
} from "../constants";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import NoDataDesign from "@/components/NoDataDesign";
import ActiveStatusSwitch from "@/components/ActiveStatusSwitch";
import ConfirmationModal from "@/components/ConfirmationModal";
import EditOperationMenu, { OperationButton } from "@/components/EditOperationMenu";
import type { TableColumnConfig } from "@/types/types";

// importing overlay modals used in this file (these are only imported when required)
const AddCustomerModal = lazy(() => import("../components/AddCustomerModal"));
const SAPInfoFormModal = lazy(() => import("../components/SAPInfoFormModal"));
const UploadPurchaseEmailModal = lazy(() => import("../components/UploadPurchaseEmailModal"));
const KYCDetailModal = lazy(() => import("../components/KYCDetailModal"));
const DetailModal = lazy(() => import("../components/DetailModal"));
const SetB2BInfoModal = lazy(() => import("../components/SetB2BInfoModal"));
const ShippingAddressModal = lazy(() => import("../components/ShippingAddressModal"));
const SetRoleModal = lazy(() => import("../components/SetRoleModal"));
const ChangeLogModal = lazy(() => import("../components/ChangeLogModal"));

// ------------------------------------------ Types & Interfaces ------------------------------------------
interface CustomerData {
  [key: string]: string | number | boolean;
  companyId: string;
  sapId: string;
  companyName: string;
  userGroup: string;
  createDate: string;
  type: string;
  active: "Yes" | "No"; // Strict typing helps prevent bugs
  specialSupportAvailability: string;
  specialSupportValidPeriod: string;
}
interface ExtendedCustomerData {
  [key: string]: string | number | boolean;
}
// --------------------------------------------------------------------------------------------------------



// Helper to transform API data into customers table data
const transformToCustomersTableData = (data: typeof DUMMY_API_RESPONSE_CUSTOMER_DATA): CustomerData[] => {
  // Group users by sapId (or companyId) – assuming sapId uniquely identifies a customer
  const customerMap = new Map<string, typeof data>();

  data.forEach(item => {
    const key = item.sapId;
    if (!customerMap.has(key)) {
      customerMap.set(key, []);
    }
    customerMap.get(key)!.push(item);
  });

  // Build the customers array
  const customers: CustomerData[] = [];
  for (const [, users] of customerMap.entries()) {
    const firstUser = users[0]; // all users share the same company fields
    // Determine company active status: "Yes" if at least one user is active
    const hasActiveUser = users.some(u => u.isActive === "1");
    // Find earliest creation time among users
    const earliestCreation = Math.min(...users.map(u => u.creationTime));

    customers.push({
      companyId: firstUser.companyId.toString(),
      sapId: firstUser.sapId,
      companyName: firstUser.companyName,
      userGroup: '', // not available in response
      createDate: dayjs(earliestCreation).format('YYYY-MM-DD'),
      type: firstUser.companyTypeName,
      active: hasActiveUser ? "Yes" : "No",
      specialSupportAvailability: '', // not available
      specialSupportValidPeriod: '',  // not available
    });
  }
  return customers;
};
// Helper to transform API data into extended customers table data
const transformToExtendedCustomersTableData = (data: typeof DUMMY_API_RESPONSE_CUSTOMER_DATA): ExtendedCustomerData[] => {
  return data.map(item => ({
    userId: item.id.toString(),
    name: item.firstName,
    sapId: item.sapId,
    loginMobile: item.phone,
    loginEmail: item.email,
    type: item.companyTypeName, 
    active: item.isActive === "1" ? "Yes" : "No",
    role: item.roleNames?.join('\n') || '',
    // include any other fields needed for display (though not in columns)
  }));
};


export default function CustomerManagement() {

  //Initialize State with Dummy Data (Later, you will init this as [])
  const [customers, setCustomers] = useState<CustomerData[]>(() =>
    transformToCustomersTableData(DUMMY_API_RESPONSE_CUSTOMER_DATA)
  );
  const [extendedData, setExtendedData] = useState<ExtendedCustomerData[]>(() =>
    transformToExtendedCustomersTableData(DUMMY_API_RESPONSE_CUSTOMER_DATA)
  );

  // Keep the original unfiltered data for reset
  const originalCustomersData = useRef(customers);
  const originalExtendedCustomersData  = useRef(extendedData);

  const originalApiData = useRef(DUMMY_API_RESPONSE_CUSTOMER_DATA);

  // form state (only string values for simplicity)
  const [form, setForm] = useState<Record<string, string>>({
    sapId: "",
    companyName: "",
    companyType: "",
    customerName: "",
    email: "",
    customerRole: "",
    activeStatus: "",
    panNum: "",
    gstNum: "",
    mobile: "",
    userArea: "",
    userGrade: "",
    state: "",
    district: "",
    salesGroup: "",
    displayGroup: "",
    userGroup: "",
    specialSupportPeriod: "",
    kycVerificationStatus: "",
    hierarchyAuthority: "",
  });


  // state for pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null);
  const [b2bModalOpen, setB2bModalOpen] = useState(false);
  const [shippingAddressModalOpen, setShippingAddressModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [kycModalOpen, setKycModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [logModalConfig, setLogModalConfig] = useState({
    open: false,
    showTabs: true,
  });
  const [confirmConfig, setConfirmConfig] = useState<{
    open: boolean;
    message: string;
    action: string | null;
  }>({
    open: false,
    message: "",
    action: null,
  });

  const [addCustomerModalOpen, setAddCustomerModalOpen] = useState(false);
  const [sapInfoFormModalOpen, setSapInfoFormModalOpen] = useState(false);
  const [uploadEmailModalOpen, setUploadEmailModalOpen] = useState(false);


  const displayedRows = customers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );


  const handleSearch = () => {
    // Filter using the original (full) customers list as the source
    const filtered = originalCustomersData.current.filter((customer) => {
      // ----- Direct customer fields -----
      if (form.sapId && !customer.sapId.toLowerCase().includes(form.sapId.toLowerCase())) {
        return false;
      }
      if (form.companyName && !customer.companyName.toLowerCase().includes(form.companyName.toLowerCase())) {
        return false;
      }
      if (form.customerName && !customer.companyName.toLowerCase().includes(form.customerName.toLowerCase())) {
        return false;
      }
      if (form.companyType && customer.type !== form.companyType) {
        return false;
      }
      if (form.activeStatus && customer.active !== form.activeStatus) {
        return false;
      }
      if (form.userGroup && customer.userGroup !== form.userGroup) {
        return false;
      }
      if (form.specialSupportPeriod && !customer.specialSupportValidPeriod.includes(form.specialSupportPeriod)) {
        return false;
      }

      // ----- Extended fields – check against the extendedData -----
      const detailsForCustomer = extendedData.filter(u => u.sapId === customer.sapId);

      const hasExtendedMatch = (() => {
        if (!form.email && !form.mobile && !form.customerRole) {
          return true;
        }
        return detailsForCustomer.some(user => {
          if (form.email && !user.loginEmail?.toString().toLowerCase().includes(form.email.toLowerCase())) {
            return false;
          }
          if (form.mobile && !user.loginMobile?.toString().includes(form.mobile)) {
            return false;
          }
          if (form.customerRole && user.role !== form.customerRole) {
            return false;
          }
          return true;
        });
      })();

      return hasExtendedMatch;
    });

    setCustomers(filtered);
    setPage(0);
  };

  const handleReset = () => {
    setForm({
      sapId: "",
      companyName: "",
      companyType: "",
      customerName: "",
      email: "",
      customerRole: "",
      activeStatus: "",
      panNum: "",
      gstNum: "",
      mobile: "",
      userArea: "",
      userGrade: "",
      state: "",
      district: "",
      salesGroup: "",
      displayGroup: "",
      userGroup: "",
      specialSupportPeriod: "",
      kycVerificationStatus: "",
      hierarchyAuthority: "",
    });
    
    setCustomers(originalCustomersData.current);
    setExtendedData(originalExtendedCustomersData.current);
    setPage(0);
  };

  // CTA buttons handlers
  const handleExport = () => {
    // Get sapIds of currently displayed customers (after search/filter)
    const displayedSapIds = new Set(customers.map(c => c.sapId));

    // Get all original API records that belong to these sapIds
    const recordsToExport = originalApiData.current.filter(record =>
      displayedSapIds.has(record.sapId)
    );

    if (recordsToExport.length === 0) {
      // Optionally show a notification that there's nothing to export
      return;
    }

    // Collect all unique keys present in any record (to handle varying fields)
    const allKeys = [...new Set(recordsToExport.flatMap(Object.keys))];

    // CSV header row
    const headers = allKeys;

    // Map each record to a row of values
    const rows = recordsToExport.map(record =>
      allKeys.map(key => {
        const value = record[key as keyof typeof record];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') {
          // Stringify objects/arrays (e.g., roles, roleNames)
          return JSON.stringify(value);
        }
        // If a string contains a comma or newline, wrap in quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('\n'))) {
          return `"${value}"`;
        }
        return String(value);
      })
    );

    // Build CSV content
    const csvContent = [headers, ...rows]
      .map(row => row.join(','))
      .join('\n');

    // Trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'customers_export_full.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
 

  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "sapId", label: "SAP ID", type: "text" },
    { name: "companyName", label: "Company Name", type: "text" }
  ];
  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "companyType", label: "Company Type", type: "select", options: COMPANY_TYPE },
    { name: "customerName", label: "Customer Name", type: "text" },
    { name: "email", label: "Email", type: "text" },
    { name: "customerRole", label: "Customer Role", type: "select", options: CUSTOMER_ROLE },
    { name: "activeStatus", label: "Active Status", type: "select", options: ACTIVE_STATUS },
    { name: "panNum", label: "PAN Num", type: "text" },
    { name: "gstNum", label: "GST Num", type: "text" },
    { name: "mobile", label: "Mobile", type: "text" },
    { name: "userArea", label: "User Area", type: "select", options: USER_AREA },
    { name: "userGrade", label: "User Grade", type: "select", options: USER_GRADE },
    { name: "state", label: "State", type: "select", options: STATE_LIST },
    { name: "district", label: "District", type: "select", options: DISTRICT_LIST },
    { name: "salesGroup", label: "Sales Group", type: "select", options: SALES_GROUP },
    { name: "displayGroup", label: "Display Group", type: "select", options: DISPLAY_GROUP },
    { name: "userGroup", label: "User Group", type: "select", options: USER_GROUP },
    { name: "specialSupportPeriod", label: "Special Support Period", type: "dateRange" },
    { name: "kycVerificationStatus", label: "KYC Verification Status", type: "select", options: KYC_STATUS },
    { name: "hierarchyAuthority", label: "Hierarchy Authority", type: "text" },
  ];

  const CUSTOMER_PAGE_CTA_BUTTONS: CTAButtonConfig[] = [
    { label: "Export", variant: "contained", onClick: handleExport },
    { label: "Add Customer", variant: "contained", onClick: () => setAddCustomerModalOpen(true) },
    { label: "Upload Purchase Email", variant: "contained", onClick: () => setUploadEmailModalOpen(true) },
    { label: "Export Partner Network List", variant: "contained", onClick: () => console.log("Export Partner Network") },
    { 
      label: "Batch Set B2B Info", 
      variant: "contained", 
      isFileUpload: true, 
      acceptFiles: ".csv,.xlsx,.xls",
      onFileUpload: (e) => {
        const files = e.target.files;
        console.log("Files uploaded for Batch Set B2B:", files);
        // Handle file logic here later
      }
    },
    { label: "Batch Set Template", variant: "outlined", onClick: () => console.log("Batch Set Template") },
    { label: "KYC Batch Download", variant: "outlined", onClick: () => console.log("KYC Batch Download") },
    { label: "Download Address", variant: "outlined", onClick: () => console.log("Download Address") },
  ];

  // --- Define custom cell renders for the main table ---
  const mainTableRenderers = {
    active: (row: CustomerData, absoluteIndex: number) => {
      const isActive = row.active === "Yes";
      return (
        <ActiveStatusSwitch
          checked={isActive}
          onChange={(newStatus, payload) => {
            console.log("Status changed to:", newStatus, "Payload:", payload);
            // Example payload: { reason: "Did not pay" } OR { sendEmail: true }
            
            const newVal = newStatus ? "Yes" : "No";
            setCustomers((prevCustomers) => {
              const updatedData = [...prevCustomers];
              updatedData[absoluteIndex] = { ...updatedData[absoluteIndex], active: newVal };
              return updatedData;
            });
          }}
        />
      );
    },
    operation: (row: CustomerData) => (
      <>
        <EditOperationMenu 
          options={["Set B2B Info", "Hide Stock", "Address Lock", "Shipping Address"]} 
          onOptionSelect={(action) => {
            if (action === "Set B2B Info") {
              setSelectedCustomer(row); setB2bModalOpen(true);    
            } else if (action === "Address Lock") {
              setConfirmConfig({ open: true, message: "Are you sure to forbid this company to change address ?", action: "Address Lock" });
            } else if (action === "Shipping Address") {
              setShippingAddressModalOpen(true); 
            }
          }}
        />
        <OperationButton onClick={() => setKycModalOpen(true)}>KYC</OperationButton>
        <OperationButton onClick={() => setDetailModalOpen(true)}>Detail</OperationButton>
        <OperationButton onClick={() => setLogModalConfig({ open: true, showTabs: true })}>Log</OperationButton>
      </>
    )
  };

  // --- Define what renders inside the expanded row (The Sub-Table) ---
  const renderSubTable = (row: CustomerData) => {
    const extendedCustomerDetails = extendedData.filter(user => user.sapId === row.sapId);
    
    return (
      <Box sx={{ p: 2, bgcolor: '#fff', borderRadius: 1, border: '1px solid #E0E0E0', m: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {CUSTOMER_TABLE_EXTENDED_COLUMNS.map((col) => (
                <TableCell key={col.id} align='left' style={{ minWidth: col.minWidth }}>{col.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {extendedCustomerDetails.length > 0 ? (
              extendedCustomerDetails.map((subRow) => (
                <TableRow key={String(subRow.userId)} sx={{ '& .MuiTableCell-root': { py: 3 } }}>
                  {CUSTOMER_TABLE_EXTENDED_COLUMNS.map((col) => {
                    if (col.id === 'active') {
                      // Calculate isActive using the current subRow
                      const isActive = subRow.active === "Yes"; 
                      
                      return (
                        <TableCell key={col.id}>
                          <ActiveStatusSwitch
                            checked={isActive}
                            onChange={(newStatus, payload) => {
                              console.log("Sub-table status changed to:", newStatus, "Payload:", payload);
                              
                              const newVal = newStatus ? "Yes" : "No";
                              
                              // Update extendedData state instead of customers state, 
                              // matching the exact subRow by its userId
                              setExtendedData((prevExtendedData) => 
                                prevExtendedData.map((item) => 
                                  item.userId === subRow.userId 
                                    ? { ...item, active: newVal } 
                                    : item
                                )
                              );
                            }}
                          />
                        </TableCell>
                      );
                    }
                    if (col.id === 'operation') {
                      return (
                        <TableCell key={col.id}>
                          <EditOperationMenu 
                            options={["Set Role", "Reset Login", "Reset Password", "Address Lock"]}
                            onOptionSelect={(action) => {
                              if (action === "Set Role") setRoleModalOpen(true); 
                              else if (action === "Address Lock") setConfirmConfig({ open: true, message: "Are you sure to forbid this customer to change address ?", action: "Address Lock" });
                              else if (action === "Reset Login") setConfirmConfig({ open: true, message: "Are you sure you want to reset the login for this user?", action: "Reset Login" });
                              else if (action === "Reset Password") setConfirmConfig({ open: true, message: "Are you sure you want to reset the password?", action: "Reset Password" });
                            }}
                          />

                          <OperationButton onClick={() => setLogModalConfig({ open: true, showTabs: false })}>Log</OperationButton>
                        </TableCell>
                      );
                    }
                    if (col.id === 'role') {
                      return <TableCell key={col.id} sx={{ whiteSpace: 'pre-line' }}>{subRow.role}</TableCell>;
                    }
                    return <TableCell key={col.id}>{String(subRow[col.id as keyof typeof subRow] ?? "")}</TableCell>;
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow><TableCell colSpan={CUSTOMER_TABLE_EXTENDED_COLUMNS.length}><NoDataDesign /></TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </Box>
    );
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 🔍 Search Section */}
          <SearchSection 
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true}
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* CTA buttons Section */}
          <CTASection buttons={CUSTOMER_PAGE_CTA_BUTTONS} />

          {/* Table area (big) Section*/}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<CustomerData> 
              columns={CUSTOMER_TABLE_COLUMNS as TableColumnConfig[]}
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={customers.length}
              onPageChange={(newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.sapId}
              expandable={true}
              customRenderers={mainTableRenderers}
              renderExpandedRow={renderSubTable}
            />
          </Grid>

        </Grid>
      </Paper>


      {/* ----------------------------------- Rendering: Overlay Modals ------------------------------------ */}
      <Suspense fallback={null}> {/* 'null' means no loading spinner, it just waits seamlessly */}
        {/* RENDER SET B2B INFO MODAL */}
        <SetB2BInfoModal
          open={b2bModalOpen}
          onClose={() => setB2bModalOpen(false)}
          data={selectedCustomer} 
        />
        {/* RENDER SHIPPING ADDRESS MODAL */}
        <ShippingAddressModal 
          open={shippingAddressModalOpen}
          onClose={() => setShippingAddressModalOpen(false)}
        />
        {/* RENDER SET ROLE MODAL */}
        <SetRoleModal 
          open={roleModalOpen} 
          onClose={() => setRoleModalOpen(false)} 
        />
        {/* RENDER DYNAMIC CONFIRMATION MODAL */}
        <ConfirmationModal 
          open={confirmConfig.open} 
          onClose={() => setConfirmConfig((prev) => ({ ...prev, open: false }))} 
          message={confirmConfig.message} // Dynamically injects the correct message
          onConfirm={() => {
            console.log(`${confirmConfig.action} Confirmed`);
            if (confirmConfig.action === "Reset Password") {
              // e.g., api.resetPassword(...)
            }

            // Close modal after confirmation
            setConfirmConfig((prev) => ({ ...prev, open: false }));
          }}
        />
        {/* RENDER KYC MODAL */}
        <KYCDetailModal 
          open={kycModalOpen} 
          onClose={() => setKycModalOpen(false)} 
        />
        {/* RENDER DETAIL MODAL */}
        <DetailModal 
          open={detailModalOpen} 
          onClose={() => setDetailModalOpen(false)} 
        />
        {/* RENDER CHANGE LOG MODAL */}
        <ChangeLogModal 
          open={logModalConfig.open} 
          showTabs={logModalConfig.showTabs}
          onClose={() => setLogModalConfig((prev) => ({ ...prev, open: false }))} 
        />

        {/* RENDER ADD CUSTOMER MODAL */}
        <AddCustomerModal 
          open={addCustomerModalOpen} 
          onClose={() => setAddCustomerModalOpen(false)} 
          onProceed={() => {
            setAddCustomerModalOpen(false); // Close first modal
            setSapInfoFormModalOpen(true);  // Open the detailed form overlay
          }}
        />

        {/* RENDER SAP INFO FORM MODAL */}
        <SAPInfoFormModal 
          open={sapInfoFormModalOpen}
          onClose={() => setSapInfoFormModalOpen(false)}
        />
        {/* RENDER UPLOAD EMAIL MODAL */}
        <UploadPurchaseEmailModal 
          open={uploadEmailModalOpen} 
          onClose={() => setUploadEmailModalOpen(false)} 
        />
      </Suspense>

    </Box>
  );
}