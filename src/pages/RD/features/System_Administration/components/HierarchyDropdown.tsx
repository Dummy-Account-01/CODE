import { useState } from "react";
import {
  Box,
  TextField,
  Popover,
  Checkbox,
  Typography,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

type HierarchyNode = {
  id: string;
  name: string;
  children?: HierarchyNode[];
};

interface HierarchyDropdownProps {
  value: { id: string; label: string }[];
  onChange: (val: { id: string; label: string }[]) => void;
  data: HierarchyNode[];
}

export default function HierarchyDropdown({
  value,
  onChange,
  data,
}: HierarchyDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [openNodes, setOpenNodes] = useState<string[]>([]);

  // const toggleSelect = (id: string, name: string) => {
  //   if (value.includes(id)) {
  //     onChange(value.filter((v) => v !== id));
  //   } else {
  //     onChange([...value, id]);
  //   }
  // };

  const toggleSelect = (node: HierarchyNode) => {
  // Single select: always set value to the clicked node id
  onChange([{ id: node.id, label: node.name }]);
};

  const toggleExpand = (id: string) => {
    setOpenNodes((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const findNodeById = (
    nodes: HierarchyNode[],
    id: string,
  ): HierarchyNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };


  const renderNode = (node: HierarchyNode, level = 0): React.ReactNode => {
    const isOpen = openNodes.includes(node.id);

    return (
      <Box key={node.id} sx={{ pl: level * 2 }}>
        <Box display="flex" alignItems="center">
          {/* Expand Icon */}
          {node.children && node.children.length > 0 && (
            <IconButton size="small" onClick={() => toggleExpand(node.id)}>
              {isOpen ? (
                <ExpandMoreIcon fontSize="small" />
              ) : (
                <ChevronRightIcon fontSize="small" />
              )}
            </IconButton>
          )}

          {/* Checkbox */}
          <Checkbox
            size="small"
            checked={value.some((v) => v.id === node.id)}
            onChange={() => toggleSelect(node)}
          />

          {/* Label */}
          <Typography variant="body2">{node.name}</Typography>
        </Box>

        {/* Children */}
        {isOpen && node.children?.map((child) => renderNode(child, level + 1))}
      </Box>
    );
  };

  return (
    <>
      {/* Input Field */}
      <TextField
        fullWidth
        size="small"
        placeholder="Please select"
        // value={value.length ? findNodeById(data, value[0])?.name || "" : ""}
        value={value.length ? findNodeById(data, value[0].id)?.name || "" : ""}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        InputProps={{ readOnly: true }}
      />

      {/* Dropdown */}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Box sx={{ maxHeight: 400, overflow: "auto", p: 1.5, width: 320 }}>
          {data.map((node) => renderNode(node))}
        </Box>
      </Popover>
    </>
  );
}
