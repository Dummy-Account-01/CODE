// src/pages/RD/features/System_Administration/components/AttributeConfig.tsx

import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree"; 
// Import your global ConfirmationModal component
import ConfirmationModal from "@/components/ConfirmationModal";

// Initial data moved outside to act as the default state
const INITIAL_TREE_DATA: TreeItem[] = [
  {
    id: "attr_ezviz",
    label: "EZVIZ",
    children: [
      { id: "sub_ezviz_1", label: "Smart Cameras" },
      { id: "sub_ezviz_2", label: "Security Kits" },
    ],
  },
  {
    id: "attr_prama",
    label: "Pramaaaaa",
    children: [{ id: "sub_prama_1", label: "Prama Sub-Category 1" }],
  },
  {
    id: "attr_hikvision",
    label: "Hikvision",
    children: [
      { id: "sub_hik_1", label: "Access Control" },
      { id: "sub_hik_2", label: "Video Intercom" },
    ],
  },
  {
    id: "attr_111",
    label: "111",
    children: [],
  },
];

export default function AttributeConfig() {
  // --- State Management ---
  const [treeData, setTreeData] = useState<TreeItem[]>(INITIAL_TREE_DATA);
  const [selectedNode, setSelectedNode] = useState<TreeItem | null>(null);

  // Add/Edit Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");
  const [attributeInputValue, setAttributeInputValue] = useState("");

  // New State for Delete Confirmation Modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // --- Handlers for Add/Edit Dialog ---

  const handleOpenDialog = (mode: "add" | "edit") => {
    setDialogMode(mode);
    if (mode === "edit" && selectedNode) {
      setAttributeInputValue(selectedNode.label);
    } else {
      setAttributeInputValue(""); // Reset for 'add'
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setAttributeInputValue("");
  };

  const handleSaveAttribute = () => {
    if (!attributeInputValue.trim()) return;

    if (dialogMode === "add") {
      const newNode: TreeItem = {
        id: `attr_${Date.now()}`, // Temporary ID generator for frontend
        label: attributeInputValue.trim(),
        children: [],
      };

      if (selectedNode) {
        // Add as a child to the selected node
        const addNodeRecursive = (nodes: TreeItem[]): TreeItem[] => {
          return nodes.map((node) => {
            if (node.id === selectedNode.id) {
              return {
                ...node,
                children: node.children ? [...node.children, newNode] : [newNode],
              };
            }
            if (node.children) {
              return { ...node, children: addNodeRecursive(node.children) };
            }
            return node;
          });
        };
        setTreeData(addNodeRecursive(treeData));
      } else {
        // Add at the root level if no node is selected
        setTreeData([...treeData, newNode]);
      }
    } else if (dialogMode === "edit" && selectedNode) {
      // Update the label of the selected node
      const editNodeRecursive = (nodes: TreeItem[]): TreeItem[] => {
        return nodes.map((node) => {
          if (node.id === selectedNode.id) {
            return { ...node, label: attributeInputValue.trim() };
          }
          if (node.children) {
            return { ...node, children: editNodeRecursive(node.children) };
          }
          return node;
        });
      };
      
      const updatedTree = editNodeRecursive(treeData);
      setTreeData(updatedTree);
      
      // Update the selectedNode state so the right-pane reflects the change instantly
      setSelectedNode({ ...selectedNode, label: attributeInputValue.trim() });
    }

    handleCloseDialog();
  };


  // --- Handlers for Delete Confirmation Modal ---

  const handleOpenDeleteModal = () => {
    if (!selectedNode) return;
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!selectedNode) return;

    const deleteNodeRecursive = (nodes: TreeItem[]): TreeItem[] => {
      return nodes
        .filter((node) => node.id !== selectedNode.id) // Remove the node
        .map((node) => {
          if (node.children) {
            return { ...node, children: deleteNodeRecursive(node.children) };
          }
          return node;
        });
    };

    setTreeData(deleteNodeRecursive(treeData));
    setSelectedNode(null); // Clear selection after delete
    handleCloseDeleteModal(); // Close the modal
  };

  return (
    <Box sx={{ display: "flex", p: 3 }}>
      {/* LEFT PANE: Recursive Tree */}
      <Paper 
        elevation={0} 
        sx={{ 
          width: 300,
          flexShrink: 0, 
          bgcolor: "transparent",
          border: "1px solid #e0e0e0",
          p: 2,
          pr: 3,
        }}
      >
        <SidebarSearchTree
          data={treeData}
            isActiveSearch={false}
            showExpandCollapse={false}
            selectionMode="single"
            selectedId={selectedNode?.id}
            onSelect={(item) => setSelectedNode(item)}
        />
        {/* Helper button to clear selection and add at root */}
        {selectedNode && (
             <Button size="small" sx={{mt: 2, textTransform: 'none'}} onClick={() => setSelectedNode(null)}>
                 Clear Selection
             </Button>
        )}
      </Paper>

      {/* RIGHT PANE: Details & Actions */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", pl: 4 }}> 
        {/* Action Buttons */}
        <Box sx={{ display: "flex", gap: 1.5, mb: 4 }}>
          <Button
            variant="contained"
            disableElevation
            onClick={() => handleOpenDialog("add")}
            sx={{ textTransform: "none", px: 4 }}
          >
            Add
          </Button>
          <Button
            variant="outlined"
            disabled={!selectedNode}
            onClick={() => handleOpenDialog("edit")}
            sx={{
              textTransform: "none",
              color: "#555",
              borderColor: "#d9d9d9",
              bgcolor: !selectedNode ? "#f9f9f9" : "transparent",
            }}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            disabled={!selectedNode}
            onClick={handleOpenDeleteModal} // Updated to open the Modal
            sx={{
              textTransform: "none",
              color: "#ff4d4f", 
              borderColor: "#ffccc7",
              bgcolor: !selectedNode ? "#f9f9f9" : "transparent",
              "&:hover": {
                bgcolor: "rgba(255, 77, 79, 0.05)",
                borderColor: "#ff4d4f",
              },
            }}
          >
            Delete
          </Button>
        </Box>

        {selectedNode ? (
          <Paper 
            variant="outlined" 
            sx={{ p: 4, borderRadius: 2, borderColor: "#e0e0e0", bgcolor: "#fff" }}
          >
            <Typography sx={{ fontSize: "1.05rem", fontWeight: 600, color: "#333", mb: 2 }}>
              Attribute Information
            </Typography>
            <Divider sx={{ mb: 4 }} />

            {/* Dynamic Details Grid */}
            <Box sx={{ display: "flex", flexWrap: "wrap", rowGap: 4, columnGap: 4 }}>
              <Box sx={{ flex: "1 1 40%", minWidth: 250 }}>
                <Typography sx={{ color: "#777", fontSize: "0.9rem", mb: 0.5 }}>Attribute ID</Typography>
                <Typography sx={{ color: "#333", fontSize: "1rem", fontWeight: 500 }}>
                  {selectedNode.id}
                </Typography>
              </Box>

              <Box sx={{ flex: "1 1 40%", minWidth: 250 }}>
                <Typography sx={{ color: "#777", fontSize: "0.9rem", mb: 0.5 }}>Attribute Name</Typography>
                <Typography sx={{ color: "#333", fontSize: "1rem", fontWeight: 500 }}>
                  {selectedNode.label}
                </Typography>
              </Box>

              <Box sx={{ flex: "1 1 40%", minWidth: 250 }}>
                <Typography sx={{ color: "#777", fontSize: "0.9rem", mb: 0.5 }}>Last Edit by</Typography>
                <Typography sx={{ color: "#333", fontSize: "1rem", fontWeight: 500 }}>
                  _Super Admin_
                </Typography>
              </Box>
            </Box>
          </Paper>
        ) : (
          <Box 
            sx={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              height: 250, 
              bgcolor: "#fafafa", 
              borderRadius: 2, 
              border: "1px dashed #d9d9d9",
            }}
          >
            <Typography sx={{ color: "#999", fontSize: "0.95rem" }}>
              Select an attribute from the tree to view or edit details.
            </Typography>
          </Box>
        )}
      </Box>

      {/* --- Dialog for Add/Edit --- */}
      <Dialog open={isDialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600, color: '#333' }}>
          {dialogMode === "add" ? "Add Attribute" : "Edit Attribute"}
        </DialogTitle>
        <DialogContent dividers>
            {dialogMode === 'add' && selectedNode && (
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Adding as a child to: <strong>{selectedNode.label}</strong>
                </Typography>
            )}
          <TextField
            autoFocus
            margin="dense"
            label="Attribute Name"
            type="text"
            fullWidth
            variant="outlined"
            value={attributeInputValue}
            onChange={(e) => setAttributeInputValue(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={handleCloseDialog} sx={{ color: '#666', textTransform: 'none' }}>
            Cancel
          </Button>
          <Button 
            onClick={handleSaveAttribute} 
            variant="contained" 
            disableElevation
            disabled={!attributeInputValue.trim()}
            sx={{ textTransform: 'none' }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* --- Global Delete Confirmation Modal --- */}
      <ConfirmationModal
        open={isDeleteModalOpen}
        // Dynamically insert the label of the selected node
        message={`Are you sure you want to delete "${selectedNode?.label}" and all its children?`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseDeleteModal}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </Box>
  );
}