// src/pages/RD/features/General_Management/pages/ProvinceManagement.tsx

import { useState } from "react";
import { Box, Paper, Grid } from "@mui/material";
import { Add } from "@mui/icons-material";

import DynamicInputSection, { type InputFieldConfig } from "@/components/DynamicInputSection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";

import ProvinceModal from "../components/ProvinceModal";

// --- Types ---
interface ProvinceData extends Record<string, unknown> {
  id: string | number;
  countryId: number | string;
  provinceId: number | string;
  provinceCode: string;
  provinceName: string;
  creator: string;
  creationTime: string;
  notifiedAdmin: string;
}

// --- Constants ---
const REGION_OPTIONS = ["India", "USA", "Global"];

const INPUT_FIELDS: InputFieldConfig[] = [
  { name: "regionName", label: "Region Name", type: "select", options: REGION_OPTIONS },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "countryId", label: "Country Id", minWidth: 100 },
  { id: "provinceId", label: "Province Id", minWidth: 100 },
  { id: "provinceCode", label: "Province Code", minWidth: 120 },
  { id: "provinceName", label: "Province Name", minWidth: 180 },
  { id: "creator", label: "Creator", minWidth: 120 },
  { id: "creationTime", label: "creation Time", minWidth: 180 },
  { id: "notifiedAdmin", label: "Notified Admin", minWidth: 150 },
  { id: "operation", label: "Operate", minWidth: 120, align: "center" },
];

// --- Dummy Data ---
const dummyData: ProvinceData[] = [
  { id: 1, countryId: 444, provinceId: 3061, provinceCode: "26", provinceName: "Andaman and Nico.In.", creator: "zhengkun", creationTime: "2022-05-30 12:35:42", notifiedAdmin: "" },
  { id: 2, countryId: 444, provinceId: 3062, provinceCode: "01", provinceName: "Andhra Pradesh", creator: "zhengkun", creationTime: "2022-05-30 12:35:42", notifiedAdmin: "" },
  { id: 3, countryId: 444, provinceId: 3063, provinceCode: "02", provinceName: "Arunachal Pradesh", creator: "zhengkun", creationTime: "2022-05-30 12:35:43", notifiedAdmin: "" },
  { id: 4, countryId: 444, provinceId: 3064, provinceCode: "03", provinceName: "Assam", creator: "zhengkun", creationTime: "2022-05-30 12:35:43", notifiedAdmin: "" },
  { id: 5, countryId: 444, provinceId: 3069, provinceCode: "30", provinceName: "Delhi", creator: "zhengkun", creationTime: "2022-05-30 12:35:44", notifiedAdmin: "sss" },
];

export default function ProvinceManagement() {
  // Input State
  const [inputValues, setInputValues] = useState({
    regionName: "India",
  });

  // Table State
  const [tableData, setTableData] = useState<ProvinceData[]>(dummyData);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<ProvinceData | null>(null);

  // --- Handlers ---
  const handleInputChange = (name: string, value: unknown) => {
    setInputValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    setIsAddModalOpen(true);
  };

  const handleSaveNewProvince = (newProvinceData: { provinceCode: string; provinceName: string; notifiedAdmin: string }) => {
    console.log("Saving new province payload:", newProvinceData);
    
    // Add it to the table data locally to see it immediately
    setTableData((prev) => [...prev, {
      id: Date.now(),
      countryId: 444, // Hardcoded for demo based on your region input
      provinceId: Date.now().toString().slice(-4), 
      provinceCode: newProvinceData.provinceCode,
      provinceName: newProvinceData.provinceName,
      creator: "zhengkun",
      creationTime: new Date().toISOString().replace('T', ' ').split('.')[0],
      notifiedAdmin: newProvinceData.notifiedAdmin,
    }]);
    
    setIsAddModalOpen(false);
  };

  const handleOperationClick = (action: string, row: ProvinceData) => {
    if (action === "Edit") {
      console.log(`Edit clicked for: ${row.provinceName}`);
    } else if (action === "Delete") {
      setRowToDelete(row);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = () => {
    if (rowToDelete) {
      setTableData((prev) => prev.filter((item) => item.id !== rowToDelete.id));
    }
    setIsDeleteModalOpen(false);
    setRowToDelete(null);
  };

  // --- Configs ---
  const tableRenderers = {
    operation: (row: ProvinceData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Grid container direction="column" spacing={2}>
        
        {/* Top Input Section */}
        <Grid sx={{ width: "100%" }}>
          <DynamicInputSection
            fields={INPUT_FIELDS}
            values={inputValues}
            onChange={handleInputChange}
            onSubmit={handleAdd}
            submitLabel="Add" 
            submitStartIcon={<Add />}
          />
        </Grid>

        {/* Bottom Table Section */}
        <Grid sx={{ width: "100%", minWidth: 0 }}>
          <Paper elevation={0} sx={{ borderRadius: 1, background: "#fff", overflow: "hidden", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)", p: 2 }}>
            <CustomTable<ProvinceData>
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
              selectable={false}
              expandable={false}
              tableBgColor="#fff" // Clean white background for the table wrapper
            />
          </Paper>
        </Grid>

      </Grid>

      {/* Confirmation Modal for Deletion */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setRowToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this province?"
      />

      <ProvinceModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveNewProvince}
      />

    </Box>
  );
}