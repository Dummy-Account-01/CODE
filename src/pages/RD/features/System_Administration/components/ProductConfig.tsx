// src/pages/RD/features/System_Administration/components/ProductConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";
import DynamicFieldList, { type DynamicColumn } from "./DynamicFieldList";

// ------------------------------------------ Interfaces & Schemas ------------------------------------------

interface SalesVolumeRow {
  id: number;
  productId: string;
}

// 1. Schema for the main Product Config table
const PRODUCT_CONFIG_FIELDS: ConfigField[] = [
  { name: "fullboxCustomization", label: "Fullbox Customization", type: "yesnoswitch" },
  { name: "eolLockedProductNotificationEmail", label: "EOL&Locked Product Notification Email", type: "text", placeholder: "Please input" },
  { name: "enableProductOptimization", label: "Enable Product Optimization", type: "yesnoswitch" },
  { 
    name: "specialOrderProduct", 
    label: "Special Order Product", 
    type: "multiselect", 
    // Dummy options
    options: ["May Product Scheme Extra Discount", "CARRIE special order test", "409 test 001", "Product A", "Product B"],
    placeholder: "Please select"
  },
  { name: "fcnProductCode", label: "FCN Product Code", type: "text", placeholder: "Please input" },
];

// 2. Schema for the dynamic Sales Volume list
const SALES_VOLUME_COLUMNS: DynamicColumn[] = [
  { 
    key: "productId", 
    type: "select", 
    flex: 1, 
    options: [
      { label: "409 test 001", value: "409_001" },
      { label: "409 test 7", value: "409_7" },
      { label: "633-All Products", value: "633_all" },
    ] 
  },
];

// ------------------------------------------ Main Component ------------------------------------------

export default function ProductConfig() {
  // 3. Initialize state with false/empty values
  const [formData, setFormData] = useState<Record<string, unknown>>({
    fullboxCustomization: false,
    eolLockedProductNotificationEmail: "",
    enableProductOptimization: false,
    specialOrderProduct: [], // Array for multiselect
    fcnProductCode: "",
  });

  const [salesVolumeList, setSalesVolumeList] = useState<SalesVolumeRow[]>([]);

  // --- Handlers ---
  const handleTableChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const finalPayload = {
      ...formData,
      dashboardOverallSalesVolume: salesVolumeList,
    };
    console.log("Submitting Product Config:", finalPayload);
    // TODO: API Mutation here
  };

  return (
    <Box sx={{ p: 3 }}>
      <ConfigFormTable 
        fields={PRODUCT_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleTableChange} 
        onSubmit={handleSubmit} 
      >
        
        {/* Injecting the reusable DynamicFieldList for the bottom section */}
        <Box sx={{ maxWidth: 500 }}> 
          <DynamicFieldList
            title="Dashboard Overall Sales Volume"
            columns={SALES_VOLUME_COLUMNS}
            data={salesVolumeList}
            onChange={(id, key, value) => {
              setSalesVolumeList(prev => prev.map(row => row.id === id ? { ...row, [key]: value as string } : row));
            }}
            onAdd={() => setSalesVolumeList([...salesVolumeList, { id: Date.now(), productId: "" }])}
            onDelete={(id) => setSalesVolumeList(prev => prev.filter(row => row.id !== id))}
          />
        </Box>

      </ConfigFormTable>
    </Box>
  );
}