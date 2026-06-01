// src/pages/RD/features/Product_Management/pages/ProductTags.tsx

import { useState, useEffect, useCallback } from "react";
import { Box, Paper, Grid } from "@mui/material"; 
import Add from "@mui/icons-material/Add";
import { useSendDataMutation, useLazyGetDataQuery } from "@/store/api/globalApi"; 

import { notify } from "@/utils/notify";

// --- Global Components ---
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable, { type TableColumnConfig } from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import YesNoSwitch from "@/components/YesNoSwitch"; 
import ConfirmationModal from "@/components/ConfirmationModal"; 

import AddProductTagModal from "../components/AddProductTagModal";
import ProductsListModal from "../components/ProductsListModal";

// --- Table Columns ---
const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "tags", label: "Tags", minWidth: 120 },
  { id: "createTime", label: "Create Time", minWidth: 150 },
  { id: "startFrom", label: "Start From", minWidth: 130 },
  { id: "displayOrderValue", label: "Display Order Value", minWidth: 120, align: "center" },
  { id: "endAt", label: "End At", minWidth: 130 },
  { id: "status", label: "Status", minWidth: 100 },
  { id: "products", label: "Products", minWidth: 200 },
  { id: "homepageDisplay", label: "Homepage Display", minWidth: 160, align: "center" },
  { id: "operation", label: "Operation", minWidth: 380, align: "center" },
];

// --- Helper: Get Current Month Range ---
const getCurrentMonthRange = () => {
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  
  const formatDate = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };
  
  return `${formatDate(firstDay)} ~ ${formatDate(lastDay)}`;
};

export default function ProductTags() {
  // --- RTK Query API Hooks ---
  const [sendData] = useSendDataMutation();
  const [getDetail] = useLazyGetDataQuery(); // <-- Hook to fetch edit details

  // --- API State ---
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  // Map to translate human-readable string back to "optCode" for the payload
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});

  // --- Search State ---
  const [form, setForm] = useState<Record<string, unknown>>({
    product: "",
    activatePeriod: getCurrentMonthRange(),
    tag: "",
    status: "",
  });

  const [searchParams, setSearchParams] = useState<Record<string, unknown>>(form);

  // --- Modal States ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isProductsModalOpen, setIsProductsModalOpen] = useState(false);
  const [currentTagId, setCurrentTagId] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<{ id: string; name: string } | null>(null);
  const [tagModalMode, setTagModalMode] = useState<"add" | "edit">("add");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [tagToEdit, setTagToEdit] = useState<any>(null);

  // --- Table State ---
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [tableData, setTableData] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  // ==========================================
  // API INTEGRATION: Fetch Status Dropdown Options
  // ==========================================
  const fetchStatusList = useCallback(async () => {
    try {
      const res = await sendData({
        service: "b2b-product",
        url: "/productTagManage/getTagStatusList",
        method: "POST",
        body: {}
      }).unwrap();
      
      if (res.code === 200 && res.data) {
        const options: string[] = [];
        const mapping: Record<string, string> = {};
        
        res.data.forEach((item: { optCode: string; optName: string }) => {
          options.push(item.optName);
          mapping[item.optName] = item.optCode;
        });

        setStatusOptions(options);
        setStatusMap(mapping);
      }
    } catch (error) {
      console.error("Failed to fetch status list:", error);
      notify.error("Failed to load status options"); 
    }
  }, [sendData]);

  // ==========================================
  // API INTEGRATION: Fetch Table Data
  // ==========================================
  const fetchTableData = useCallback(async () => {
    try {
      const activatePeriod = searchParams.activatePeriod as string || "";
      const [startTimeYmd, endTimeYmd] = activatePeriod.includes(" ~ ") 
        ? activatePeriod.split(" ~ ") 
        : [null, null];

      const selectedStatusCode = (searchParams.status && statusMap[searchParams.status as string]) 
        ? statusMap[searchParams.status as string] 
        : "99";

      const payload = {
        pagination: { current: page + 1, pageSize: rowsPerPage },
        condition: {
          product: searchParams.product || null,
          tag: searchParams.tag || null,
          startTimeYmd: startTimeYmd,
          endTimeYmd: endTimeYmd,
          status: selectedStatusCode
        }
      };

      const res = await sendData({
        service: "b2b-product",
        url: "/productTagManage/getGoodsTags",
        method: "POST",
        body: payload
      }).unwrap();

      if (res.code === 200 && res.data) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedData = res.data.list.map((item: any) => ({
          id: item.productTagId,
          tags: item.tagName,
          createTime: item.createdAt || new Date(item.creationTime).toLocaleString(),
          startFrom: item.startTimeYmd,
          displayOrderValue: item.sort,
          endAt: item.endTimeYmd,
          status: item.status,
          products: item.materialCodes,
          homepageDisplay: item.homepageDisplayStatus === "1",
          raw: item 
        }));

        setTableData(mappedData);
        setTotalCount(res.data.pagination.total || res.data.totalSize);
      }
    } catch (error) {
      console.error("Failed to fetch table data:", error);
      notify.error("Failed to fetch table data"); 
    }
  }, [searchParams, page, rowsPerPage, statusMap, sendData]);

  // --- Initial Load Hooks ---
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStatusList();
  }, [fetchStatusList]);

  useEffect(() => {
    // We wait to fetch table data until the status map is loaded 
    // to ensure the default status code translates correctly
    if (Object.keys(statusMap).length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchTableData();
    }
  }, [fetchTableData, statusMap]);

  // --- Handlers ---
  const handleSearch = () => {
    setSearchParams(form); // Push current form data to the API state
    setPage(0); 
  };

  const handleReset = () => {
    const defaultValues = {
      product: "",
      activatePeriod: getCurrentMonthRange(),
      tag: "",
      status: "",
    };
    
    setForm(defaultValues); // Clear the UI form
    setSearchParams(defaultValues); // Clear the API state
    setPage(0);
  };

  const handleOpenDeleteModal = (id: string, name: string) => {
    setTagToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (tagToDelete) {
      try {
        const res = await sendData({
          service: "b2b-product", 
          url: `/productTagManage/deleteProductTag?productTagId=${tagToDelete.id}`,
          method: "POST",
          body: {} // Included just in case the backend requires an empty payload body for POST requests
        }).unwrap();

        if (res.code === 200) {
          notify.success("The item has been deleted successfully"); 
          // Fetch fresh data from the server
          fetchTableData();
        } else {
          notify.error(res.message || "Something went wrong while deleting");
        }
      } catch (error) {
        console.error("Failed to delete product tag:", error);
        notify.error("Failed to delete product tag");
      }
    }
    
    // Close the modal and reset state regardless of success/failure
    setIsDeleteModalOpen(false);
    setTagToDelete(null);
  };

  const handleOpenProductsModal = (rowId: string) => {
    setCurrentTagId(rowId);
    setIsProductsModalOpen(true);
  };

  const handleSwitchChange = async (rowId: string, newValue: boolean) => {
    // The backend expects "1" for true/yes, and "0" for false/no
    const statusValue = newValue ? "1" : "0";
    try {
      const res = await sendData({
        service: "b2b-product", 
        url: `/productTagManage/updateHomepageDisplayStatus?productTagId=${rowId}&homepageDisplayStatus=${statusValue}`,
        method: "POST",
        // We will also pass it in the body to ensure compatibility
        body: {
          productTagId: rowId,
          homepageDisplayStatus: statusValue
        }
      }).unwrap();

      if (res.code === 200) {
        notify.success("The item has been updated successfully"); 
        fetchTableData();
      }
    } catch (error) {
      console.error("Failed to update Homepage Display status:", error);
      notify.error("Failed to update Homepage Display status"); 
    }
  };

  // --- Layout Configurations ---
  const SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "product", label: "Product", type: "text" },
    { name: "activatePeriod", label: "Activate Period", type: "dateRange" },
    { name: "tag", label: "Tag", type: "text" },
    { name: "status", label: "Status", type: "select", options: statusOptions },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Add", 
      startIcon: <Add/>,
      variant: "contained", 
      onClick: () => {
        setTagModalMode("add");
        setTagToEdit(null); 
        setIsAddModalOpen(true);
      }
    },
    { 
      label: "Download Template", 
      variant: "text", 
      onClick: () => console.log("Download Template clicked") 
    },
  ];

  // --- Custom Renderers ---
  const customRenderers = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    homepageDisplay: (row: any) => (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <YesNoSwitch 
          checked={row.homepageDisplay} 
          onChange={(_, checked: boolean) => handleSwitchChange(row.id, checked)} 
        />
      </Box>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    operation: (row: any) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center", flexWrap: "wrap" }}>
        
        <OperationButton 
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.onchange = (e) => {
              const target = e.target as HTMLInputElement;
              if (target.files && target.files.length > 0) {
                console.log(`Batch Import file selected for row ${row.id}:`, target.files[0].name);
                // API UPLOAD LOGIC HERE
              }
            };
            input.click(); 
          }}
        >
          Batch Import
        </OperationButton>

        <OperationButton onClick={() => handleOpenProductsModal(row.id)}>
          Products
        </OperationButton>
        
        {/* --- Edit Button API Integration --- */}
        <OperationButton onClick={async () => {
          try {
            // Fetch detailed tag info before opening the modal
            const res = await getDetail({
              service: "b2b-product",
              url: `/productTagManage/productTagDetail?productTagId=${row.id}`
            }).unwrap();

            if (res.code === 200 && res.data) {
              setTagModalMode("edit");
              setTagToEdit(res.data); // Prefill modal with detailed API data
              setIsAddModalOpen(true);
            } else {
              notify.error("Failed to load tag details"); 
            }
          } catch (error) {
            console.error("Failed to fetch product tag detail:", error);
            notify.error("Failed to load tag details"); 
          }
        }}>
          Edit
        </OperationButton>

        <OperationButton onClick={() => handleOpenDeleteModal(row.id, row.tags)}>
          Delete
        </OperationButton>
      </Box>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    status: (row: any) => (
      <Box sx={{ color: row.status === "Ongoing" ? "#138a11" : row.status === "Finished" ? "#d17e20" : "inherit" }}>
        {row.status}
      </Box>
    ),
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          
          <SearchSection
            primaryFields={SEARCH_FIELDS}
            advancedFields={[]}
            hasFoldButton={false}
            defaultUnfold={true}
            values={form}
            onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: "100%", minWidth: 0, mt: 1 }}>
            <CustomTable
              columns={TABLE_COLUMNS}
              data={tableData} // Uses dynamically fetched data
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={totalCount} // Uses dynamically fetched total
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
      </Paper>

      {/* --- Add / Edit Tag Modal --- */}
      <AddProductTagModal 
        open={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          fetchTableData(); // Refresh table when modal closes
        }} 
        mode={tagModalMode} 
        initialData={tagToEdit} 
      />

      {/* --- Products List Modal --- */}
      <ProductsListModal
        open={isProductsModalOpen}
        onClose={() => setIsProductsModalOpen(false)}
        tagId={currentTagId}
      />

      {/* --- Delete Confirmation Modal --- */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        message={`Are you sure to delete the tag ${tagToDelete?.name}?`}
        confirmText="Yes"
        cancelText="No"
      />

    </Box>
  );
}