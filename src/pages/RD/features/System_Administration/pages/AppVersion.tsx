// src/pages/RD/features/System_Administration/pages/AppVersion.tsx

import { useState, useMemo, useEffect } from "react";
import { Box, Paper, Grid, CircularProgress, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

import SearchSection, { type SearchFieldConfig } from "@/components/SearchSection";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import CustomTable from "@/components/CustomTable";
import { OperationButton } from "@/components/EditOperationMenu";
import ConfirmationModal from "@/components/ConfirmationModal";
import { notify } from '@/utils/notify';
import { formatTimestamp } from "@/utils/formatTimestamp";

import AddAppVersionModal, { type AddAppVersionForm } from "../components/AddAppVersionModal"; 

import { 
  useGetAppVersionListQuery, 
  useAddAppVersionMutation, 
  useGetAppVersionDetailQuery, 
  useUpdateAppVersionMutation,
  useDeleteAppVersionMutation 
} from '@/store/api/appVersionApi';

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { AppVersionData, TableColumnConfig } from "@/types/types";


// Options for search dropdowns
const APP_TYPE_OPTIONS = ["ePartner", "SRD"];     // appTypeValue
const CLIENT_TYPE_OPTIONS = ["Android", "iOS"];   // phoneTypeValue
const BOOLEAN_OPTIONS = ["Yes", "No"];
const STATUS_OPTIONS = ["Active", "Inactive"];

const APP_VERSION_COLUMNS: TableColumnConfig[] = [
  { id: "appType", label: "App Type", minWidth: 120 },
  { id: "clientType", label: "Client Type", minWidth: 120 },
  { id: "version", label: "Version", minWidth: 100 },
  { id: "versionNumber", label: "Version Number", minWidth: 140 },
  { id: "forceUpdate", label: "Force Update", minWidth: 120 },
  { id: "publishDate", label: "Publish Date", minWidth: 120, maxWidth: 130 },
  { id: "activeStatus", label: "Active Status", minWidth: 120 },
  { id: "operation", label: "Operation", minWidth: 180, align: "center" },
];


// Helper to convert API values to table-friendly strings
const mapAppType = (value: string, appTypeValue: string): string => {
  // Prefer the human‑readable value if available
  return appTypeValue || (value === '01' ? 'ePartner' : 'SRD');
};

const mapClientType = (phoneType: string, phoneTypeValue: string): string => {
  return phoneTypeValue || (phoneType === '1' ? 'Android' : 'iOS');
};



// ------------------------------------------ Main Component ------------------------------------------
export default function AppVersion() {
  // UI search state (bound to input fields)
  const [searchInput, setSearchInput] = useState({
    appType: '',
    clientType: '',
    version: '',
    forceUpdate: '',
    activeStatus: '',
  });

  // Actual query parameters sent to the API
  const [queryParams, setQueryParams] = useState({
    appType: '',
    clientType: '',
    version: '',
    forceUpdate: '',
    activeStatus: '',
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVersion, setEditingVersion] = useState<AddAppVersionForm | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [versionToDelete, setVersionToDelete] = useState<AppVersionData | null>(null);
  const [editingVersionId, setEditingVersionId] = useState<number | null>(null);


  // Build condition object from queryParams (not searchInput)
  const condition = useMemo((): Record<string, string | undefined> => {
    const cond: Record<string, string | undefined> = {};
    
    if (queryParams.appType) {
      cond.appType = queryParams.appType === 'ePartner' ? '01' : '02';
    }
    if (queryParams.clientType) {
      cond.phoneType = queryParams.clientType === 'Android' ? '1' : '2';
    }
    if (queryParams.version) {
      cond.version = queryParams.version;
    }
    if (queryParams.forceUpdate) {
      cond.mustUpdate = queryParams.forceUpdate === 'Yes' ? '1' : '0';
    }
    if (queryParams.activeStatus) {
      cond.activeStatus = queryParams.activeStatus === 'Active' ? '1' : '0';
    }
    
    return cond;
  }, [queryParams]);

  // Fetch data with current page, rowsPerPage, and condition
  const { data, isLoading: isLoadingList, isError, error, refetch } = useGetAppVersionListQuery({
    pagination: {
      current: page + 1,
      pageSize: rowsPerPage,
    },
    condition,
  });

  const [addAppVersion, { isLoading: isAdding }] = useAddAppVersionMutation();

  // Fetch detail when editing
  const { data: versionDetail, isLoading: isLoadingDetail, isFetching } = useGetAppVersionDetailQuery(editingVersionId!, {
    skip: !editingVersionId,
    refetchOnMountOrArgChange: true, // Forces a fresh network request, bypassing the stale cache
  });

  const [updateAppVersion, { isLoading: isUpdating }] = useUpdateAppVersionMutation();

  const [deleteAppVersion, { isLoading: isDeleting }] = useDeleteAppVersionMutation();

  // When detail arrives, open the modal with pre-filled data
  useEffect(() => {
    if (versionDetail?.data && editingVersionId && !isFetching) {
      const item = versionDetail.data;

      // Extra safety check to ensure the data matches our requested row
      if (item.versionId === editingVersionId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEditingVersion({
        id: item.versionId,
        appType: item.appType === '01' ? 'ePartner' : 'SRD',
        clientType: item.phoneType === '1' ? 'Android' : 'iOS',
        version: item.version,
        versionNumber: item.versionCode,
        forceUpdate: item.mustUpdate === '1' ? 'Yes' : 'No',
        activeStatus: item.activeStatus === '1' ? 'Active' : 'Inactive',
        downloadUrl: item.url,
        content: item.content || '',
    });
      setIsModalOpen(true);
      setEditingVersionId(null); // reset so we don't fetch again
    }
    }
  }, [versionDetail, editingVersionId, isFetching]);

  const isLoading = isLoadingList || isAdding || isUpdating || isLoadingDetail || isDeleting;

  const apiList = data?.data?.list || [];
  const totalCount = data?.data?.totalSize || 0;

  const tableData = apiList.map((item) => ({
    id: item.versionId,
    appType: mapAppType(item.appType, item.appTypeValue),
    clientType: mapClientType(item.phoneType, item.phoneTypeValue),
    version: item.version,
    versionNumber: item.versionCode,
    forceUpdate: item.mustUpdateValue === 'yes' ? 'Yes' : 'No',
    publishDate: formatTimestamp(item.creationTime),
    activeStatus: item.activeStatusValue === 'yes' ? 'Active' : 'Inactive',
  }));

  const handleSearch = () => {
    setQueryParams({ ...searchInput });
    setPage(0);
  };

  const handleReset = () => {
    setSearchInput({
      appType: '',
      clientType: '',
      version: '',
      forceUpdate: '',
      activeStatus: '',
    });
    setQueryParams({
      appType: '',
      clientType: '',
      version: '',
      forceUpdate: '',
      activeStatus: '',
    });
    setPage(0);
  };

  const handleOperationClick = (action: string, row: typeof tableData[0]) => {
    if (action === 'Edit') {
      setEditingVersionId(row.id as number);
    } else if (action === 'Delete') {
      setVersionToDelete(row);
      setIsDeleteModalOpen(true);
    }
  };

  const handleUpdateVersion = async (formData: AddAppVersionForm) => {
    if (!editingVersion) return;
    try {
      const payload = {
        versionId: editingVersion.id as number, // we need to store the original ID
        appType: formData.appType === 'ePartner' ? '01' : '02',
        phoneType: formData.clientType === 'Android' ? '1' : '2',
        version: formData.version,
        versionCode: Number(formData.versionNumber),
        mustUpdate: formData.forceUpdate === 'Yes' ? '1' : '0',
        activeStatus: formData.activeStatus === 'Active' ? '1' : '0',
        url: formData.downloadUrl,
        content: formData.content,
      };
      const result = await updateAppVersion(payload).unwrap();
      if (result.success) {
        notify.success('App version updated successfully.');
        setIsModalOpen(false);
        setEditingVersion(null);
        refetch();
        setPage(0);
      } else {
        const errorMsg = result.errorMessage || result.message || 'Failed to update app version.';
        notify.error(errorMsg);
      }
    } catch (err: unknown) {
      console.error('Update error:', err);
      const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
      notify.error(errorMessage);
    }
  };

  const handleConfirmDelete = async () => {
    if (!versionToDelete) return;
    try {
      const result = await deleteAppVersion({ versionId: Number(versionToDelete.id) }).unwrap();
      if (result.success) {
        notify.success('App version deleted successfully.');
        refetch(); // refresh the list
        setIsDeleteModalOpen(false);
        setVersionToDelete(null);
      } else {
        const errorMsg = result.errorMessage || result.message || 'Failed to delete app version.';
        notify.error(errorMsg);
      }
    } catch (err: unknown) {
      console.error('Delete error:', err);
      const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
      notify.error(errorMessage);
    }
  };

  const handleAddVersion = async (formData: AddAppVersionForm) => {
    try {
      const payload = {
        appType: formData.appType === 'ePartner' ? '01' : '02',
        phoneType: formData.clientType === 'Android' ? '1' : '2',
        version: formData.version,
        versionCode: Number(formData.versionNumber),
        mustUpdate: formData.forceUpdate === 'Yes' ? '1' : '0',
        activeStatus: formData.activeStatus === 'Active' ? '1' : '0',
        url: formData.downloadUrl,
        content: formData.content,
      };

      const result = await addAppVersion(payload).unwrap();
      if (result.success) {
        notify.success('App version added successfully.');
        setIsModalOpen(false);
        setEditingVersion(null);
        refetch();     // <-- force refetch the current query
        setPage(0); // reset to first page to see the new item
      } else {
        const errorMsg = result.errorMessage || result.message || 'Failed to add app version.';
        notify.error(errorMsg);
      }
    } catch (err: unknown) {
      console.error('Add error:', err);
      const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
      notify.error(errorMessage);
    }
  };

  const CTA_BUTTONS: CTAButtonConfig[] = [
    { 
      label: 'Add',
      variant: 'contained',
      startIcon: <Add />,
      onClick: () => {
        setEditingVersion(null);
        setIsModalOpen(true);
      },
    },
  ];

  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: 'appType', label: 'App Type', type: 'select', options: APP_TYPE_OPTIONS },
    { name: 'clientType', label: 'Client Type', type: 'select', options: CLIENT_TYPE_OPTIONS },
    { name: 'version', label: 'Version', type: 'text' },
  ];

  const ADVANCED_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: 'forceUpdate', label: 'Force Update', type: 'select', options: BOOLEAN_OPTIONS },
    { name: 'activeStatus', label: 'Active Status', type: 'select', options: STATUS_OPTIONS },
  ];

  const tableRenderers = {
    operation: (row: typeof tableData[0]) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick('Edit', row)}>Edit</OperationButton>
        <OperationButton onClick={() => handleOperationClick('Delete', row)}>Delete</OperationButton>
      </Box>
    ),
  };

  const getErrorMessage = (error: FetchBaseQueryError | SerializedError | undefined): string => {
    if (!error) return "Unknown error";
    if ('data' in error && error.data && typeof error.data === 'object') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = error.data as any;
      if (data.errorMessage) return data.errorMessage;
      if (data.message) return data.message;
    }
    if ('message' in error && error.message) {
      return error.message;
    }
    return "Failed to load app versions.";
  };

   // In the modal, call the appropriate handler based on whether we are editing
  const modalConfirmHandler = editingVersion ? handleUpdateVersion : handleAddVersion;


  return (
    <Box sx={{ boxShadow: '0 0 10px rgba(0, 21, 41, 0.08)' }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: '#fff' }}>
        <Grid container direction="column" spacing={2}>
          <SearchSection 
            primaryFields={PRIMARY_SEARCH_FIELDS}
            advancedFields={ADVANCED_SEARCH_FIELDS}
            hasFoldButton={true} 
            values={searchInput}
            onChange={(name, value) => setSearchInput(prev => ({ ...prev, [name]: value }))}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: '100%', minWidth: 0 }}>
            {isLoading && (
              <Box sx={{ textAlign: 'center', p: 3 }}>
                <CircularProgress />
              </Box>
            )}
            {isError && (
              <Typography color="error" sx={{ textAlign: 'center', p: 3 }}>
                {getErrorMessage(error)}
              </Typography>
            )}
            {!isLoading && !isError && (
              <CustomTable
              columns={APP_VERSION_COLUMNS}
                data={tableData}
              page={page} 
              rowsPerPage={rowsPerPage} 
                totalCount={totalCount}
              onPageChange={(newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => { 
                setRowsPerPage(Number(e.target.value)); 
                setPage(0); 
              }}
              getRowId={(row) => row.id}
              customRenderers={tableRenderers}
              expandable={false}
              selectable={false} 
            />
            )}
          </Grid>
        </Grid>
      </Paper>

      <AddAppVersionModal 
        // key={editingVersion?.id ?? 'add'}   // forces remount when editing a different version
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingVersion(null);
          setEditingVersionId(null);
        }}
        initialData={editingVersion}
        onConfirm={modalConfirmHandler}
      />

      <ConfirmationModal
        open={isDeleteModalOpen}
        message="Are you sure?"
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </Box>
  );
}