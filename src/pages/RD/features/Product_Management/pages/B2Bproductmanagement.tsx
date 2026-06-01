// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useState, useRef, useEffect } from "react";
import { Box, Paper, Grid, Typography, Button } from "@mui/material";
import { Add, Download, InfoIcon } from "@/assets/assets"
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import SidebarSearchTree from "@/components/SideSearchtree";
import { type B2bProductManagaData, type ProductType, type TreeItems } from "@/types/types";
import { B2B_PRODUCT_MANAGE_TABLE_COLUMNS, Yes_No } from "@/utils/const";
import { useSendDataMutation } from "@/store/api/globalApi";
import B2BproductmanagementTable from "../components/B2BproductmanagementTable";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";




// ------------------------------------------ Main Component ------------------------------------------
export default function B2Bproductmanagement() {
  // State for Table Data
  const [loading, setLoading] = useState(false);
  const [recordsData, setRecordsData] = useState<B2bProductManagaData[]>([]);
  const [selectedTreeItem, setSelectedTreeItem] = useState<TreeItems | null>(null);
  const originalRecordsData = useRef(recordsData);

  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([]);
  const [treeItem, setTreeItem] = useState<TreeItems[]>([])
  const navigate = useNavigate()
  // State for Search Form (Using the strictly typed strings we fixed earlier!)
  const [form, setForm] = useState<Record<string, string>>({
    prmId: "", email: "", submitDate: "", country: "", status: "", source: "",
  });

  // State for Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [sendData] = useSendDataMutation();

  const displayedRows = recordsData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // --- Handlers ---
  const handleSearch = () => {
  };

  const handleReset = () => {
    setForm({ prmId: "", email: "", submitDate: "", country: "", status: "", source: "" });
    setRecordsData(originalRecordsData.current);
    setPage(0);
    setSelectedIds([]); // Clear selection on reset
  };


  // --- Configurations for Lego Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "Locked", label: "Locked", type: "select", options: Yes_No },
    { name: "SRD Locked", label: "SRD Locked", type: "select", options: Yes_No },
    { name: "B2B EOL", label: "B2B EOL", type: "select", options: Yes_No },
    { name: "Product Name", label: "Product Name", type: "text", },
    { name: "Goods Name", label: "Goods Name", type: "text", },
    { name: "Price Availability", label: "Price Availability", type: "select", options: Yes_No },
    { name: "Price Valid Between", label: "Price Valid Between", type: "dateRange" },
  ];


  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      disabled: false,
      startIcon: <Add />,
      onClick: () => handleAddProduct(selectedTreeItem)
    },
    {
      label: "Batch Delete",
      variant: "outlined",
      display: selectedIds.length > 0 ? 'inline-flex' : 'none',
      onClick: () => handleBatchDelete()
    },
    {
      label: "Batch Upload Products",
      variant: "outlined",
      disabled: false,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Batch Set Material Modify",
      variant: "outlined",
      disabled: false,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Batch Upload Images & Video",
      variant: "outlined",
      disabled: false,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Batch Upload Attachment",
      variant: "outlined",
      disabled: true,
      startIcon: <Download />,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Download Product List",
      variant: "outlined",
      disabled: false,
      startIcon: <Download />,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Product Upload Template",
      variant: "outlined",
      disabled: false,
      startIcon: <Download />,
      onClick: () => console.log("Reversed clicked")
    },
    {
      label: "Material Modify Template",
      variant: "outlined",
      disabled: false,
      startIcon: <Download />,
      onClick: () => console.log("Reversed clicked")
    },
  ];

  const handleBatchDelete = async () => {
    console.log('batch delete click with ids', selectedIds)

    const condition = {
      condition: {
        batchOptIdsDo: selectedIds.map((item) => ({
          productSapId: item,
        })),
      },
    };

    try {
      const res = await sendData({
        service: "b2b-product",
        url: `/productManage/batch/delete`,
        method: 'POST',
        body: condition
      }).unwrap();

      if (res.success) {
        toast.success(res.message);
        fetchTableData()
      } else {
        toast.error(res.failMsg);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  }

  const handleAddProduct = (item: TreeItems | null) => {
    console.log('item', item)
    if(item?.level === 3) {
      navigate("/product/productManageDetail", {
        state: {
          productTypeId: item?.productTypeId,
          goodsId: item?.goodsId,
        }
      });
    } else {
      toast.error('Please choose correct Merchandise!')
    }

  }


  function uniqueNumbers(values: Array<number | null | undefined>): number[] {
    return [...new Set(values.filter((v): v is number => typeof v === "number"))];
  }

  function getMappedGoodsId(item: ProductType): number | undefined {
    // if backend already gives goodsId, use it
    if (typeof item.goodsId === "number") {
      return item.goodsId;
    }

    // for level 3 node, productTypeId acts as goodsId
    if (item.level === 3 && typeof item.productTypeId === "number") {
      return item.productTypeId;
    }

    return undefined;
  }

  // helper function to extract data for sidebar 
  function buildTree(data: ProductType[]): TreeItems[] {
    return data.map((item) => {

      let supTypeId: number | string = "";
      // let goodsId: number | string = "";

      if (item.parentId === 0) {
        // For top-level nodes, peek into children to get their parentId
        if (item.subProductTypes && item.subProductTypes.length > 0) {
          supTypeId = item.subProductTypes[0].parentId;
          // goodsId = item.goodsId
        } else {
          supTypeId = ""; // fallback if no children
        }
      } else {
        // For level 2 and 3, just use immediate parentId
        supTypeId = item.parentId;
      }


      // build children first
      const children =
        item.subProductTypes && item.subProductTypes.length > 0
          ? buildTree(item.subProductTypes)
          : undefined;

      // own goodsId
      const selfGoodsId = getMappedGoodsId(item);

      // collect all goodsId from children
      const childGoodsIdList = uniqueNumbers(
        children?.flatMap((child) => child.goodsIdList) ?? []
      );

      // final goodsIdList for this node
      const goodsIdList = uniqueNumbers([selfGoodsId, ...childGoodsIdList]);


      const node: TreeItems = {
        // Use brandName for top-level or typeName for nested
        id: (item.productTypeId ?? item.brand ?? "unknown")?.toString(),
        label: item.typeName ?? item.brandName ?? "unknown",
        productSupTypeId: supTypeId,
        productTypeId: item.productTypeId,
        level: item.level,
        goodsId: selfGoodsId ?? goodsIdList[0],
        goodsIdList,
      };

      // if (item.subProductTypes && item.subProductTypes.length > 0) {
      //   node.children = buildTree(item.subProductTypes); // recursive
      // }

      if (children) {
        node.children = children;
      }

      return node;
    });
  }


  // helper function to extract initial data for table 
  function tableDataForamt(data: B2bProductManagaData[]) {
    return data.map((items) => {
      const node = {
        id: items.productSapId,
        Picture: items.brandImageUrl,
        ProductName: items.productName,
        MatDescription: items.productionPlace,
        GoodsName: items.goodsName,
        KeyMaterial: items.keyMaterial === '1' ? "yes" : "No",
        Category1: items.productSupTypeName,
        Category2: items.productTypeName,
        UnitPrice: items.productPrice,
        B2B_EOL: items.b2bEol,
        Locked: items.isBlock,
        OutOfStock: items.outOfStockFlag,
        PriceValidFrom: items.priceStartTime,
        PriceValidTo: items.priceEndTime,
        SRDLocked: items.srdLock,
        Stock: items.outOfStockFlag,
        Stock_7_14_28: " || ",
        Operation: 'Edit',
      }
      return node
    })
  }

  const fetchTreeData = async () => {

    try {
      setLoading(true);
      const response = await sendData({
        service: 'b2b-product',
        url: '/productTypeManage/listTree',
        method: "POST",
        body: {
          "needGoodsLevel": true
        },
        showToast: true,
      })

      const treeData: TreeItems[] = buildTree(response.data.data);

      setTreeItem(treeData)

    } catch (error) {
      console.log('failed to fetch data', error)
    } finally {
      setLoading(false);
    }

  }

  const fetchTableData = async () => {
    try {
      setLoading(true);
      const responseTable = await sendData({
        service: 'b2b-product',
        url: '/productManage/list',
        method: "POST",
        headers: {
          'x-session-saleOrganizeId': 8304,
          'Content-Type': 'application/json'
        },
        body: {
          "condition": {},
          "pagination": {
            "current": 1,
            "pageSize": 10
          }
        }
      })

      const tableRecordData = tableDataForamt(responseTable.data.data.list)

      setRecordsData(tableRecordData)
    } catch (error) {
      console.error("Error fetching table data:", error);
    } finally {
      setLoading(false);
    }

  }


  useEffect(() => {
    fetchTreeData()
    fetchTableData()
  }, [])



  const handleTreeSelect = async (item: TreeItems) => {

    let condition: any = {
      goodsIdList: []
    }

    if (item.level === 0) {
      condition.productSupTypeId = ""
      condition.productTypeId = ""
    } else if (item.level === 1) {
      condition.productSupTypeId = item.productSupTypeId ?? ""
      condition.productTypeId = ""
    } else if (item.level === 2) {
      condition.productSupTypeId = item.productSupTypeId ?? ""
      condition.productTypeId = item.productTypeId ?? ""
      // condition.goodsIdList = item.goodsIdList
    } else if (item.level === 3) {
      condition.productSupTypeId = item.productSupTypeId ?? ""
      condition.productTypeId = item.productTypeId ?? ""
      condition.goodsIdList = item.goodsIdList
    }

    const responseTable = await sendData({
      service: 'b2b-product',
      url: '/productManage/list',
      method: "POST",
      headers: {
        'x-session-saleOrganizeId': 8304,
        'Content-Type': 'application/json'
      },
      body: {
        condition,
        "pagination": {
          "current": 1,
          "pageSize": 10
        }
      }
    })

    const tableRecordData = tableDataForamt(responseTable.data.data.list)

    setRecordsData(tableRecordData)
    setSelectedTreeItem(item);
  }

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
            boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)"
          }}
        >
          {
            loading ? (
              <Loader />
            ) : (
              <SidebarSearchTree
                data={treeItem}
                isActiveSearch={true}
                onSelect={(e) => handleTreeSelect(e)}
                selectionMode="single"
              />
            )
          }

        </Paper>
      </Grid>


      {/* RIGHT MAIN CONTENT */}
      <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
        <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
          <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>

            <Grid container direction="column" spacing={2}>

              {/* Search Section */}
              <SearchSection
                primaryFields={PRIMARY_SEARCH_FIELDS}
                advancedFields={[]}
                hasFoldButton={false}
                values={form}
                onChange={(name, value) =>
                  setForm((prev) => ({ ...prev, [name]: value }))
                }
                defaultUnfold={true}
                onSearch={handleSearch}
                onReset={handleReset}
              />

              {/* CTA Buttons */}
              <CTASection buttons={CTA_BUTTONS} />

              {/* Info Banner */}
              <Grid sx={{ width: "100%", pt: "0 !important" }}>
                <Box
                  sx={{
                    bgcolor: "#e6f4ff",
                    border: "1px solid #91caff",
                    borderRadius: 1,
                    py: 1,
                    px: 2,
                    mb: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 1
                  }}
                >
                  <InfoIcon sx={{ color: "#1890ff", fontSize: 20 }} />

                  <Typography variant="body2" sx={{ color: "#333" }}>
                    Has chosen{" "}
                    <span
                      style={{
                        color: "#1890ff",
                        fontWeight: 600
                      }}
                    >
                      {selectedIds.length}
                    </span>{" "}
                    items
                  </Typography>

                  <Button
                    variant="text"
                    size="small"
                    onClick={() => setSelectedIds([])}
                    sx={{
                      textTransform: "none",
                      minWidth: "auto",
                      p: 0,
                      ml: 1,
                      color: "#1890ff",
                      fontWeight: 500
                    }}
                  >
                    Clear
                  </Button>
                </Box>
              </Grid>

              {/* Table */}
              <Grid sx={{ width: "100%", minWidth: 0 }}>
                {
                  loading ? (
                    <Loader />
                  ) : (
                    <B2BproductmanagementTable<B2bProductManagaData>
                      columns={B2B_PRODUCT_MANAGE_TABLE_COLUMNS}
                      data={displayedRows}
                      page={page}
                      rowsPerPage={rowsPerPage}
                      totalCount={recordsData.length}
                      onPageChange={(newPage) => setPage(newPage)}
                      onRowsPerPageChange={(e) => {
                        setRowsPerPage(Number(e.target.value));
                        setPage(0);
                      }}
                      getRowId={(row) => Number(row.id)}
                      expandable={false}
                      selectable
                      selected={selectedIds}
                      onSelectionChange={setSelectedIds}
                      freezeLast={5}
                      onToggleSuccess={fetchTableData}
                    />
                  )
                }
              </Grid>

            </Grid>

          </Paper>
        </Box>
      </Grid>

    </Grid>
  );
}