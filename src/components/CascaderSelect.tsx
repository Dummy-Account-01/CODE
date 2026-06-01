// src/components/CascaderSelect.tsx
import { useState, useCallback, useMemo } from 'react';
import {
  Select,
  MenuItem,
  Typography,
  Popover,
  Box,
  IconButton,
  Breadcrumbs,
} from '@mui/material';
import { ExpandMore, ArrowBack, NavigateNext } from '@mui/icons-material';

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

interface CascaderSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: TreeNode[];
  showAllOption?: boolean;      
  allOptionLabel?: string; 
}

export default function CascaderSelect({ 
  label, 
  value, 
  onChange, 
  options, 
  showAllOption = false, 
  allOptionLabel = "All" 
}: CascaderSelectProps) {

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [open, setOpen] = useState(false);
  // Stack of levels: each level is an array of TreeNode
  const [levelStack, setLevelStack] = useState<TreeNode[][]>([options]);
  // Current path (for breadcrumbs) – store the nodes selected at each level
  const [currentPath, setCurrentPath] = useState<TreeNode[]>([]);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
    // Reset to root level when opening
    setLevelStack([options]);
    setCurrentPath([]);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // Navigate to children of a node
  const handleNodeClick = (node: TreeNode) => {
    if (node.children && node.children.length > 0) {
      // Push children as new level
      setLevelStack((prev) => [...prev, node.children!]);
      setCurrentPath((prev) => [...prev, node]);
    } else {
      // Leaf node – select and close
      onChange(node.id);
      handleClose();
    }
  };

  // Go back one level
  const handleBack = () => {
    if (levelStack.length > 1) {
      setLevelStack((prev) => prev.slice(0, -1));
      setCurrentPath((prev) => prev.slice(0, -1));
    }
  };

   // Get the current level's nodes, optionally prepend "All"
  const currentNodes = levelStack[levelStack.length - 1];
  const displayNodes = useMemo(() => {
    if (!showAllOption) return currentNodes;
    // Show "All" only if we are inside a sub-level (i.e., not root)
    if (levelStack.length > 1) {
      const parentNode = currentPath[currentPath.length - 1];
      if (parentNode) {
        const allOption: TreeNode = {
          id: `all_${parentNode.id}`,   // e.g., all_province_123
          label: allOptionLabel,
        };
        return [allOption, ...currentNodes];
      }
    }
    return currentNodes;
  }, [currentNodes, showAllOption, levelStack.length, currentPath, allOptionLabel]);

  // Find the label of the selected value for display
  const selectedLabel = useCallback(() => {
    // Handle "All" selection (ids like "all_province_123")
    if (value.startsWith("all_")) {
      const provinceId = value.replace("all_", "");
      const findProvinceLabel = (nodes: TreeNode[], targetId: string): string => {
        for (const node of nodes) {
          if (node.id === targetId) return node.label;
          if (node.children) {
            const found = findProvinceLabel(node.children, targetId);
            if (found) return found;
          }
        }
        return "";
      };
      const provinceLabel = findProvinceLabel(options, provinceId);
      return provinceLabel ? `${provinceLabel} - All` : label;
    }
    // Normal city / province selection
    const findLabel = (nodes: TreeNode[]): string => {
      for (const node of nodes) {
        if (node.id === value) return node.label;
        if (node.children) {
          const found = findLabel(node.children);
          if (found) return found;
        }
      }
      return "";
    };
    const foundLabel = findLabel(options);
    return foundLabel || label;
  }, [value, options, label]);

  return (
    <>
      <Select
        fullWidth
        size="small"
        displayEmpty
        value={value}
        renderValue={() => selectedLabel()}
        onClick={handleOpen}
        onClose={handleClose}
        open={false}
        IconComponent={ExpandMore}
      />
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        PaperProps={{
          sx: { width: anchorEl?.clientWidth, maxHeight: 300, display: 'flex', flexDirection: 'column' },
        }}
      >
        {/* Breadcrumb / navigation header */}
        {currentPath.length > 0 && (
          <Box sx={{ p: 1, borderBottom: '1px solid #e0e0e0', display: 'flex', alignItems: 'center' }}>
            <IconButton size="small" onClick={handleBack} sx={{ mr: 1 }}>
              <ArrowBack fontSize="small" />
            </IconButton>
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} aria-label="breadcrumb">
              {currentPath.map((node, idx) => (
                <Typography key={node.id} variant="body2" color={idx === currentPath.length - 1 ? 'text.primary' : 'text.secondary'}>
                  {node.label}
                </Typography>
              ))}
            </Breadcrumbs>
          </Box>
        )}
        {/* Menu items for current level */}
        <Box sx={{ overflowY: 'auto', flex: 1 }}>
          {displayNodes.map((node) => (
            <MenuItem
              key={node.id}
              onClick={() => handleNodeClick(node)}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="body2">{node.label}</Typography>
              {node.children && node.children.length > 0 && <NavigateNext fontSize="small" color="action" />}
            </MenuItem>
          ))}
          {/* {currentNodes.length === 0 && (
            <Typography variant="body2" sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
              No options
            </Typography>
          )} */}
        </Box>
      </Popover>
    </>
  );
}