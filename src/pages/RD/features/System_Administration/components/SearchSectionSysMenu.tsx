// src\components\SearchSection.tsx

import { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Popover,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DateRangePickerInput from "@/utils/DateRangePickerInput";
import { SimpleTreeView, TreeItem } from "@mui/x-tree-view";
import toast from "react-hot-toast";

// Define the structure for a single search field
export type SearchFieldType = "text" | "select" | "dateRange" | "number";

interface SearchFieldOption {
  id: string | number;
  label: string;
  children?: any[]
}

export interface SearchFieldConfig {
  name: string;        // The key in your form state (e.g., 'sapId')
  label: string;       // The label for the input (e.g., 'SAP ID')
  type: SearchFieldType;
  options?: SearchFieldOption[];  // Required if type is 'select'
  disabled?: boolean;
  isFocus?: boolean | undefined;
  required?: boolean;
}

// Define the props for the component
interface SearchSectionProps {
  primaryFields: SearchFieldConfig[];   // Fields to show when folded
  advancedFields?: SearchFieldConfig[]; // Additional fields to show when unfolded
  hasFoldButton?: boolean;              // Whether to allow folding/unfolding
  values: Record<string | number, string | number>;          // The current form state from parent
  defaultUnfold?: boolean;
  onChange: (name: string, value: string) => void; // Handler to update parent state
  onConfirm: () => void;                 // Search button click handler
  onCancel: () => void;
  isDisable?: boolean;
  disabled?: boolean;            // Reset button click handler
  form?: { parentMenuId?: string | number, parentMenu?: string | number, parentMenuTree?: string | number };
  setForm?: React.Dispatch<React.SetStateAction<any>>;
  field?: { options?: { id: string | number; label: string }[] };
  isFocus?: boolean
}

export default function SearchSectionSysMenu({
  primaryFields,
  advancedFields = [],
  hasFoldButton = false,
  values,
  defaultUnfold = false,
  onChange,
  onConfirm,
  onCancel,
  isDisable,
  form,
  setForm,

}: SearchSectionProps) {
  // The component manages its own folding state
  const [unfold, setUnfold] = useState(defaultUnfold);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  const renderTree = (node: any, isTopLevel = false) => (
    <TreeItem
      key={node.id}
      itemId={node.id.toString()}
      label={node.label}
      sx={{ color: selected === node.id.toString() ? "#777777" : "#929292", cursor: isTopLevel ? "default" : "pointer", }}
      onClick={(e) =>  {
        e.stopPropagation();
        if(isTopLevel) {
          toast.error('Please select child node')
        }  
      }}
    >
      {node.children?.map((child: any) => (
        <TreeItem
          key={child.id}
          itemId={child.id.toString()}
          label={child.label}
          sx={{ color: "#333", cursor: "pointer" }}
          onClick={() => handleClose()}
        ></TreeItem>
      )
      )}
    </TreeItem>
  );


  const findNodeById = (nodes: any[], id: string): any | null => {
    for (const node of nodes) {
      if (node.id.toString() === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };


  // Helper to render the correct input based on field type
  const renderField = (field: SearchFieldConfig) => {
    if (field.type === "select") {
      return (
        <Box sx={{ minWidth: 120, p: 0 }}>
          <InputLabel>
            {field.label}
            {field.required && <span style={{ color: "red" }}> *</span>}
          </InputLabel>
          <FormControl fullWidth disabled={isDisable}>
            {
              field.name === "parentMenuId" ? (
                <Select
                  value={form?.parentMenuId || ""}
                  onChange={(e) =>
                    setForm?.((prev: any) => ({ ...prev, parentMenuId: Number(e.target.value) }))
                  }
                >
                  {field.options?.map((opt) => (
                    <MenuItem value={opt.id} key={opt.id}>{opt.label}</MenuItem >
                  ))}
                </Select>
              ) : field.name === "parentMenuTree" ? (
                <>
                  {(() => {
                    // helper to find node by id
                    const findNodeById = (nodes: any[], id: string | null): any | null => {
                      for (const node of nodes) {
                        if (node.id.toString() === id) return node;
                        if (node.children) {
                          const found = findNodeById(node.children, id);
                          if (found) return found;
                        }
                      }
                      return null;
                    };

                    const parentNode = form?.parentMenuTree
                      ? findNodeById(field.options!, form.parentMenuTree.toString())
                      : null;

                    return (
                      <>
                        <TextField
                          value={parentNode?.label}
                          onClick={handleOpen}
                          placeholder="Select menu"
                          fullWidth
                          size="small"
                          // keep the field read-only so user can’t type arbitrary text
                          InputProps={{ readOnly: true }}
                          disabled={isDisable}
                        />
                        <Popover
                          open={Boolean(anchorEl)}
                          anchorEl={anchorEl}
                          onClose={handleClose}
                        >
                          <Box sx={{ height: '400px', overflowX: "hidden", overflowY: 'auto', padding: '5px' }}>
                            <SimpleTreeView
                              selectedItems={selected}
                              onSelectedItemsChange={(event, id) => {

                                // close only if leaf node
                                // const node = findNodeById(field.options!, id);
                                // console.log('node', node)
                                // if (!node?.children || node.children.length === 0) {
                                //   toast.error('please select child node')
                                // }

                                setSelected(id);

                                // update form with the id (value)
                                setForm?.((prev: any) => ({
                                  ...prev,
                                  parentMenuTree: id, // store the id
                                }));
                              }}
                              sx={{ minWidth: '300px' }}
                              expansionTrigger="iconContainer"
                            >
                              {field.options?.map((opt) => renderTree(opt))}
                            </SimpleTreeView>
                          </Box>
                        </Popover>
                      </>
                    );
                  })()}
                </>

              ) : (
                <Select
                  value={form?.parentMenu || ""}
                  onChange={(e) =>
                    setForm?.((prev: any) => ({ ...prev, parentMenu: Number(e.target.value) }))
                  }
                >
                  {field.options?.map((opt) => (
                    <MenuItem value={opt.id} key={opt.id}>{opt.label}</MenuItem >
                  ))}
                </Select>
              )
            }
          </FormControl>
        </Box>
      );
    }

    if (field.type === "dateRange") {
      return (
        <Box key={field.name} sx={{ width: '100%' }}>
          <DateRangePickerInput
            value={values[field.name] || ""}
            onChange={(val) => onChange(field.name, val)}
            labelText={field.label}
          // disabled={field.disabled || isDisable}
          />
        </Box>
      );
    }

    // Default to standard text and number input
    return (
      <Box>
        <InputLabel>{field.label} {field.required && <span style={{ color: "red" }}> *</span>}</InputLabel>
        <TextField
          type={field.type}
          key={field.name}
          size="small"
          // label={field.label}
          fullWidth
          disabled={field.disabled || isDisable}
          value={values[field.name] || ""}
          onChange={(e) => onChange(field.name, e.target.value)}
          focused={field.isFocus}
        />
      </Box>
    );
  };

  const allFields = [...primaryFields, ...advancedFields];
  const fieldsToRender = unfold ? allFields : primaryFields;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        bgcolor: "#F7F8FA",
        border: "1px solid #E1E4E8",
        borderRadius: 1,
      }}
    >
      {/* Dynamic Grid Layout */}
      <Box
        sx={{
          display: "grid",
          // If folded, put inputs and buttons on one line. If unfolded, use 3 columns.
          gridTemplateColumns: unfold
            ? "repeat(3, 1fr)"
            : `repeat(${primaryFields.length}, 1fr) auto`,
          gap: 2,
          alignItems: "center",
          mb: unfold ? 3 : 0,
        }}
      >
        {fieldsToRender.map(renderField)}

        {/* Action Buttons (Render inline if folded) */}
        {!unfold && (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap", // allows wrapping
              justifyContent: {
                xs: "flex-start",
                sm: "flex-end",
              },
            }}
          >
            <Button variant="contained" disabled={isDisable} onClick={onConfirm}>
              Confirm
            </Button>
            <Button variant="outlined" disabled={isDisable} onClick={onCancel}>
              Cancel
            </Button>
            {hasFoldButton && advancedFields.length > 0 && (
              <Button
                variant="text"
                onClick={() => setUnfold(true)}
                sx={{ display: "flex", gap: 0.5 }}
              >
                Unfold <ExpandMoreIcon sx={{ fontSize: 18 }} />
              </Button>
            )}
          </Box>
        )}
      </Box>

      {/* Action Buttons (Render below grid if unfolded) */}
      {unfold && (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap", // allows wrapping
            justifyContent: {
              xs: "flex-start",
              sm: "flex-end",
            },
          }}
        >
          <Button variant="contained" disabled={isDisable} onClick={onConfirm}>
            Confirm
          </Button>
          <Button variant="outlined" disabled={isDisable} onClick={onCancel}>
            Cancel
          </Button>
          {hasFoldButton && (
            <Button
              variant="text"
              onClick={() => setUnfold(false)}
              sx={{ display: "flex", gap: 0.5 }}
            >
              Fold <ExpandLessIcon sx={{ fontSize: 18 }} />
            </Button>
          )}
        </Box>
      )}
    </Paper>
  );
}