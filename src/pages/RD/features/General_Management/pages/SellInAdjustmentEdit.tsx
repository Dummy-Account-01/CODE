// src/pages/RD/features/General_Management/pages/SellInAdjustmentEdit.tsx

import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Box,
  Paper,
  Grid,
  Typography,
  Button,
} from "@mui/material";
import { Add, UploadFile, Download } from "@mui/icons-material";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import SellInAdjustmentModal, { type AdjustmentForm } from "../components/SellInAdjustmentModal";

// --- Types ---
interface AdjustmentDetailData extends Record<string, unknown> {
  id: string | number;
  rdId: string;
  companyName: string;
  type: string;
  materialCode: string;
  mopPrice: number;
  quantity: number;
  changeAmount: number;
  reason: string;
}

// --- Constants ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "rdId", label: "RD ID", minWidth: 120 },
  { id: "companyName", label: "Company Name", minWidth: 150 },
  { id: "type", label: "Type", minWidth: 120 },
  { id: "materialCode", label: "Material Code", minWidth: 150 },
  { id: "mopPrice", label: "MOP Price", minWidth: 120 },
  { id: "quantity", label: "Quantity", minWidth: 100 },
  { id: "changeAmount", label: "Change Amount", minWidth: 150 },
  { id: "reason", label: "Reason", minWidth: 180 },
  { id: "operation", label: "Operation", minWidth: 120, align: "center" },
];

export default function SellInAdjustmentEdit() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Extract query parameters (e.g., Increase or Decrease)
  const adjustType = searchParams.get("adjustType") || "Adjustment";
  const viewType = searchParams.get("viewType");

  // Pagination State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Data State (Empty for now until user adds requests)
  const [tableData, setTableData] = useState<AdjustmentDetailData[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<AdjustmentDetailData | null>(null);

  // --- Handlers ---
  const handleOperationClick = (action: string, row: AdjustmentDetailData) => {
    if (action === "Delete") {
      setTableData((prev) => prev.filter((item) => item.id !== row.id));
    } else if (action === "Edit") {
      setEditingRow(row);
      setIsModalOpen(true);
    }
  };

  const handleModalSave = (modalData: AdjustmentForm & { changeAmount: number; type: string }) => {
    if (editingRow) {
      // Update existing row
      setTableData((prev) =>
        prev.map((item) =>
          item.id === editingRow.id ? { ...item, ...modalData, mopPrice: Number(modalData.mopPrice), quantity: Number(modalData.quantity) } : item
        )
      );
    } else {
      // Add new row
      const newRow: AdjustmentDetailData = {
        id: Date.now(), // Generate a temporary local ID
        ...modalData,
        mopPrice: Number(modalData.mopPrice),
        quantity: Number(modalData.quantity),
      };
      setTableData((prev) => [...prev, newRow]);
    }
  };

  const handleSave = () => {
    console.log("Saving Adjustment Data:", tableData);
    navigate(-1);
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "New Request",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        setEditingRow(null);
        setIsModalOpen(true);
      },
    },
    {
      label: "Import List",
      variant: "contained",
      startIcon: <UploadFile />,
      isFileUpload: true, // Uses the file upload logic from your CTASection
      acceptFiles: ".csv,.xlsx,.xls",
      onFileUpload: (e) => {
        const file = e.target.files?.[0];
        if (file) {
          console.log("File selected for import:", file.name);
          // Logic to parse file and populate table
        }
      },
    },
    {
      label: "Download Template",
      variant: "outlined",
      startIcon: <Download />,
      onClick: () => {
        console.log("Downloading template...");
      },
    },
  ];

  const tableRenderers = {
    operation: (row: AdjustmentDetailData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Page Container */}
      <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        
        {/* Header */}
        <Box sx={{ p: 2, px: 3, borderBottom: "1px solid #f0f0f0" }}>
          <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600, color: "#333" }}>
            {viewType === "add" ? `Create ${adjustType}` : `Edit ${adjustType}`}
          </Typography>
        </Box>

        {/* Body Section */}
        <Box sx={{ p: 3.5 }}>
          <Grid container direction="column" spacing={2}>
            
            {/* Action Buttons */}
            <CTASection buttons={CTA_BUTTONS} />

            {/* Data Table */}
            <Grid sx={{ width: "100%", minWidth: 0 }}>
              <CustomTable<AdjustmentDetailData>
                columns={TABLE_COLUMNS}
                data={tableData}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={tableData.length}
                onPageChange={setPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                getRowId={(row) => row.id}
                customRenderers={tableRenderers}
              />
            </Grid>

          </Grid>
        </Box>

        {/* Footer Actions */}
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

      <SellInAdjustmentModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleModalSave}
        initialData={
            editingRow
            ? {
                rdId: editingRow.rdId,
                companyName: editingRow.companyName,
                materialCode: editingRow.materialCode,
                mopPrice: editingRow.mopPrice,
                quantity: editingRow.quantity,
                reason: editingRow.reason,
                }
            : null
        }
        adjustType={adjustType}
      />

    </Box>
  );
}