// src/pages/RD/features/General_Management/pages/WindowManagement.tsx

import { useState } from "react";
import { Box, Paper, Grid, Tooltip } from "@mui/material";
import { Add } from "@mui/icons-material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";

import WindowModal from "../components/WindowModal";

// --- Types ---
interface WindowData extends Record<string, unknown> {
  id: string | number;
  windowType: string;
  itemName: string;
  image: string;
  slideshowContentLink: string;
  sequenceNumber: number;
  startDate: string;
  endDate: string;
}

// --- Constants ---
const WINDOW_TYPE_OPTIONS = ["Banner", "Popup", "Sidebar Widget"];

const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
  { name: "windowType", label: "Window Type", type: "select", options: WINDOW_TYPE_OPTIONS },
  { name: "dateRange", label: "Date range", type: "dateRange" },
  { name: "itemName", label: "Item Name", type: "text" },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "windowType", label: "Window Type", minWidth: 120 },
  { id: "itemName", label: "Item Name", minWidth: 150 },
  {
    id: "image",
    label: (
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        Image
        <Tooltip title="Best scale 800*550" placement="top" arrow>
          <InfoOutlinedIcon sx={{ fontSize: 16, color: "#888", cursor: "pointer" }} />
        </Tooltip>
      </Box>
    ),
    minWidth: 120,
  },
  { id: "slideshowContentLink", label: "Slideshow Content Link", minWidth: 200 },
  { id: "sequenceNumber", label: "Sequence Number", minWidth: 140 },
  { id: "startDate", label: "Start Date", minWidth: 120 },
  { id: "endDate", label: "End Date", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 150, align: "center" },
];

// --- Dummy Data ---
const dummyData: WindowData[] = [
  {
    id: 1,
    windowType: "Banner",
    itemName: "Spring Sale Promo",
    image: "https://placehold.co/80x55", // Placeholder image
    slideshowContentLink: "https://example.com/spring-sale",
    sequenceNumber: 1,
    startDate: "2026-04-01",
    endDate: "2026-04-30",
  },
  {
    id: 2,
    windowType: "Popup",
    itemName: "New Feature Announcement",
    image: "https://placehold.net/400x400.png",
    slideshowContentLink: "https://example.com/new-feature",
    sequenceNumber: 2,
    startDate: "2026-05-01",
    endDate: "2026-05-15",
  },
];

export default function WindowManagement() {
  // Search State
  const [searchInput, setSearchInput] = useState({
    windowType: "",
    dateRange: "",
    itemName: "",
  });

  // Table State
  const [tableData, setTableData] = useState<WindowData[]>(dummyData);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Delete Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState<WindowData | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // --- Handlers ---
  const handleSearchChange = <K extends keyof typeof searchInput>(field: K, value: (typeof searchInput)[K]) => {
    setSearchInput((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    console.log("Searching with:", searchInput);
    setPage(0);
  };

  const handleReset = () => {
    setSearchInput({ windowType: "", dateRange: "", itemName: "" });
    setPage(0);
  };

  const handleOperationClick = (action: string, row: WindowData) => {
    if (action === "Edit") {
      console.log(`Edit clicked for: ${row.itemName}`);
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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSaveModal = (newWindowData: any) => {
    console.log("Saving window:", newWindowData);
    setIsAddModalOpen(false);
  };

  // --- Configs ---
  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {setIsAddModalOpen(true);}
    },
  ];

  const tableRenderers = {
    // 🟢 Renders the image string as an actual image tag in the table
    image: (row: WindowData) => (
      <Box
        component="img"
        src={row.image}
        alt={row.itemName}
        sx={{ height: 40, width: "auto", borderRadius: 1, display: "block" }}
      />
    ),
    operation: (row: WindowData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff", boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        <Grid container direction="column" spacing={2}>
          
          <SearchSection
            primaryFields={PRIMARY_SEARCH_FIELDS}
            values={searchInput}
            onChange={(name, val) => handleSearchChange(name as keyof typeof searchInput, val)}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<WindowData>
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
            />
          </Grid>

        </Grid>
      </Paper>

      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setRowToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this window configuration?"
      />

      <WindowModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveModal}
      />

    </Box>
  );
}