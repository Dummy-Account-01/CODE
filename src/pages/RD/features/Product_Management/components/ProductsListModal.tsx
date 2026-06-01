// src/pages/RD/features/Product_Management/components/ProductsListModal.tsx

import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  IconButton,
  Box,
  Grid
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";

// --- Global API & Notifications ---
import { useSendDataMutation } from "@/store/api/globalApi";
import { notify } from "@/utils/notify";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import AddProductModal from "./AddProductModal";

interface ProductsListModalProps {
  open: boolean;
  onClose: () => void;
  tagId?: string | null; // Passed down from the parent when "Products" is clicked
}

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "productCode", label: "Product Code", minWidth: 150 },
  { id: "productName", label: "Product Name", minWidth: 250, truncateText: true },
  { id: "operation", label: "Operation", minWidth: 100, align: "center" },
];

// --- CONSTANT DEFAULT STATE ---
// Defining this outside the component prevents infinite loops caused by new object references!
const DEFAULT_SEARCH = { productCode: "", productName: "" };

export default function ProductsListModal({ open, onClose, tagId }: ProductsListModalProps) {
  // --- API Hook ---
  const [sendData] = useSendDataMutation();

  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>(DEFAULT_SEARCH);
  const [searchParams, setSearchParams] = useState<Record<string, unknown>>(DEFAULT_SEARCH);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // --- Table State ---
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [tableData, setTableData] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // ==========================================
  // API INTEGRATION: Fetch Table Data
  // ==========================================
  const fetchTableData = useCallback(async () => {
    // Prevent fetching if the modal is closed or no tag is selected
    if (!open || !tagId) return; 

    try {
      const payload = {
        pagination: {
          current: page + 1, // Backend uses 1-based indexing
          pageSize: rowsPerPage
        },
        condition: {
          productTagId: Number(tagId),
          // Mapping search fields to API expectations (assuming productCode is materialCode in backend logic)
          materialCode: searchParams.productCode || null,
          productName: searchParams.productName || null
        }
      };

      const res = await sendData({
        service: "b2b-product",
        url: "/productTagManage/getProductListByTagId",
        method: "POST",
        body: payload
      }).unwrap();

      if (res.code === 200 && res.data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedData = res.data.list.map((item: any) => ({
          id: item.productTagItemId,     // Unique ID for the row
          productCode: item.productSapId, // Mapped from API
          productName: item.productName,
          raw: item                      // Store raw data just in case
        }));

        setTableData(mappedData);
        setTotalCount(res.data.pagination?.total || res.data.totalSize || 0);
      }
    } catch (error) {
      console.error("Failed to fetch products list:", error);
      notify.error("Failed to load products list");
    }
  }, [open, tagId, page, rowsPerPage, searchParams, sendData]);

  
  // Effect 1: Fetch data ONLY when the modal is open and dependencies change
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchTableData();
    }
  }, [open, fetchTableData]);

  // Effect 2: Clean up state ONLY when the modal transitions to closed
  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(DEFAULT_SEARCH);
      setSearchParams(DEFAULT_SEARCH);
      setPage(0);
      setTableData([]);
    }
  }, [open]); // <-- This effect only cares about the 'open' state, eliminating the loop

  // --- Handlers ---
  const handleSearch = () => {
    setSearchParams(form);
    setPage(0);
  };

  const handleReset = () => {
    setForm(DEFAULT_SEARCH);
    setSearchParams(DEFAULT_SEARCH);
    setPage(0);
  };

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "productCode", label: "Product Code", type: "text" },
    { name: "productName", label: "Product Name", type: "text" },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Add", 
      startIcon: <AddIcon />,
      variant: "contained", 
      onClick: () => setIsAddModalOpen(true)
    },
  ];

  const customRenderers = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    operation: (row: any) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("Remove Product ID:", row.id)}>
          Delete
        </OperationButton>
      </Box>
    ),
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg" sx={{ "& .MuiDialog-paper": { maxHeight: '90vh' } }}>
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee" }}>
        <Typography component="span" variant="subtitle1" fontWeight={600}>Products</Typography>
        <IconButton onClick={onClose} sx={{ color: "grey.500" }}><CloseIcon fontSize="small" /></IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, mt: 2, bgcolor: "#fcfcfc" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* 2. CTA Section */}
          <CTASection buttons={CTA_BUTTONS} />

          {/* 3. Table Section */}
          <Grid sx={{ width: "100%", minWidth: 0, mt: 1 }}>
            <CustomTable
              columns={TABLE_COLUMNS}
              data={tableData} 
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={totalCount} 
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => String(row.id)}
              customRenderers={customRenderers}
            />
          </Grid>
          
        </Grid>
      </DialogContent>

      {/* --- Nested Add Modal --- */}
      <AddProductModal 
        open={isAddModalOpen} 
        // tagId={tagId || null}
        onClose={() => {
          setIsAddModalOpen(false);
          // Only refresh if we successfully inserted a row, checking 'open' ensures we are still viewing the parent modal
          if(open) fetchTableData(); 
        }} 
      />

    </Dialog>
  );
}