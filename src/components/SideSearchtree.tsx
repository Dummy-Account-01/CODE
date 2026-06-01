// SideSearchTree.tsx
import React, { useState, useMemo } from "react";
import {
  Box,
  TextField,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  InputAdornment,
  Checkbox,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';

export type TreeItem = {
  id: string;
  label: string;
  type?: string | number | "menu" | "button" | "submenu";
  buttonId?: number;
  children?: TreeItem[];
  menuId?: string;
  url?: string;
  code?: string;
  menuRoute?:string
};

export type SelectionMode = 'none' | 'single' | 'multiple';

type Props = {
  data: TreeItem[];
  isActiveSearch?: boolean;
  selectionMode?: SelectionMode;
  // For single selection mode
  selectedId?: string | null;
  onSelect?: (item: TreeItem) => void;
  // For multiple selection mode
  checkedIds?: string[];
  onCheck?: (newCheckedIds: string[]) => void;
  // Common props
  showExpandCollapse?: boolean;
  isDisable?: boolean;
  renderLabel?:(item: TreeItem, level: number) => string;
};

// Helper function to get all descendant IDs of a node
const getAllChildIds = (item: TreeItem): string[] => {
  let ids = [item.id];
  if (item.children) {
    for (const child of item.children) {
      ids = ids.concat(getAllChildIds(child));
    }
  }
  return ids;
};

// Helper function to check if a parent node should be partially or fully checked
const getCheckState = (
  item: TreeItem,
  checkedIdsSet: Set<string>
): 'checked' | 'partial' | 'unchecked' => {
  if (!item.children || item.children.length === 0) {
    return checkedIdsSet.has(item.id) ? 'checked' : 'unchecked';
  }

  let allChecked = true;
  let someChecked = false;

  for (const child of item.children) {
    const childState = getCheckState(child, checkedIdsSet);
    if (childState === 'checked') {
      someChecked = true;
    } else if (childState === 'partial') {
      allChecked = false;
      someChecked = true;
    } else {
      allChecked = false;
    }
  }

  if (allChecked) return 'checked';
  if (someChecked) return 'partial';
  return 'unchecked';
};

export default function SidebarSearchTree({
  data,
  isActiveSearch = true,
  selectionMode = 'none',
  selectedId = null,
  onSelect,
  checkedIds = [],
  onCheck,
  showExpandCollapse = false,
  isDisable,
  renderLabel
}: Props) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(null);

  // Use either controlled or internal selectedId
  const effectiveSelectedId = selectionMode === 'single'
    ? (selectedId !== undefined ? selectedId : localSelectedId)
    : null;

  const checkedIdsSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  // Expand all nodes
  const handleExpandAll = () => {
    const newOpenState: Record<string, boolean> = {};
    const expandAllRecursive = (items: TreeItem[]) => {
      items.forEach(item => {
        if (item.children) {
          newOpenState[item.id] = true;
          expandAllRecursive(item.children);
        }
      });
    };
    expandAllRecursive(data);
    setOpen(newOpenState);
  };

  // Collapse all nodes
  const handleCollapseAll = () => {
    setOpen({});
  };

  React.useEffect(() => {
    if (search.trim() !== "") {
      handleExpandAll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const toggle = (id: string) => {
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter tree by search
  const filteredData = useMemo(() => {
    if (!search) return data;

    const filterTree = (items: TreeItem[]): TreeItem[] => {
      return items
        .map((item) => {
          const children = item.children ? filterTree(item.children) : [];
          if (
            item.label.toLowerCase().includes(search.toLowerCase()) ||
            children.length
          ) {
            return { ...item, children };
          }
          return null;
        })
        .filter(Boolean) as TreeItem[];
    };

    return filterTree(data);
  }, [search, data]);

  // Handle cascading logic for multiple selection
  const handleCheck = (item: TreeItem, checked: boolean) => {
    if (!onCheck) return;

    const childIds = getAllChildIds(item);
    const newCheckedIdsSet = new Set(checkedIdsSet);

    if (checked) {
      childIds.forEach(id => newCheckedIdsSet.add(id));
    } else {
      childIds.forEach(id => newCheckedIdsSet.delete(id));

      const uncheckAncestors = (items: TreeItem[]) => {
        for (const currentItem of items) {
          if (getAllChildIds(currentItem).includes(item.id)) {
            newCheckedIdsSet.delete(currentItem.id);
            if (currentItem.children) {
              uncheckAncestors(currentItem.children);
            }
          }
        }
      };
      uncheckAncestors(data);
    }

    onCheck(Array.from(newCheckedIdsSet));
  };

  
  const renderItems = (items: TreeItem[], level = 0) =>
    items.map((item) => {
      const isOpen = open[item.id];
      const hasChildren = !!item.children && item.children.length > 0;
      const checkState = getCheckState(item, checkedIdsSet);
      const isSelected = selectionMode === 'single' && effectiveSelectedId === item.id;



      return (
        <React.Fragment key={item.id}>
          <ListItemButton
            selected={isSelected}
            disabled={isDisable}
            onClick={() => {
              // if (hasChildren) {
              //   toggle(item.id);
              // }
              if (selectionMode === 'single') {
                setLocalSelectedId(item.id);
                if (onSelect) onSelect(item);
              }
            }}
            sx={{
              pl: 2 + level * 2,
              py: 0.6,
              fontSize: 13,
              position: 'relative',
    
              // Style adjustments when the item is active/selected
              '&.Mui-selected': {
                backgroundColor: 'rgba(25, 118, 210, 0.08)', // Soft primary theme blue color
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.12)',
                },
                // Makes the text bold when active
                '& .MuiListItemText-primary': {
                  fontWeight: 600,
                  color: '#1976d2',
                },
              },
            }}
          >
            {hasChildren ? (
              <Box
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onClick={(e: any) => {
                  e.stopPropagation();
                  toggle(item.id)
                }}
              >

                {isOpen ? (
                  <ExpandMoreIcon fontSize="small" sx={{ color: "#666" }} />
                ) : (
                  <ChevronRightIcon fontSize="small" sx={{ color: "#666" }} />
                )}
              </Box>
            ) : (
              <Box sx={{ width: 24 }} />
            )}

            {selectionMode === 'multiple' && level !== 0 && (
              <Checkbox
                size="small"
                checked={checkState === 'checked'}
                indeterminate={checkState === 'partial'}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => handleCheck(item, e.target.checked)}
                sx={{ padding: "4px 8px" }}
              />
            )}

            <ListItemText
              primary={renderLabel ? renderLabel(item, level) : item.label}
              primaryTypographyProps={{ fontSize: 13, color: "#333" }}
              sx={{ m: 0, wordBreak: "break-word" }}
            />
          </ListItemButton>

          {hasChildren && (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              {renderItems(item.children!, level + 1)}
            </Collapse>
          )}
        </React.Fragment>
      );
    });

  return (
    <Box sx={{ width: "100%", maxWidth: "100%" }}>
      {showExpandCollapse && (
        <Box sx={{ display: "flex", gap: 1, mb: 1.5 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<AddCircleOutlineIcon />}
            onClick={handleExpandAll}
            sx={{ color: "#666", borderColor: "#e0e0e0", textTransform: "none" }}
          >
            Expand All
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<RemoveCircleOutlineIcon />}
            onClick={handleCollapseAll}
            sx={{ color: "#666", borderColor: "#e0e0e0", textTransform: "none" }}
          >
            Collapse All
          </Button>
        </Box>
      )}

      {isActiveSearch && (
        <TextField
          fullWidth
          size="small"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 1 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      )}

      <List dense disablePadding>
        {renderItems(filteredData)}
      </List>
    </Box>
  );
}