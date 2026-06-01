// src/pages/RD/features/System_Administration/pages/CityManagement.tsx

import { useState, useMemo } from 'react';
import { Box, Paper, Grid, CircularProgress, Typography } from '@mui/material';

import CTASection, { type CTAButtonConfig } from '@/components/CTASection';
import CustomTable from '@/components/CustomTable';
import { OperationButton } from '@/components/EditOperationMenu';
import SearchSection, { type SearchFieldConfig } from '@/components/SearchSection';
import CityManagementModal, { type CityManagementForm } from '../components/CityManagementModal';

import { type SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';

import {
  useGetCityListByPageQuery,
  useGetRdProvinceCityListByCountryCodeQuery,
  useAddCityMutation,
  useEditCityMutation
} from '@/store/api/cityApi';
import { notify } from '@/utils/notify';
import type { CityItem, TableColumnConfig } from '@/types/types';


const SEARCH_FIELDS_BASE: Omit<SearchFieldConfig, 'options'>[] = [
  { name: 'cityName', label: 'City', type: 'text' },
  { name: 'provinceName', label: 'State', type: 'select' },
];

const TABLE_COLUMNS: TableColumnConfig[] = [
  { id: 'cityId', label: 'ID', minWidth: 80 },
  { id: 'cityName', label: 'City', minWidth: 150 },
  { id: 'provinceName', label: 'State', minWidth: 180 },
  { id: 'isBlock', label: 'Active', minWidth: 100 },
  { id: 'createdBy', label: 'Creator', minWidth: 120 },
  { id: 'operation', label: 'Operation', minWidth: 160, align: "center" },
];

export default function CityManagement() {
  // Pagination state
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // UI search state (bound to input fields)
  const [searchInput, setSearchInput] = useState({ cityName: '', provinceName: '' });
  // Actual search parameters sent to the API
  const [searchParams, setSearchParams] = useState({ cityName: '', provinceName: '' });

  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<CityManagementForm | null>(null);

  // Fetch province list
  const {
    data: provinceData,
    isLoading: isLoadingProvinces,
    isError: isProvincesError,
    error: provincesError,
  } = useGetRdProvinceCityListByCountryCodeQuery({ countryCode: 'IN' });

  // Build state options and mapping from province name to ID
  const stateOptions = useMemo(() => {
    if (!provinceData?.data) return [];
    return provinceData.data.map(p => p.provinceName);
  }, [provinceData]);

  const provinceNameToIdMap = useMemo(() => {
    if (!provinceData?.data) return new Map<string, number>();
    return new Map(provinceData.data.map(p => [p.provinceName, p.provinceId]));
  }, [provinceData]);

  // Build search fields with dynamic options when data is available
  const searchFields: SearchFieldConfig[] = useMemo(() => {
    if (stateOptions.length === 0) {
      return SEARCH_FIELDS_BASE as SearchFieldConfig[];
    }
    return SEARCH_FIELDS_BASE.map(field =>
      field.name === 'provinceName'
        ? { ...field, options: stateOptions }
        : field as SearchFieldConfig
    );
  }, [stateOptions]);

  // Fetch city list – use searchParams and map provinceName to provinceId
  const cityQueryParams = useMemo(() => {
    const provinceId = provinceNameToIdMap.get(searchParams.provinceName);
    return {
      pageNum: page,
      pageSize: rowsPerPage,
      cityName: searchParams.cityName,
      provinceId: provinceId || undefined,
    };
  }, [page, rowsPerPage, searchParams, provinceNameToIdMap]);

  const { data, isLoading: isLoadingCities, isError, error, refetch } = useGetCityListByPageQuery(cityQueryParams, {
    skip: isLoadingProvinces,
  });

  const cityList = data?.data?.list || [];
  const totalCount = data?.data?.total || 0;

  const [addCity, { isLoading: isAdding }] = useAddCityMutation();

  const [editCity, { isLoading: isEditing }] = useEditCityMutation();

  // Handlers
  const handleSearch = () => {
    setSearchParams({ ...searchInput });
    setPage(1);
  };

  const handleReset = () => {
    setSearchInput({ cityName: '', provinceName: '' });
    setSearchParams({ cityName: '', provinceName: '' });
    setPage(1);
  };

  const handleOperationClick = (action: string, row: CityItem) => {
    if (action === 'Edit') {
      // Convert row data to modal form shape (single state string, boolean active)
      setEditingCity({
        cityId: row.cityId,
        City: row.cityName,
        State: row.provinceName,
        Active: row.isBlock === '0',
      });
      setIsAddModalOpen(true);
    } 
    // else if (action === 'Delete') {
    //   console.log('Delete cityId:', row.cityId);
    //   // TODO: call delete mutation
    // }
  };

  const handleConfirm = async (formData: CityManagementForm) => {
  try {
    const provinceId = provinceNameToIdMap.get(formData.State);
    if (!provinceId) {
      notify.error('Invalid state selected.');
      return;
    }
    const isBlock = formData.Active ? '0' : '1';   // '0' active, '1' inactive

    if (formData.cityId) {
      // Edit
      const result = await editCity({
        cityId: formData.cityId,
        cityName: formData.City,
        provinceId,
        isBlock,
      }).unwrap();

      if (result.success) {
        notify.success("City updated successfully.");
        refetch();               // refresh table
        setIsAddModalOpen(false);
        setEditingCity(null);
      } else {
        // Show error from the response
        const errorMsg = result.failMsg || result.message || 'Failed to update city.';
        notify.error(errorMsg);
      }
    } else {
      // Add
      const result = await addCity({
        cityName: formData.City,
        provinceId,
        isBlock,
      }).unwrap();

      if (result.success) {
        notify.success("City added successfully.");
        refetch();               // refresh table
        setIsAddModalOpen(false);
        setEditingCity(null);
      } else {
        // Show error from the response
        const errorMsg = result.failMsg || result.message || 'Failed to add city.';
        notify.error(errorMsg);
      }
    }
  } catch (err: unknown) {
    console.error('City operation error:', err);
    const errorMessage = getErrorMessage(err as FetchBaseQueryError | SerializedError);
    notify.error(errorMessage);
  }
};

  const tableRenderers = {
    operation: (row: CityItem) => (
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <OperationButton onClick={() => handleOperationClick('Edit', row)}>Edit</OperationButton>
        {/* <OperationButton onClick={() => handleOperationClick('Delete', row)}>Delete</OperationButton> */}
      </Box>
    ),
    isBlock: (row: CityItem) => (
      <Typography variant="body2">{row.isBlock === '0' ? 'Yes' : 'No'}</Typography>
    ),
  };

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: '+ Add City',
      variant: 'contained',
      onClick: () => {
        setEditingCity(null);
        setIsAddModalOpen(true);
      },
    },
  ];

  const getErrorMessage = (error: FetchBaseQueryError | SerializedError): string => {
    if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
      return (error.data as { message: string }).message;
    }
    if ('message' in error && error.message) {
      return error.message;
    }
    return 'Please try again.';
  };

  const isLoading = isLoadingProvinces || isLoadingCities || isAdding || isEditing;

  return (
    <Box sx={{ boxShadow: '0 0 10px rgba(0, 21, 41, 0.08)' }}>
      <Paper elevation={0} sx={{ borderRadius: 1, p: 3.5, background: '#fff' }}>
        <Grid container direction="column" spacing={2}>
          {/* Search Section – wait for provinces to load to show options */}
          {isLoadingProvinces ? (
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <CircularProgress size={24} />
              <Typography variant="body2" sx={{ mt: 1 }}>Loading states...</Typography>
            </Box>
          ) : (
            <SearchSection
              primaryFields={searchFields}
              advancedFields={[]}
              hasFoldButton={false}
              values={searchInput}
              defaultUnfold={true}
              onChange={(name, value) => setSearchInput(prev => ({ ...prev, [name]: value }))}
              onSearch={handleSearch}
              onReset={handleReset}
            />
          )}

          <CTASection buttons={CTA_BUTTONS} />

          <Grid sx={{ width: '100%', minWidth: 0 }}>
            {isLoading && (
              <Box sx={{ textAlign: 'center', p: 3 }}>
                <CircularProgress />
              </Box>
            )}
            {!isLoading && isError && (
              <Typography color="error" sx={{ textAlign: 'center', p: 3 }}>
                Failed to load cities. {getErrorMessage(error)}
              </Typography>
            )}
            {!isLoading && !isError && !isProvincesError && (
              <CustomTable<CityItem>
                columns={TABLE_COLUMNS}
                data={cityList}
                page={page - 1}
                rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={newPage => setPage(newPage + 1)}
                onRowsPerPageChange={e => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                getRowId={row => row.cityId}
                customRenderers={tableRenderers}
                expandable={false}
                selectable={false}
              />
            )}
            {!isLoading && isProvincesError && (
              <Typography color="error" sx={{ textAlign: 'center', p: 3 }}>
                Failed to load states. {getErrorMessage(provincesError)}
              </Typography>
            )}
          </Grid>
        </Grid>
      </Paper>

      <CityManagementModal
        key={editingCity ? `edit-${editingCity.City}` : 'add'}
        open={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingCity(null);
        }}
        initialData={editingCity}
        onConfirm={handleConfirm}
        stateOptions={stateOptions}
      />
    </Box>
  );
}