// src/pages/RD/features/Order_Management/pages/WarrantyOrderManagement.tsx

import { useState } from "react";
import { 
  Box, 
  Grid, 
  Paper
} from "@mui/material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

// --- 1. Search Configuration ---
const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "userSapId", label: "User SAP ID", type: "text" },
  { name: "orderNo", label: "Order No", type: "text" },
  { name: "sapNo", label: "SAP NO", type: "text" },
];

const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "orderStatus", label: "Order Status", type: "select", options: ["Pending", "Processing", "Completed", "Failed"] },
  { name: "createTime", label: "Create Time", type: "dateRange" },
];

// --- 2. Table Configuration ---
interface WarrantyProductData extends Record<string, unknown> {
  serialNumber: string;
  productCode: string;
  productName: string;
  amount: string;
  extendedType: string;
  warrantyValidTo: string;
}

interface WarrantyOrderData extends Record<string, unknown> {
  id: string; // Internal unique ID
  orderNumber: string;
  sapNo: string;
  createTime: string;
  userSapId: string;
  orderAmount: string;
  orderStatus: string;
  products: WarrantyProductData[]; // Array of nested items for the expanded row
}

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "expand", label: "", minWidth: 50 }, // Required by CustomTable for the expand arrow
  { id: "orderNumber", label: "Order number", minWidth: 150 },
  { id: "sapNo", label: "SAP No", minWidth: 130 },
  { id: "createTime", label: "Create Time", minWidth: 160 },
  { id: "userSapId", label: "User SapId", minWidth: 120 },
  { id: "orderAmount", label: "Order Amount", minWidth: 130 },
  { id: "orderStatus", label: "Order Status", minWidth: 120 },
  { id: "operations", label: "Operation", align: "center", minWidth: 275 },
];

const NESTED_TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "serialNumber", label: "Serial number", minWidth: 150 },
  { id: "productCode", label: "Product code", minWidth: 130 },
  { id: "productName", label: "Product name", minWidth: 200 },
  { id: "amount", label: "Amount", minWidth: 100 },
  { id: "extendedType", label: "Extended type", minWidth: 150 },
  { id: "warrantyValidTo", label: "Warranty Valid to", minWidth: 140 },
];

// --- Mock Data ---
const MOCK_WARRANTY_ORDERS: WarrantyOrderData[] = [
  {
    id: "WAR-001",
    orderNumber: "ORD-2026-5541",
    sapNo: "SAP-998821",
    createTime: "2026-05-05 10:30:00",
    userSapId: "USAP-01",
    orderAmount: "₹15,000.00",
    orderStatus: "Completed",
    products: [
      {
        serialNumber: "SN-10293847",
        productCode: "300210200",
        productName: "DS-7616HI-ST",
        amount: "₹10,000.00",
        extendedType: "2 Years Extended",
        warrantyValidTo: "2028-05-05",
      },
      {
        serialNumber: "SN-10293848",
        productCode: "300210201",
        productName: "DS-2CE16D0T",
        amount: "₹5,000.00",
        extendedType: "1 Year Standard",
        warrantyValidTo: "2027-05-05",
      }
    ]
  },
  {
    id: "WAR-002",
    orderNumber: "ORD-2026-5542",
    sapNo: "SAP-998822",
    createTime: "2026-05-04 14:15:00",
    userSapId: "USAP-02",
    orderAmount: "₹8,500.00",
    orderStatus: "Pending",
    products: [
      {
        serialNumber: "SN-55667788",
        productCode: "300210300",
        productName: "DS-7204HQHI",
        amount: "₹8,500.00",
        extendedType: "1 Year Standard",
        warrantyValidTo: "2027-05-04",
      }
    ]
  }
];

export default function WarrantyOrderManagementPage() {
  // --- Search State ---
  const [searchParams, setSearchParams] = useState<Record<string, unknown>>({
    userSapId: "",
    orderNo: "",
    sapNo: "",
    orderStatus: "",
    createTime: "",
  });

  const handleFilterChange = (name: string, value: unknown) => {
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with:", searchParams);
  };

  const handleReset = () => {
    setSearchParams({
      userSapId: "",
      orderNo: "",
      sapNo: "",
      orderStatus: "",
      createTime: "",
    });
  };

  // --- CTA Configuration ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    { label: "Order Download", variant: "contained", onClick: () => console.log("Order Download clicked") },
  ];

  // --- Table State ---
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Custom Table Renderers (For the Operations column)
  const customRenderers = {
    operations: (row: WarrantyOrderData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("Sync from SAP clicked for", row.id)}>
          Sync from SAP
        </OperationButton>
        <OperationButton onClick={() => console.log("Submit Again clicked for", row.id)}>
          Submit Again
        </OperationButton>
      </Box>
    ),
  };

  // --- Nested Table Renderer ---
  // --- Nested Table Renderer ---
  const renderNestedTable = (row: WarrantyOrderData) => {
    return (
      <Box sx={{ margin: 1, p: 2, bgcolor: "#F9FBFD" }}>
        
        {/* Reusing CustomTable for Nested Data */}
        <CustomTable<WarrantyProductData>
          columns={NESTED_TABLE_COLUMNS}
          data={row.products}
          page={0}
          rowsPerPage={row.products.length > 0 ? row.products.length : 10} // Show all items
          totalCount={row.products.length}
          onPageChange={() => {}} // Disabled for nested tables
          onRowsPerPageChange={() => {}} // Disabled for nested tables
          getRowId={(item) => item.serialNumber}
          showPagination={false} // Turn off pagination for inner tables
          tableBgColor="#ffffff"
        />
      </Box>
    );
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>

          {/* 1. Search Section */}
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            values={searchParams}
            onChange={handleFilterChange}
            onSearch={handleSearch}
            onReset={handleReset}
            hasFoldButton={true}
            defaultUnfold={true} // Default unfold as requested
          />

          {/* 2. CTA Section */}
          <CTASection 
            buttons={CTA_BUTTONS} 
          />

          {/* 3. Custom Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<WarrantyOrderData>
              columns={TABLE_COLUMNS}
              data={MOCK_WARRANTY_ORDERS}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={MOCK_WARRANTY_ORDERS.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.id}
              customRenderers={customRenderers}
              
              // Enable Expandable Rows!
              expandable={true}
              renderExpandedRow={renderNestedTable}
              
            />
          </Grid>

        </Grid>
      </Paper>
    </Box>
  );
}