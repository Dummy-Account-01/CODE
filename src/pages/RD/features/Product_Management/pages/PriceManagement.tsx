// src/pages/RD/features/Product_Management/pages/PriceManagement.tsx

import { useState, useEffect } from "react";
import { Box, Paper, Grid, CircularProgress, Typography } from "@mui/material";
import { Download } from "@/assets/assets";
import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree";
import { type TableColumnConfig } from "@/types/types";

import { useSendDataMutation } from "@/store/api/globalApi";
import { formatTimestamp } from "@/utils/formatTimestamp";
import { notify } from "@/utils/notify";

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';


// ------------------------------------------ Types ------------------------------------------
interface PriceItem {
  userSaleGroup: string;
  sapPriceGroup: string | null;
  userSapId: string;
  userCountryCode: string;
  userName: string;
  productSapId: string;
  productName: string;
  purchasable: string; // "0" or "1"
  price: number;
  priceCurrencyCode: string;
  priceStartDate: number;
  priceEndDate: number;
  modificationTime: number;
}

interface PriceTableRow extends Record<string, unknown> {
  id: string;
  "User Group": string;
  "Price Group": string;
  "User ID": string;
  Country: string;
  "Product Group": string;
  "Customer Name": string;
  "Material Code": string;
  "Product Name": string;
  Purchasable: string;
  isInternation: string;
  "Unit price": number;
  Currency: string;
  "Start Date": string;
  "End Date": string;
  "Last Update Date": string;
}

interface ProductTypeNode {
  productTypeId: number;
  typeName: string;
  subProductTypes?: ProductTypeNode[] | null;
  // other fields not needed for tree
}

interface ListTreeResponseItem {
  brand: string;
  brandName: string;
  subProductTypes: ProductTypeNode[];
}

// ------------------------------------------ Constants ------------------------------------------
const Price_Management_COLUMNS: TableColumnConfig[] = [
  { id: "User Group", label: "User Group", minWidth: 120 },
  { id: "Price Group", label: "Price Group", minWidth: 120 },
  { id: "User ID", label: "User ID", minWidth: 120 },
  { id: "Country", label: "Country", minWidth: 120 },
  { id: "Product Group", label: "Product Group", minWidth: 150 },
  { id: "Customer Name", label: "Customer Name", minWidth: 250 },
  { id: "Material Code", label: "Material Code", minWidth: 150 },
  { id: "Product Name", label: "Product Name", minWidth: 170 },
  { id: "Purchasable", label: "Purchasable", minWidth: 150 },
  { id: "isInternation", label: "isInternation", minWidth: 150 },
  { id: "Unit price", label: "Unit price", minWidth: 150 },
  { id: "Currency", label: "Currency", minWidth: 150 },
  { id: "Start Date", label: "Start Date", minWidth: 150 },
  { id: "End Date", label: "End Date", minWidth: 150 },
  { id: "Last Update Date", label: "Last Update Date", minWidth: 200 },
];

const Usergrp = ["003", "004"];

// ------------------------------------------ Helpers ------------------------------------------
const transformProductTypes = (nodes: ProductTypeNode[] | null | undefined): TreeItem[] => {
  if (!nodes) return [];
  return nodes.map((node) => ({
    id: String(node.productTypeId),
    label: node.typeName,
    children: transformProductTypes(node.subProductTypes),
  }));
};

// Find a node by id and return its ancestors (excluding itself)
const findNodeAndAncestors = (
  nodes: TreeItem[],
  targetId: string,
  ancestors: TreeItem[] = []
): { node: TreeItem; ancestors: TreeItem[] } | null => {
  for (const node of nodes) {
    if (node.id === targetId) {
      return { node, ancestors };
    }
    if (node.children) {
      const found = findNodeAndAncestors(node.children, targetId, [...ancestors, node]);
      if (found) return found;
    }
  }
  return null;
};

const getErrorMessage = (error: FetchBaseQueryError | SerializedError | undefined): string => {
  if (!error) return "Unknown error";
  if ('data' in error && error.data && typeof error.data === 'object') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = error.data as any;
    if (data.message) return data.message;
  }
  if ('message' in error && error.message) {
    return error.message;
  }
  return "Failed to load price list.";
};

// ------------------------------------------ Main Component ------------------------------------------
export default function PriceManagement() {
  // State for Table Data
  const [priceList, setPriceList] = useState<PriceTableRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [fetchPriceList, { isLoading: priceLoading, isError: priceError, error: priceErrorObj }] =
    useSendDataMutation();

  // State for Search Form
  const [form, setForm] = useState<Record<string, string>>({
    "User Group": "003",
    "Price Group": "",
    "User ID": "",
    "Product Group": "",
    "Product Name": "",
    isInternation: "",
  });

  // Actual query parameters (only updated on Search/Reset)
  const [searchParams, setSearchParams] = useState<Record<string, string>>({
    "User Group": "003",
    "Price Group": "",
    "User ID": "",
    "Product Group": "",
    "Product Name": "",
    isInternation: "",
    productSupTypeId: "",
    productTypeId: "",
    goodsIdList: "",
  });

  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedProductTypeId, setSelectedProductTypeId] = useState<string | null>(null);

  const [treeData, setTreeData] = useState<TreeItem[]>([]);
  const [isTreeLoading, setIsTreeLoading] = useState(true);
  const [fetchTree] = useSendDataMutation();

  // Helper: transform API item to table row
  const transformPriceItem = (item: PriceItem, index: number) => ({
    id: `${item.productSapId}_${item.userSapId}_${index}`, // unique ID
    "User Group": item.userSaleGroup,
    "Price Group": item.sapPriceGroup || "",
    "User ID": item.userSapId,
    Country: item.userCountryCode,
    "Product Group": "",
    "Customer Name": item.userName,
    "Material Code": item.productSapId,
    "Product Name": item.productName,
    Purchasable: item.purchasable === "1" ? "Y" : "N",
    isInternation: "Yes",
    "Unit price": item.price,
    Currency: item.priceCurrencyCode,
    "Start Date": formatTimestamp(item.priceStartDate),
    "End Date": formatTimestamp(item.priceEndDate),
    "Last Update Date": formatTimestamp(item.modificationTime),
  });

  // Fetch price list when dependencies change
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const condition: any = {};
    if (searchParams["User Group"]) condition.userSaleGroup = searchParams["User Group"];
    if (searchParams["Price Group"]) condition.sapPriceGroup = searchParams["Price Group"];
    if (searchParams["User ID"]) condition.userSapId = searchParams["User ID"];
    if (searchParams["Product Group"]) condition.productGroup = searchParams["Product Group"];
    if (searchParams["Product Name"]) condition.productName = searchParams["Product Name"];
    if (searchParams.isInternation) condition.isInternation = searchParams.isInternation;
    if (searchParams.productSupTypeId) condition.productSupTypeId = parseInt(searchParams.productSupTypeId);
    if (searchParams.productTypeId) condition.productTypeId = parseInt(searchParams.productTypeId);
    if (searchParams.goodsIdList) condition.goodsIdList = searchParams.goodsIdList.split(",").map(Number);

    const payload = {
      service: "b2b-product",
      url: "/productManage/priceList",
      method: "POST",
      body: {
        condition,
        pagination: {
          current: page + 1,
          pageSize: rowsPerPage,
        },
      },
      showToast: false,
    };

    fetchPriceList(payload)
      .unwrap()
      .then((result) => {
        if (result.success || result.code === 200) {
          const list = result.data?.list || [];
          const transformed = list.map((item: PriceItem, idx: number) => transformPriceItem(item, idx));
          setPriceList(transformed);
          setTotalCount(result.data?.totalSize || 0);
        } else {
          notify.error(result.message || "Failed to load price list");
        }
      })
      .catch((err) => {
        console.error("Price list fetch error:", err);
        notify.error("An error occurred while loading price list");
      });
  }, [page, rowsPerPage, searchParams, fetchPriceList]);

  useEffect(() => {
    const loadTree = async () => {
      const payload = {
        service: "b2b-product",
        url: "/productTypeManage/listTree",
        method: "POST",
        body: { needGoodsLevel: true },
        showToast: false,
      };

      try {
        const result = await fetchTree(payload).unwrap();
        if (result.success || result.code === 200) {
          const apiData: ListTreeResponseItem[] = result.data || [];
          // Transform brands -> TreeItem[]
          const transformed = apiData.map((brand) => ({
            id: brand.brand,
            label: brand.brandName,
            children: transformProductTypes(brand.subProductTypes),
          }));
          setTreeData(transformed);
        } else {
          notify.error(result.message || "Failed to load product tree");
        }
      } catch (err) {
        console.error("Tree fetch error:", err);
        notify.error("An error occurred while loading product tree");
      } finally {
        setIsTreeLoading(false);
      }
    };

    loadTree();
  }, [fetchTree]);

  // Handlers
  const handleSearch = () => {
    setSearchParams({ ...form });
    setPage(0);
  };

  const handleReset = () => {
    const emptyState = {
      "User Group": "003",
      "Price Group": "",
      "User ID": "",
      "Product Group": "",
      "Product Name": "",
      isInternation: "",
      productSupTypeId: "",
      productTypeId: "",
      goodsIdList: "",
    };
    setForm(emptyState);
    setSearchParams(emptyState);
    setSelectedProductTypeId(null);
    setPage(0);
  };

  const handleTreeSelect = (item: TreeItem) => {
    setSelectedProductTypeId(item.id);
    const found = findNodeAndAncestors(treeData, item.id);
    if (!found) return;

    const { ancestors } = found;
    // The deepest node (selected) may be a goods node (has goodsLevel flag? We don't have it)
    // Instead, we use the tree structure: level 0 = brand, level 1 = productType, level 2 = subProductType, level 3 = goods
    // We can determine by ancestors length: brand is root (no ancestors), productType has 1 ancestor, etc.
    const level = ancestors.length;
    // The API expects:
    // - productSupTypeId: the node at level 1 (productTypeId of the top-most product type)
    // - productTypeId: the node at level 2 (if exists), else level 1
    // - goodsIdList: array with the selected node's id if it's a goods node (level 3)

    let productSupTypeId: number | undefined;
    let productTypeId: number | undefined;
    let goodsIdList: number[] | undefined;

    if (level === 1) {
      // Selected a level 1 node (product type)
      productSupTypeId = parseInt(item.id);
    } else if (level === 2) {
      // Selected a level 2 node (sub-product type)
      productSupTypeId = parseInt(ancestors[0].id); // level 1 ancestor
      productTypeId = parseInt(item.id);
    } else if (level === 3) {
      // Selected a level 3 node (goods)
      productSupTypeId = parseInt(ancestors[0].id); // level 1
      productTypeId = parseInt(ancestors[1].id);   // level 2
      goodsIdList = [parseInt(item.id)];
    } else {
      // Brand or unknown – ignore
      productSupTypeId = undefined;
      productTypeId = undefined;
      goodsIdList = undefined;
    }


    // Update searchParams to include the new category fields
    setSearchParams((prev) => ({
      ...prev,
      productSupTypeId: productSupTypeId?.toString() || "",
      productTypeId: productTypeId?.toString() || "",
      goodsIdList: goodsIdList ? goodsIdList.join(",") : "",
    }));
    setPage(0);
  };

  // Search fields configuration
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "User Group", label: "User Group", type: "select", options: Usergrp },
    { name: "Price Group", label: "Price Group", type: "text" },
    { name: "User ID", label: "User ID", type: "text" },
    { name: "Product Group", label: "Product Group", type: "text" },
    { name: "Product Name", label: "Product Name", type: "text" },
    { name: "isInternation", label: "isInternation", type: "select", options: ["Y", "N"] },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: "Download", 
      variant: "contained", 
      disabled: false, 
      startIcon: <Download />,
      onClick: () => console.log("Download clicked"),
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
          {isTreeLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress size={24} />
            </Box>
          ) : (
            <SidebarSearchTree
              data={treeData}
              isActiveSearch={true}
              selectionMode="single"
              selectedId={selectedProductTypeId}
              onSelect={handleTreeSelect}
            />
          )}
      </Paper>
    </Grid>

    {/* RIGHT MAIN CONTENT */}
    <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
      <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
        <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
          <Grid container direction="column" spacing={2}>
            <SearchSection
              primaryFields={PRIMARY_SEARCH_FIELDS}
              advancedFields={[]}
              hasFoldButton={false}
              values={form}
                onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
              defaultUnfold={true}
              onSearch={handleSearch}
              onReset={handleReset}
            />

            <CTASection buttons={CTA_BUTTONS} />

            <Grid sx={{ width: "100%", minWidth: 0 }}>
                {priceLoading && (
                  <Box sx={{ textAlign: "center", p: 3 }}>
                    <CircularProgress />
                  </Box>
                )}
                {priceError && (
                  <Typography color="error" sx={{ textAlign: "center", p: 3 }}>
                    {getErrorMessage(priceErrorObj)}
                  </Typography>
                )}
                {!priceLoading && !priceError && (
                  <CustomTable<PriceTableRow>
                columns={Price_Management_COLUMNS}
                    data={priceList}
                page={page}
                rowsPerPage={rowsPerPage}
                    totalCount={totalCount}
                onPageChange={(newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                    getRowId={(row) => row.id as string} 
              />
                )}
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Grid>
  </Grid>
);
}