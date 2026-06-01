// src/pages/RD/features/Marketing_Management/pages/OnlineTrainingList.tsx

import { useState } from "react";
import { Box, Grid, Paper } from "@mui/material";
import { Add } from "@mui/icons-material";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";

import CreateTrainingInfoModal from "../components/CreateTrainingInfoModal";

// --- 1. Mock Data ---
const MOCK_COUNTRIES = ["India", "Nepal", "Sri Lanka", "Bangladesh"];

const MOCK_TABLE_DATA = [
  {
    id: "TRN-001",
    trainingNo: "ONL-2026-001",
    trainingName: "Q2 Advanced Product Certification",
    startDate: "2026-06-01",
    endDate: "2026-06-15",
    displayStartDate: "2026-05-20",
    displayEndDate: "2026-06-15",
    country: "India",
    creationDate: "2026-05-10",
    createBy: "Ayush Prasad",
    publish: "Published",
  },
  {
    id: "TRN-002",
    trainingNo: "ONL-2026-002",
    trainingName: "New Dealer Onboarding Series",
    startDate: "2026-07-01",
    endDate: "2026-12-31",
    displayStartDate: "2026-06-15",
    displayEndDate: "2026-12-31",
    country: "Nepal",
    creationDate: "2026-05-12",
    createBy: "Zhengkun",
    publish: "Unpublished",
  },
];

// --- 2. Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "trainingNo", label: "Training No", minWidth: 140 },
  { id: "trainingName", label: "Training Name", minWidth: 220, truncateText: true },
  { id: "startDate", label: "Start Date", minWidth: 120 },
  { id: "endDate", label: "End Date", minWidth: 120 },
  { id: "displayStartDate", label: "Display Start Date", minWidth: 150 },
  { id: "displayEndDate", label: "Display End Date", minWidth: 150 },
  { id: "country", label: "Country", minWidth: 120 },
  { id: "creationDate", label: "Creation Date", minWidth: 130 },
  { id: "publish", label: "Publish", minWidth: 100 },
  { id: "action", label: "Action", minWidth: 140, align: "center" },
];

export default function OnlineTrainingList() {
  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>({
    country: "",
    trainingName: "",
    creationDate: "",
    createBy: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Table State ---
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- Handlers ---
  const handleSearch = () => {
    // Local mock filtering logic
    const filtered = MOCK_TABLE_DATA.filter((item) => {
      const matchCountry = form.country ? item.country === form.country : true;
      const matchName = form.trainingName 
        ? item.trainingName.toLowerCase().includes((form.trainingName as string).toLowerCase()) 
        : true;
      const matchCreator = form.createBy 
        ? item.createBy.toLowerCase().includes((form.createBy as string).toLowerCase()) 
        : true;

      return matchCountry && matchName && matchCreator;
    });

    setTableData(filtered);
    setPage(0);
  };

  const handleAdd = () => {
    setIsModalOpen(true);
  };

  const handleReset = () => {
    setForm({
      country: "",
      trainingName: "",
      creationDate: "",
      createBy: "",
    });
    setTableData(MOCK_TABLE_DATA);
    setPage(0);
  };
  

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "country", label: "Country", type: "select", options: MOCK_COUNTRIES },
    { name: "trainingName", label: "Training Name", type: "text" },
    { name: "creationDate", label: "Creation Date", type: "dateRange" },
    { name: "createBy", label: "Creation By", type: "text" },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Add", 
      startIcon: <Add />,
      variant: "contained", 
      onClick: handleAdd 
    },
  ];

  // Custom renderer for the action column
  const customRenderers = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    action: (row: any) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => console.log("Edit:", row.id)}>
          Edit
        </OperationButton>
        <OperationButton onClick={() => console.log("Delete:", row.id)}>
          Delete
        </OperationButton>
      </Box>
    ),
    // Optional: Add custom styling for the Publish column (e.g., colored text or a switch)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    publish: (row: any) => (
      <Box sx={{ color: row.publish === "Published" ? "#1BCC83" : "#F39E3A", fontWeight: 500 }}>
        {row.publish}
      </Box>
    ),
  };

  // Pagination slicing for mock data
  const displayedRows = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          {/* 1. Search Section */}
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            advancedFields={[]}
            hasFoldButton={false} // <-- No fold/unfold button
            defaultUnfold={true}  // <-- Default unfold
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
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={tableData.length}
              onPageChange={setPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => String(row.id)}
              customRenderers={customRenderers}
              selectable={false}
              freezeLast={1}
            />
          </Grid>

        </Grid>
      </Paper>

      {/* --- Create Training Modal --- */}
      <CreateTrainingInfoModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </Box>
  );
}