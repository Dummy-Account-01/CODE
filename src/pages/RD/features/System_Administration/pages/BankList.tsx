// src/pages/RD/features/System_Administration/pages/BankList.tsx
import { useState, useEffect, useMemo } from "react";
import { Box, Paper, Grid, CircularProgress, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";

import BankListModal, { type BankListForm } from "../components/BankListModal";
import { useSendDataMutation, useLazyGetDataQuery } from "@/store/api/globalApi";

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { notify } from "@/utils/notify";
import type { BankData, CityData, ProvinceData, TableColumnConfig, TreeNode } from "@/types/types";


const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: "bankName", label: "Bank Name", minWidth: 150 },
  { id: "branchBankName", label: "Branch Bank Name", minWidth: 150 },
  { id: "country", label: "Country", minWidth: 150 },
  { id: "ifscCode", label: "IFSC Code", minWidth: 200 },
  { id: "province", label: "Branch Bank State", minWidth: 150 },
  { id: "city", label: "Branch Bank City", minWidth: 120 },
  { id: "branchBankAddress", label: "Branch Bank Address", minWidth: 180 },
  { id: "operation", label: "Operation", minWidth: 180 },
];

export default function BankList() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<BankListForm | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
 
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rawEditingBank, setRawEditingBank] = useState<any>(null);   // Store the raw API data to preserve fields like BankId and creationTime for the PUT request

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [bankToDelete, setBankToDelete] = useState<string | number | null>(null);

  // Search form stores province and city names separately
  const [searchForm, setSearchForm] = useState({
    bankName: "",
    branchBankName: "",
    province: "",        // province name
    city: "",            // city name
    ifscCode: "",
  });

  const [selectedCityId, setSelectedCityId] = useState("");

  // Query params now hold branchBankState as an array
  const [queryParams, setQueryParams] = useState({
    bankName: "",
    branchBankName: "",
    branchBankState: [] as string[], // [province, city]
    ifscCode: "",
  });

  const [cityTree, setCityTree] = useState<TreeNode[]>([]);
  const [cityIdToNames, setCityIdToNames] = useState<Map<string, { province: string; city: string }>>(new Map());

  const [sendBankRequest, { data: bankData, isLoading: bankLoading, isError: bankError, error: bankErrorObj }] = useSendDataMutation();
  const [sendProvinceRequest, { isLoading: provinceLoading }] = useSendDataMutation();
  const [addBankRequest, { isLoading: addBankLoading }] = useSendDataMutation();
  const [fetchBankDetails] = useLazyGetDataQuery();
  const [deleteBankRequest] = useSendDataMutation();


  // Fetch bank list
  useEffect(() => {
    const buildCondition = () => {
      const cond: Record<string, string | string[]> = {};
      if (queryParams.bankName) cond.bankName = queryParams.bankName;
      if (queryParams.branchBankName) cond.branchBankName = queryParams.branchBankName;
      if (queryParams.branchBankState.length === 2) {
        cond.branchBankState = queryParams.branchBankState;
        cond.province = queryParams.branchBankState[0];
        cond.city = queryParams.branchBankState[1];
      }
      if (queryParams.ifscCode) cond.ifscCode = queryParams.ifscCode;
      return cond;
    };

    const payload = {
      service: "portal-base",
      url: "/bank/getListByPage",
      method: "POST",
      body: {
        pageNum: page + 1,
        pageSize: rowsPerPage,
        ...buildCondition(),
      },
      showToast: false,
    };
    sendBankRequest(payload);
  }, [page, rowsPerPage, queryParams, sendBankRequest, refreshKey]);

  // Fetch province/city list and build tree + mapping
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const payload = {
          service: "portal-base",
          url: "/getRdProvinceCityListByCountryCode",
          method: "POST",
          body: { countryCode: "IN" },
          showToast: false,
        };
        const result = await sendProvinceRequest(payload).unwrap();
        const provinces = result?.data || [];
        const tree: TreeNode[] = [];
        const mapping = new Map<string, { province: string; city: string }>();

        provinces.forEach((province: ProvinceData) => {
          const provinceNode: TreeNode = {
            id: `province_${province.provinceId}`,
            label: province.provinceName,
            children: [],
          };
          (province.cityList || []).forEach((city: CityData) => {
            const cityId = `city_${city.cityId}`;
            const cityNode = {
              id: cityId,
              label: city.cityName,
            };
            provinceNode.children!.push(cityNode);
            mapping.set(cityId, {
              province: province.provinceName,
              city: city.cityName,
            });
          });
          tree.push(provinceNode);
        });
        setCityTree(tree);
        setCityIdToNames(mapping);
      } catch (err) {
        console.error("Failed to fetch provinces:", err);
      }
    };
    fetchProvinces();
  }, [sendProvinceRequest]);

  const handleCascaderChange = (cityId: string) => {
    setSelectedCityId(cityId);
    
    // Handle "All" selection
    if (cityId.startsWith("all_")) {
      // Extract province id from "all_province_123"
      const provinceId = cityId.replace("all_", "");
      // Find province name from cityIdToNames? We need a reverse map or find from cityTree.
      // Simpler: find province node by id in cityTree
      const findProvinceName = (nodes: TreeNode[], targetId: string): string => {
        for (const node of nodes) {
          if (node.id === targetId) return node.label;
        }
        return "";
      };
      const provinceName = findProvinceName(cityTree, provinceId);
      setSearchForm((prev) => ({
        ...prev,
        province: provinceName,
        city: "",   // empty city
      }));
      return;
    }

    // Existing logic for regular city selection
    const names = cityIdToNames.get(cityId);
    if (names) {
      setSearchForm((prev) => ({
        ...prev,
        province: names.province,
        city: names.city,
      }));
    } else {
      setSearchForm((prev) => ({
        ...prev,
        province: "",
        city: "",
      }));
    }
  };

  const searchFields: SearchFieldConfig[] = useMemo(() => {
    return [
      { name: "bankName", label: "Bank Name", type: "text" },
      { name: "branchBankName", label: "Branch Bank Name", type: "text" },
      {
        name: "branchBankCity",
        label: "Branch Bank State / City",
        type: "cascader",
        cascaderOptions: cityTree,
        cascaderProps: { showAllOption: true, allOptionLabel: "All" },
      },
      { name: "ifscCode", label: "IFSC Code", type: "text" },
    ];
  }, [cityTree]);

  const bankList = bankData?.data?.bankDtoList || [];
  const totalCount = bankData?.data?.total || 0;

  const handleSearch = () => {
    // Convert province and city to branchBankState array
    const branchBankStateArray = searchForm.province
      ? [searchForm.province, searchForm.city || ""]
      : [];

    setQueryParams({
      bankName: searchForm.bankName,
      branchBankName: searchForm.branchBankName,
      branchBankState: branchBankStateArray,
      ifscCode: searchForm.ifscCode,
    });
    setPage(0);
  };

  const handleReset = () => {
    setSearchForm({
      bankName: "",
      branchBankName: "",
      province: "",
      city: "",
      ifscCode: "",
    });
    setSelectedCityId("");
    setQueryParams({
      bankName: "",
      branchBankName: "",
      branchBankState: [],
      ifscCode: "",
    });
    setPage(0);
  };

  const handleOperationClick = async (action: string, row: BankData) => {
    // 🟢 Extract the correct identifier. Fallback chain covers all common backend naming conventions.
    const rowId = (row.BankId || row.bankId || row.id) as string | number;

    if (action === "Edit") {
      try {
        // Trigger the GET request
        const response = await fetchBankDetails({
          service: "portal-base",
          url: `/bank/${rowId}`,
          showToast: false, 
        }).unwrap();

        if (response?.code === 200 && response?.data) {
          const apiData = response.data;

          setRawEditingBank(apiData);
          
          // Map the backend response to your frontend BankListForm state
          setEditingBank({
            Country: "India", // Fallback/default since countryId is returned as 0
            IFSCCode: apiData.ifscCode || "",
            bankName: apiData.bankName || "",
            bankbranchName: apiData.branchBankName || "",
            province: apiData.province || "",   
            city: apiData.city || "",
            bankBranchAddress: apiData.branchBankAddress || "",
          });
          
          setIsAddModalOpen(true);
        } else {
          notify.error(response?.message || "Failed to fetch bank details.");
        }
      } catch (err) {
        console.error("Error fetching bank details:", err);
        notify.error("An error occurred while fetching bank details.");
      }
    } else if (action === "Delete") {
      // 🟢 Update this block to open the modal and save the target ID
      setBankToDelete(rowId);
      setIsDeleteModalOpen(true);
    }
  };

  const handleAddBank = async (formData: BankListForm) => {
    // Check if we are in Edit mode (we have raw data) or Add mode
    const isEdit = !!rawEditingBank; 

    // Extract the Bank ID safely if editing
    const bankId = rawEditingBank?.BankId || rawEditingBank?.bankId || rawEditingBank?.id;

    // The fields updated by the user in the modal
    const updatedFields = {
      ifscCode: formData.IFSCCode,
      bankName: formData.bankName,
      branchBankName: formData.bankbranchName,
      bankBranchState: [formData.province, formData.city || ""],
      branchBankAddress: formData.bankBranchAddress,
      province: formData.province,
      city: formData.city,

      // 💥💥Below code is hardcoded becoz of some backend issue. It has to be changed!
      countryId: 444,
    };

    const payload = {
      // Use PUT + ID for edit, POST for new
      service: "portal-base",
      url: isEdit ? `/bank/${bankId}` : "/bank",
      method: isEdit ? "PUT" : "POST",
      // Merge the original raw data with the updated fields if editing
      body: isEdit 
        ? { ...rawEditingBank, ...updatedFields, _countryId: "" } 
        : updatedFields,
      showToast: false,
    };

    try {
      const result = await addBankRequest(payload).unwrap();
      if (result.success || result.code === 200) {
        notify.success(isEdit ? "Bank updated successfully" : "Bank added successfully");
        setIsAddModalOpen(false);
        setEditingBank(null);
        setRawEditingBank(null); // 🟢 Clear the raw data
        setPage(0); 
        setRefreshKey(prev => prev + 1);
      } else {
        notify.error(result.message || (isEdit ? "Failed to update bank" : "Failed to add bank"));
      }
    } catch (err) {
      console.error(isEdit ? "Update bank error:" : "Add bank error:", err);
      notify.error(isEdit ? "An error occurred while updating the bank" : "An error occurred while adding the bank");
    }
  };

  const handleConfirmDelete = async () => {
    if (!bankToDelete) return;

    try {
      const payload = {
        service: "portal-base",
        url: `/bank/${bankToDelete}`,
        method: "DELETE",
        showToast: false,
      };

      const result = await deleteBankRequest(payload).unwrap();

      if (result.success || result.code === 200) {
        notify.success("Bank deleted successfully");
        setPage(0); // Reset pagination to page 1
        setRefreshKey(prev => prev + 1); // Refresh the table data
      } else {
        notify.error(result.message || "Failed to delete bank");
      }
    } catch (err) {
      console.error("Delete bank error:", err);
      notify.error("An error occurred while deleting the bank");
    } finally {
      // Always close the modal and reset the ID, regardless of success or failure
      setIsDeleteModalOpen(false);
      setBankToDelete(null);
    }
  };

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add New Bank",
      variant: "contained",
      startIcon: <Add />,
      onClick: () => {
        setEditingBank(null);
        setRawEditingBank(null);
        setIsAddModalOpen(true);
      },
    },
  ];

  const tableRenderers = {
    operation: (row: BankData) => (
      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
        <OperationButton onClick={() => handleOperationClick("Edit", row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick("Delete", row)}>Delete</OperationButton>
      </Box>
    ),
  };

  const displayedRows = bankList;

  const getErrorMessage = (error: FetchBaseQueryError | SerializedError | undefined): string => {
    if (!error) return "Unknown error";
    if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
      return (error.data as { message: string }).message;
    }
    if ('message' in error && error.message) {
      return error.message;
    }
    return "Failed to load bank list.";
  };

  return (
    <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}>
        <Grid container direction="column" spacing={2}>
          {provinceLoading ? (
            <Box sx={{ textAlign: "center", p: 2 }}>
              <CircularProgress size={24} />
              <Typography variant="body2" sx={{ mt: 1 }}>Loading states...</Typography>
            </Box>
          ) : (
            <SearchSection
              primaryFields={searchFields}
              hasFoldButton={false}
              values={{ ...searchForm, branchBankCity: selectedCityId }}
              onChange={(name, value) => {
                if (name === "branchBankCity") {
                  handleCascaderChange(value);
                } else {
                  setSearchForm((prev) => ({ ...prev, [name]: value }));
                }
              }}
              onSearch={handleSearch}
              onReset={handleReset}
            />
          )}

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: "100%", minWidth: 0 }}>
            {bankLoading && (
              <Box sx={{ textAlign: "center", p: 3 }}>
                <CircularProgress />
              </Box>
            )}
            {bankError && (
              <Typography color="error" sx={{ textAlign: "center", p: 3 }}>
                {getErrorMessage(bankErrorObj)}
              </Typography>
            )}
            {!bankLoading && !bankError && (
              <CustomTable<BankData>
                columns={TABLE_COLUMNS}
                data={displayedRows}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={setPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(0);
                }}
                getRowId={(row) => (row.BankId || row.bankId || row.id) as string | number}
                customRenderers={tableRenderers}
                expandable={false}
                selectable={false}
              />
            )}
          </Grid>
        </Grid>
      </Paper>

      <BankListModal
        open={isAddModalOpen}
        initialData={editingBank}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingBank(null);
          setRawEditingBank(null);
        }}
        loading={addBankLoading}
        onConfirm={handleAddBank}
      />

      <ConfirmationModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setBankToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        message="The Bank info cannot be recovered after deletion,please confirm whether to delete."
      />


    </Box>
  );
}


