// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Grid,
  MenuItem,
  FormControl,
  Select,
  Button,
} from "@mui/material";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { Add, Delete, Edit } from "@mui/icons-material";
import SidebarSearchTree from "@/components/SideSearchtree";
import type {
  DeleteAccountData,
  ProductType,
  TableColumnConfig,
  TreeItems,
} from "@/types/types";
import {
  useLazyGetDataQuery,
  useSendDataMutation,
} from "@/store/api/globalApi";
import CategorySettingsModal from "../components/CategorySettingsModal";
import toast from "react-hot-toast";
import ConfirmationModal from "@/components/ConfirmationModal";
// ------------------------------------------ Mock Data & Constants ------------------------------------------
const DELETE_ACCOUNT_COLUMNS: TableColumnConfig[] = [
  { id: "brandName", label: "Brand", minWidth: 200 },
  { id: "parentTypeName", label: "Level1 Catergory", minWidth: 100 },
  { id: "typeName", label: "Level2 Category", minWidth: 200 },
  {
    id: "resourceGroup",
    label: "Display User Group",
    minWidth: 200,
    type: "select",
  },
  { id: "attribute", label: "Attribute", minWidth: 200, type: "select" },
  { id: "productLineName", label: "Product Line", minWidth: 200 },
];

// ------------------------------------------ Main Component ------------------------------------------
export default function ProductCategory() {
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [flagEdit, setFlagEdit] = useState(false);
  const [editflag, setEditFlag] = useState(false);
  const [addflag, setAddFlag] = useState(false);
  const [tableData, settableData] = useState<DeleteAccountData[]>([]);
  const [brand, setBrand] = useState<string[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [category, setCategry] = useState<TreeItems[]>([]);
  const [modalData, setModalData] = useState<DeleteAccountData[]>([]);
  const [selectedProductTypeId, setSelectedProductTypeId] = useState<string | null>(null);
  const [selectedRowData, setSelectedRowData] = useState<CategoryFormData | null>(null);
  const [rowToDelete, setRowToDelete] = useState(null);
  const [isOpen, setisOpen] = useState(false);
  const [sendData] = useSendDataMutation();
  const [fetchData] = useLazyGetDataQuery();
  const [treeItem, setTreeItem] = useState<TreeItems[]>([]);
  const [resourceGroups, setResourceGroups] = useState<
    { label: string; value: string }[]
  >([]);
  const [attributeData, setattributeData] = useState<
    { label: string; value: string }[]
  >([]);

  const displayedRows = tableData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  type Item = {
    optName: string;
    optCode: string;
  };

  type TreeItems = {
    id: string;
    label: string;
    indexShowStatus:string;
    children?: TreeItems[];
  };

  function buildTree(data: ProductType[]): TreeItems[] {
    return data.map((item) => {
      const node: TreeItems = {
        // Use brandName for top-level or typeName for nested
        id: (item.productTypeId ?? item.brand ?? "unknown")?.toString(),
        label: item.typeName ?? item.brandName ?? "unknown",
        indexShowStatus:item.indexShowStatus,
      };

      if (item.subProductTypes && item.subProductTypes.length > 0) {
        node.children = buildTree(item.subProductTypes); // recursive
      }

      return node;
    });
  }

    const handleConfirmDelete = async() => {
    // if (rowToDelete) {
    //   settableData((prev) => prev.filter((item) => item.id !== rowToDelete.id));
    // }
     const response = await sendData({
        service: "b2b-product",
        // url: "/productTypeManage/listTree",
        url: "/productTypeManage/deleteProductType",
        method: "POST",
        body: {productTypeId:selectedProductTypeId },
        showToast: true,
      });
      console.log('response',response )
    setIsDeleteModalOpen(false);
    handleListtree();
    setRowToDelete(null);
  };

  const handleListtree = async() =>{
      const response = await sendData({
        service: "b2b-product",
        url: "/productTypeManage/listTree",
        method: "POST",
        body: { needGoodsLevel: true },
        showToast: true,
      });

      const treeData: TreeItems[] = buildTree(response.data.data);
      setTreeItem(treeData);
      
  }

  const getProductTypeLevel2 = async () => {
    // const token = localStorage.getItem("accessToken");
    const url = "/productTypeManage/getProductTypeLevel2";
    try {
      const res = await fetchData({
        service: "b2b-product",
        url: url,
        params: {},
        showToast: false,
      }).unwrap();

      console.log("res getProductTypeLevel2", res);
      const initializedData = res.data.map(
        (row: DeleteAccountData, index: number) => ({
          ...row,
          id: row.id ?? index, // unique id per row
          resourceGroup: row.resourceGroup ?? "",
          attribute: row.attribute ?? "",
        }),
      );
      settableData(initializedData);

    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  const fetchResourceGroups = async () => {
    try {
      const res = await fetchData({
        service: "b2b-user",
        url: `/listResourceGroup`, // example endpoint
        params: {},
        showToast: false,
      }).unwrap();

      console.log("res list", res);

      // Map API data to {label, value} format
      const options = res.data.map((item: Item) => ({
        label: item.optName,
        value: item.optCode,
      }));
      console.log("options", options);

      setResourceGroups(options);
    } catch (err) {
      console.error("Failed to fetch resource groups:", err);
    }
  };
  const fetchattributeData = async () => {
    //! Not Required for now
    // try {
    //   const res = await fetchData({
    //     service: "portal-user",
    //     url: `/getResourceAttributeTree`, // example endpoint
    //     params: {},
    //     showToast: false,
    //   }).unwrap();
    //   console.log("res list", res);
    //   // Map API data to {label, value} format
    //   const options = res.data.map((item: Item) => ({
    //     label: item.optName,
    //     value: item.optCode,
    //   }));
    //   console.log("options", options);
    //   setattributeData(options);
    // } catch (err) {
    //   console.error("Failed to fetch resource groups:", err);
    // }
  };

  const fetchBrand = (treeItems: TreeItems[]) => {
    const brands: string[] = treeItems.map((item) => item.label);
    setBrand(brands);
  };
  const fetchCategory = (treeItems: TreeItems[]) => {
    const category: TreeItems[] = treeItems.map((item) => {
      console.log("item", item);
      return item;
    });
    console.log("category", category);
    setCategry(category);
  };
  useEffect(() => {
    const fetchAllData = async () => {
      await fetchResourceGroups();
      await fetchattributeData();
      await getProductTypeLevel2();

      const response = await sendData({
        service: "b2b-product",
        url: "/productTypeManage/listTree",
        method: "POST",
        body: { needGoodsLevel: true },
        showToast: true,
      });

      const treeData: TreeItems[] = buildTree(response.data.data);
      setTreeItem(treeData);
      fetchBrand(treeData);
      fetchCategory(treeData);
    };

    fetchAllData();
  }, []);

  useEffect(() => {
  handleListtree();
}, [modalData, page]);

  // const setSelectedVal = (
  //   rowId: string | number,,
  //   field: keyof DeleteAccountData,
  //   value: string
  // ) => {
  //   settableData((prev) =>
  //     prev.map((row) =>
  //       row.id === rowId
  //         ? { ...row, [field]: value }
  //         : row
  //     )
  //   );
  // };

  const handleSelectChange = (
    rowId: string | number,
    field: keyof DeleteAccountData,
    value: string,
  ) => {
    settableData((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [field]: value } : row)),
    );
  };


  const handleEdit = () => {
   const editFlagt = true;
    if(!flagEdit){
      toast.error("Please Select Category");
      return
    }
    setEditFlag(true);
    setisOpen(true);
    if(editFlagt){
      setModalData(selectedRowData);
    }
    
  };

const handleTreeSelect = async (selectedNode: TreeItems) => {
  try {
    console.log("Tree Node:", selectedNode);
    if(selectedNode){
      setFlagEdit(true);
    }
    setRowToDelete(selectedNode);
    setSelectedProductTypeId(selectedNode.id)
    const res = await fetchData({
      service: "b2b-product",
      url: "/productTypeManage/detail",
      params: {
        productTypeId: selectedNode.id,
      },
      showToast: false,
    }).unwrap();

    console.log("API Response:", res);
    const items = Array.isArray(res.data) ? res : [res.data];
    const rows: DeleteAccountData[] = (items).map(
      (row: DeleteAccountData, index: number) => ({
        ...row,
        id: row.id ?? index + 1,
        resourceGroup: row.resourceGroup ?? "",
        attribute: row.attribute ?? "",
      }),
    );

        if (rows.length > 0) {

      setSelectedRowData({
        brand: res.data.brandName || "",
        parentCategory: res.data.parentTypeName || "",
        categoryName: res.data.typeName || "",
        categorySort: res.data.sort,
        displayUserGroup: res.data.displayUserGroup || "",
        attribute: res.data.attribute || "",
        productLine: res.data.productLine || "",
        showInHome: res.data.indexShowStatus,
        editFlag:true
      });
    }

    console.log('rows', rows)
    settableData(rows);
    setModalData(rows);
    setPage(0);
  } catch (error) {
    console.error(error);
    settableData([]);
  }
};

  const handleCategorymod = () => {
    setisOpen(true);
    setAddFlag(true);
     setPage(0);
    setModalData([])
    // handleListtree();
  };
  const handleCategorymodClose = () => {
    setisOpen(false);
    setEditFlag(false);
  };

  const handleDelete = async () =>{
     if(!flagEdit){
      toast.error("Please Select Category");
      return
    }
    setIsDeleteModalOpen(true);
  }

  const handleInputChange = (
    name: keyof DeleteAccountData,
    value: string | string[],
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // --------------------------- Optimized Column Renderers ---------------------------
  const mainTableRenderers = {
    resourceGroup: (row: DeleteAccountData) => (
      <FormControl fullWidth size="small">
        <Select
          value={row.resourceGroup}
          onChange={(e) =>
            handleSelectChange(row.id, "resourceGroup", e.target.value)
          }
          displayEmpty
        >
          {resourceGroups.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    ),

    attribute: (row: DeleteAccountData) => (
      <FormControl fullWidth size="small">
        <Select
          value={row.attribute}
          onChange={(e) =>
            handleSelectChange(row.id, "attribute", e.target.value)
          }
          displayEmpty
        >
          {attributeData.length > 0
            ? attributeData.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))
            : [
                <MenuItem key="Prama" value="Prama">
                  Prama
                </MenuItem>,
              ]}
        </Select>
      </FormControl>
    ),
  };

  const CTA_searchtree: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      disabled: false,
      startIcon: <Add />,
      onClick: () => handleCategorymod(),
    },
  ];

  return (
    <Grid container spacing={2}>
      {/* LEFT SIDEBAR */}
      <Grid size={{ xs: 12, md: 3, lg: 2.5 }}>
        <Paper
          elevation={0}
          sx={{
            height: "100%",
            p: 2,
            borderRadius: 1,
            background: "#fff",
            boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              // gap: 0,
            }}
          >
            <CTASection buttons={CTA_searchtree} />
            <Button onClick={() => handleEdit()}>
              <Edit style={{ cursor: "pointer" }} />
            </Button>
            <Button onClick={() => handleDelete()}>
              <Delete style={{ cursor: "pointer" }} />
            </Button>
          </Box>
          <SidebarSearchTree
            onSelect={(e) => handleTreeSelect(e)}
            data={treeItem}
            selectionMode="single"
            selectedId={selectedProductTypeId}
            isActiveSearch={true}
          />
        </Paper>
      </Grid>

      {/* RIGHT MAIN CONTENT */}
      <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
        <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
          <Paper
            elevation={0}
            sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}
          >
            <Grid container direction="column" spacing={2}>
              {/* Table */}
              <Grid sx={{ width: "100%", minWidth: 0 }}>
                <CustomTable<DeleteAccountData>
                  columns={DELETE_ACCOUNT_COLUMNS}
                  data={displayedRows}
                  page={page}
                  rowsPerPage={rowsPerPage}
                  totalCount={tableData.length}
                  onPageChange={(newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(0);
                  }}
                  getRowId={(row) => row.id}
                  expandable={false}
                  selectable={false}
                  selected={selectedIds}
                  customRenderers={mainTableRenderers}
                  onSelectionChange={setSelectedIds}
                />
              </Grid>
              <CategorySettingsModal
                open={isOpen}
                onClose={handleCategorymodClose}
                onConfirm={handleCategorymod}
                brandOptions={brand}
                parentCategoryOptions={category}
                initialData={modalData}
              />

              <ConfirmationModal
                open={isDeleteModalOpen}
                onClose={() => {
                  setIsDeleteModalOpen(false);
                  setRowToDelete(null);
                }}
                onConfirm={handleConfirmDelete}
                message="Are you sure you want to delete it?"
              />
            </Grid>
          </Paper>
        </Box>
      </Grid>
    </Grid>
  );
}
