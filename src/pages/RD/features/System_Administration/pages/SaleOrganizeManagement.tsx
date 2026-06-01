// src/pages/RD/features/System_Administration/pages/SaleOrganizeManagement.tsx

import { useState, useMemo, useEffect } from "react";
import { Box, Paper, Grid, Button, Divider, CircularProgress, Typography, Popover } from "@mui/material";
import WarningIcon from "@mui/icons-material/Warning";

import DynamicInputSection, { type InputFieldConfig } from "@/components/DynamicInputSection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import { notify } from '@/utils/notify';

import AddSaleOrgModal, { type AddSaleOrgModalData } from "../components/AddSaleOrgModal";

import { 
  useGetSaleOrganizeEditQuery, 
  useGetAllParentsSaleOrganizeQuery, 
  useEditSubmitMutation,
} from '@/store/api/saleOrgApi';

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SaleOrganizeData, SaleOrganizeEditData, TableColumnConfig } from "@/types/types";


const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "no", label: "NO." },
  { id: "factoryId", label: "factoryId" },
  { id: "factoryName", label: "Factory Name" },
  { id: "salesOrgId", label: "Sales Org ID" },
  { id: "normalStockLocation", label: "Normal Stock Location" },
  { id: "specialStockLocation", label: "Special Stock Location" },
  { id: "operation", label: "Operation", align: "center" },
];

// Helper to get error message from RTK Query error
const getErrorMessageFromFetch = (error: FetchBaseQueryError | SerializedError | undefined): string => {
  if (!error) return "Unknown error";
  if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
    return (error.data as { message: string }).message;
  }
  if ('message' in error && error.message) {
    return error.message;
  }
  return "Failed to load data.";
};

export default function SaleOrganizeManagement() {
  const [formValues, setFormValues] = useState<Record<string, unknown>>({
    salesOrgId: "",
    salesOrgShortName: "",
    salesOrgName: "",
    parentSalesOrg: "",
    distributionChannel: "",
    division: "",
    normalPriceType: "",
    discountPriceType: "",
  });

  const [tableData, setTableData] = useState<SaleOrganizeData[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [deleteAnchorEl, setDeleteAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [orgToDelete, setOrgToDelete] = useState<SaleOrganizeData | null>(null);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<SaleOrganizeData | null>(null);
  const [originalEditData, setOriginalEditData] = useState<SaleOrganizeEditData | null>(null);

  // API calls
  const {
    data: editData,
    isLoading: isLoadingEdit,
    isError: isEditError,
    error: editError,
  } = useGetSaleOrganizeEditQuery();

  const {
    data: parentsData,
    isLoading: isLoadingParents,
    isError: isParentsError,
  } = useGetAllParentsSaleOrganizeQuery();

  const [editSubmit, { isLoading: isSubmitting }] = useEditSubmitMutation();
  
  // Populate form and table when editData arrives
  useEffect(() => {
    if (editData?.data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOriginalEditData(editData.data);
      const d = editData.data;
      setFormValues({
        salesOrgId: d.saleOrganizeId,
        salesOrgShortName: d.saleOrganizeShort,
        salesOrgName: d.saleOrganizeName,
        parentSalesOrg: d.parentSaleOrganizeId || "",
        distributionChannel: d.channel,
        division: d.groups,
        normalPriceType: d.priceStyle,
        discountPriceType: d.discountStyle,
      });

      const rows = d.factoryList.map((factory, idx) => ({
        id: `${factory.id}-${Date.now()}-${idx}`,
        no: idx + 1,
        factoryId: factory.id,
        factoryName: factory.name,
        salesOrgId: factory.saleOrganizeId,
        normalStockLocation: factory.repertorys?.join(", ") || "-",
        specialStockLocation: factory.specialStockLocation?.join(", ") || "-",
      }));
      setTableData(rows);
    }
  }, [editData]);

  // Build parent options for select
  const parentOptions = useMemo(() => {
    if (!parentsData?.data) return [];
    return parentsData.data.map((p) => p.saleOrganizeId);
  }, [parentsData]);

  // --- Handlers ---
  const handleFormChange = (name: string, value: unknown) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSubmit = () => {
    // The DynamicInputSection now validates required fields.
    setEditingRow(null); 
    setIsAddModalOpen(true);
  };

  const handleModalConfirm = (modalData: AddSaleOrgModalData) => {
    if (editingRow) {
      // 🟢 STAGE EDIT: Update existing row in the frontend table
      setTableData((prev) => prev.map((row) => 
        row.id === editingRow.id ? {
          ...row,
          factoryId: modalData.factoryId,
          factoryName: modalData.factoryName,
          normalStockLocation: modalData.normalStockLocations.join(", ") || "-",
          specialStockLocation: modalData.specialStockLocations.join(", ") || "-"
        } : row
      ));
    } else {
      // 🟢 STAGE ADD: Create new row in the frontend table
      const newEntry: SaleOrganizeData = {
        id: Date.now().toString(),
        no: tableData.length + 1,
        factoryId: modalData.factoryId,
        factoryName: modalData.factoryName,
        salesOrgId: (formValues.salesOrgId as string),
        normalStockLocation: modalData.normalStockLocations.join(", ") || "-",
        specialStockLocation: modalData.specialStockLocations.join(", ") || "-",
      };
      setTableData([newEntry, ...tableData]);
      
      // We don't clear the main form here anymore, because the user might want 
      // to map multiple factories to the same Sales Org before hitting Master Submit.
    }
    
    setIsAddModalOpen(false); 
    setEditingRow(null);
  };

  const handleOperationClick = (action: string, row: SaleOrganizeData, event?: React.MouseEvent<HTMLButtonElement>) => {
    if (action === "Edit") {
      setEditingRow(row);
      setIsAddModalOpen(true);
    } else if (action === "Delete" && event) {
      setDeleteAnchorEl(event.currentTarget); 
      setOrgToDelete(row);
    }
  };

  const handleConfirmDelete = () => {
    if (orgToDelete) {
      setTableData((prev) => prev.filter((row) => row.id !== orgToDelete.id));
    }
    setDeleteAnchorEl(null);
    setOrgToDelete(null);
    };
  const handleCancelDelete = () => {
    setDeleteAnchorEl(null);
    setOrgToDelete(null);
  };
    
  const handleMasterSubmit = async () => {
    if (!originalEditData) {
      notify.error("No data to submit.");
      return;
    }

    // Build factoryList from current table data
    const factoryList = tableData.map(row => ({
      saleOrganizeId: row.salesOrgId,
      id: row.factoryId,
      name: row.factoryName,
      repertorys: row.normalStockLocation === "-" ? [] : row.normalStockLocation.split(", "),
      specialStockLocation: row.specialStockLocation === "-" ? null : row.specialStockLocation.split(", "),
      parentSaleOrganizeId: null,
    }));

    const factoryJson = JSON.stringify({ factorys: factoryList });

    const payload = {
      ...originalEditData,
      saleOrganizeName: formValues.salesOrgName as string,
      parentSaleOrganizeId: (formValues.parentSalesOrg as string) || null,
      channel: formValues.distributionChannel as string,
      groups: formValues.division as string,
      priceStyle: formValues.normalPriceType as string,
      discountStyle: formValues.discountPriceType as string,
      factoryList,
      factory: factoryJson,
  };

    try {
      const result = await editSubmit(payload).unwrap();
      if (result.success) {
        notify.success("Sale organization updated successfully.");
        // Optionally refetch the edit data to reflect changes
        // refetch();
      } else {
        notify.error(result.message || "Failed to update.");
      }
    } catch (err: unknown) {
      console.error("Submit error:", err);
      let errorMsg = "An error occurred.";
      if (typeof err === 'object' && err !== null && 'data' in err && err.data && typeof err.data === 'object' && 'message' in err.data) {
        errorMsg = (err.data as { message: string }).message;
      } else if (err instanceof Error) {
        errorMsg = err.message;
      }
      notify.error(errorMsg);
    }
  };

  // Dynamically build input config
  const INPUT_CONFIG: InputFieldConfig[] = useMemo(() => {
    const baseFields: InputFieldConfig[] = [
      { name: "salesOrgId", label: "Sales Org ID", type: "text", required: true, disabled: true },
      { name: "salesOrgShortName", label: "Sales Org Short Name", type: "text", required: true, disabled: true },
      { name: "salesOrgName", label: "Sales Org Name", type: "text", required: true },
      {
        name: "parentSalesOrg",
        label: "Parents SalesOrganization",
        type: parentOptions.length ? "select" : "text",
        options: parentOptions,
        disabled: true,
      },
      { name: "distributionChannel", label: "Distribution Channel", type: "text", required: true },
      { name: "division", label: "Division", type: "text", required: true },
      { name: "normalPriceType", label: "Normal Price Type", type: "text", required: true },
    { name: "discountPriceType", label: "Discount Price Type", type: "text" },
  ];
    return baseFields;
  }, [parentOptions]);

  const tableRenderers = {
    operation: (row: SaleOrganizeData) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>
          Edit
        </OperationButton>
        <OperationButton onClick={(e) => handleOperationClick("Delete", row, e as React.MouseEvent<HTMLButtonElement>)}>
          Delete
        </OperationButton>
      </Box>
    )
  };

  const displayedData = tableData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const modalInitialData: AddSaleOrgModalData | null = editingRow ? {
    parentSalesOrg: "IN", 
    factoryId: editingRow.factoryId,
    factoryName: editingRow.factoryName,
    normalStockLocations: editingRow.normalStockLocation === "-" ? [] : editingRow.normalStockLocation.split(", ").filter(Boolean),
    specialStockLocations: editingRow.specialStockLocation === "-" ? [] : editingRow.specialStockLocation.split(", ").filter(Boolean),
  } : null;

  const isLoading = isLoadingEdit || isLoadingParents || isSubmitting;
  const isError = isEditError || isParentsError;

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={3}>
          {isLoading && (
            <Grid sx={{ textAlign: "center", p: 3 }}>
              <CircularProgress />
            </Grid>
          )}
          {isError && (
            <Typography color="error" sx={{ textAlign: "center", p: 3 }}>
              Failed to load data. {getErrorMessageFromFetch(editError)}
            </Typography>
          )}
          {!isLoading && !isError && (
            <>
          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <DynamicInputSection
              fields={INPUT_CONFIG}
              values={formValues}
              onChange={handleFormChange}
              onSubmit={handleAddSubmit}
              submitLabel="+ Add"
            />
          </Grid>

          <Grid sx={{ width: "100%", minWidth: 0 }}>
            <CustomTable<SaleOrganizeData>
              columns={TABLE_COLUMNS}
              data={displayedData}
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
              showPagination={false}
            />
          </Grid>

          <Grid sx={{ width: "100%", mt: 2 }}>
            <Divider sx={{ mb: 2, borderColor: "#E1E4E8" }} />
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button 
                variant="contained" 
                disableElevation 
                onClick={handleMasterSubmit}
                    disabled={isSubmitting}
                    sx={{ px: 5, py: 1, textTransform: "none" }}
              >
                    {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </Box>
          </Grid>
            </>
          )}
        </Grid>
      </Paper>

      <AddSaleOrgModal 
        open={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingRow(null); 
        }} 
        onConfirm={handleModalConfirm} 
        initialData={modalInitialData}
      />

      {/* Replace ConfirmationModal with this Popover */}
      <Popover
        open={Boolean(deleteAnchorEl)}
        anchorEl={deleteAnchorEl}
        onClose={handleCancelDelete}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slotProps={{ 
          paper: { 
            sx: { 
              mt: -2, 
              overflow: 'visible', 
              boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
              border: "1px solid #f0f0f0",
              // --- CSS Arrow ---
              '&::before': {
                content: '""',
                position: 'absolute',
                bottom: -5, // Shifts it halfway outside the bottom edge
                left: '50%',
                transform: 'translateX(-50%) rotate(45deg)', // Rotates a square into a diamond
                width: 10,
                height: 10,
                bgcolor: '#fff',
                borderRight: '1px solid #f0f0f0',
                borderBottom: '1px solid #f0f0f0',
              }
            } 
          } 
        }}
      >
        <Box sx={{ p: 2, pb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <WarningIcon sx={{ color: '#faad14', fontSize: '1.2rem' }} />
            <Typography variant="body2" sx={{ color: '#333', fontWeight: 500 }}>
              Are you sure you want to delete it?
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button 
              size="small" 
              variant="outlined" 
              onClick={handleCancelDelete} 
              sx={{ textTransform: 'none', px: 1.5, py: 0.2, borderColor: '#d9d9d9', color: '#333', '&:hover': { borderColor: '#1677ff', color: '#1677ff' } }}
            >
              Cancel
            </Button>
            <Button 
              size="small" 
              variant="contained" 
              onClick={handleConfirmDelete} 
              disableElevation 
              sx={{ textTransform: 'none', px: 1.5, py: 0.2, '&:hover': { bgcolor: '#4096ff' } }}
            >
              OK
            </Button>
          </Box>
        </Box>
      </Popover>
    </Box>
  );
}