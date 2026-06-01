// src/pages/RD/features/System_Administration/components/BaseConfig.tsx

import { useState } from "react";
import { Box } from "@mui/material";
import ConfigFormTable, { type ConfigField } from "@/components/ConfigFormTable";
import DynamicFieldList, { type DynamicColumn } from "./DynamicFieldList";

// ------------------------------------------ Interfaces & Schemas ------------------------------------------

interface PersonRow {
  id: number;
  name: string;
  oaId: string;
  avpApprover: boolean;
  remark: string;
}

const BASE_CONFIG_FIELDS: ConfigField[] = [
  { name: "contactTitle", label: "Contact Title", type: "text", placeholder: "Please input" },
  { name: "contactEmail", label: "Contact Email", type: "text", placeholder: "Please input" },
  { name: "rebateContactEmail", label: "Rebate Contact Email", type: "text", placeholder: "Please input" },
  { name: "contactAddress", label: "Contact Address", type: "text", placeholder: "Please input" },
  { name: "contactPhone", label: "Contact Phone", type: "text", placeholder: "Please input" },
  { name: "contactRemark", label: "Contact Remark", type: "text", placeholder: "Please input" },
  { name: "productResourceEmail", label: "Product Resource Email(The other one is comma separated.)", type: "text", placeholder: "Please input" },
  { name: "giftManagerEmail", label: "Gift Manager Email", type: "text", placeholder: "Please input" },
  { name: "leadValidDay", label: "Lead ValidDay", type: "text", placeholder: "Please input" },
  { name: "sellOutInAttentionLevel", label: "Sell-out/in attention level", type: "text", placeholder: "Please input" },
  { name: "sellOutInDangerLevel", label: "Sell-out/in danger level", type: "text", placeholder: "Please input" },
  { name: "checkCompanyName", label: "Check Company Name", type: "yesnoswitch" },
  { name: "customCustomerForm", label: "Custom Customer Form", type: "yesnoswitch" },
  { name: "customProjectForm", label: "Custom Project Form", type: "yesnoswitch" },
  { name: "inviteRegisterNeedCustomerAgree", label: "Invite Register Need Customer Agree", type: "yesnoswitch" },
];

// Schema for the Person Dropdown List
const PERSON_COLUMNS: DynamicColumn[] = [
  { key: "name", label: "Name", type: "text", flex: 1, placeholder: "Name" },
  { key: "oaId", label: "OA ID", type: "text", flex: 1, placeholder: "OA ID" },
  { key: "avpApprover", label: "AVP Approver", type: "checkbox", width: 100 },
  { key: "remark", label: "Remark", type: "textarea", flex: 1.5, placeholder: "Please Input" },
];

// ------------------------------------------ Main Component ------------------------------------------

export default function BaseConfig() {
  // 1. Initialize main table state (empty/false as requested)
  const [formData, setFormData] = useState<Record<string, unknown>>({
    contactTitle: "",
    contactEmail: "",
    rebateContactEmail: "",
    contactAddress: "",
    contactPhone: "",
    contactRemark: "",
    productResourceEmail: "",
    giftManagerEmail: "",
    leadValidDay: "",
    sellOutInAttentionLevel: "",
    sellOutInDangerLevel: "",
    checkCompanyName: false,
    customCustomerForm: false,
    customProjectForm: false,
    inviteRegisterNeedCustomerAgree: false,
  });

  // 2. Initialize dynamic list state
  const [personList, setPersonList] = useState<PersonRow[]>([]);

  // --- Handlers ---
  const handleTableChange = (name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    // Combine both sets of data for submission
    const finalPayload = {
      ...formData,
      personDropdownList: personList,
    };
    console.log("Submitting Base Config:", finalPayload);
    // TODO: API Mutation here
  };

  return (
    <Box sx={{ p: 3 }}>
      <ConfigFormTable 
        title="India"
        fields={BASE_CONFIG_FIELDS} 
        values={formData} 
        onChange={handleTableChange} 
        onSubmit={handleSubmit} 
        submitButtonText="Save"
      >
        <DynamicFieldList
          title="Person Dropdown List"
          columns={PERSON_COLUMNS}
          data={personList}
          onChange={(id, key, value) => {
            setPersonList(prev => prev.map(row => row.id === id ? { ...row, [key]: value } : row));
          }}
          onAdd={() => setPersonList([...personList, { id: Date.now(), name: "", oaId: "", avpApprover: false, remark: "" }])}
          onDelete={(id) => setPersonList(prev => prev.filter(row => row.id !== id))}
        />
      </ConfigFormTable>
    </Box>
  );
}