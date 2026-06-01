// src/components/CheckboxTree.tsx

import React, { useState, useMemo } from "react";
import { Box, List, ListItem, Checkbox, Typography, IconButton, Collapse } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

// UPDATED PROPS: We now pass back the entirely new array instead of just an ID
interface CheckboxTreeProps {
  data: TreeNode[];
  checked: string[];
  onCheckChange: (newChecked: string[]) => void; 
}

// ----------------------------------------------------------------------
// Sub-Component: Individual Tree Node
// ----------------------------------------------------------------------
interface TreeItemProps {
  node: TreeNode;
  stateMap: Record<string, { isChecked: boolean; isIndeterminate: boolean }>;
  onToggle: (node: TreeNode) => void;
}

const TreeItem = ({ node, stateMap, onToggle }: TreeItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  // Retrieve the pre-calculated state for this specific node
  const nodeState = stateMap[node.id] || { isChecked: false, isIndeterminate: false };

  return (
    <Box>
      <ListItem sx={{ py: 0, px: 1, display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: 24, display: 'flex', justifyContent: 'center' }}>
          {hasChildren && (
            <IconButton size="small" onClick={() => setExpanded(!expanded)} sx={{ p: 0.5 }}>
              {expanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
            </IconButton>
          )}
        </Box>
        <Checkbox
          size="small"
          checked={nodeState.isChecked}
          indeterminate={nodeState.isIndeterminate}
          onChange={() => onToggle(node)}
          sx={{ 
            py: 0.5, 
            color: '#ccc',
          }}
        />
        <Typography sx={{ fontSize: '0.9rem', color: '#333' }}>{node.label}</Typography>
      </ListItem>
      
      {hasChildren && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 4 }}>
            {node.children!.map((child) => (
              <TreeItem key={child.id} node={child} stateMap={stateMap} onToggle={onToggle} />
            ))}
          </List>
        </Collapse>
      )}
    </Box>
  );
};

// ----------------------------------------------------------------------
// Main Exported Component
// ----------------------------------------------------------------------
export default function CheckboxTree({ data, checked, onCheckChange }: CheckboxTreeProps) {
  
  // 1. Build lookup maps for rapid traversal (Who is the parent? Who are the children?)
  const { parentMap, nodeMap, descendantsMap } = useMemo(() => {
    const pMap: Record<string, string | null> = {};
    const nMap: Record<string, TreeNode> = {};
    const dMap: Record<string, string[]> = {};

    const collectDescendants = (node: TreeNode): string[] => {
      const desc = node.children ? node.children.flatMap(child => [child.id, ...collectDescendants(child)]) : [];
      dMap[node.id] = desc;
      return desc;
    };

    const traverse = (nodes: TreeNode[], parentId: string | null) => {
      nodes.forEach(n => {
        pMap[n.id] = parentId;
        nMap[nMap[n.id] ? "duplicate" : n.id] = n; // safety for duplicates if any
        nMap[n.id] = n;
        if (n.children) traverse(n.children, n.id);
      });
    };
    traverse(data, null);
    data.forEach(node => collectDescendants(node)); 

    return { parentMap: pMap, nodeMap: nMap, descendantsMap: dMap };
  }, [data]);

  // 2. Evaluate the visual state (Checked, Unchecked, or Indeterminate) for every node
  const stateMap = useMemo(() => {
    const map: Record<string, { isChecked: boolean; isIndeterminate: boolean }> = {};
    
    const evaluate = (node: TreeNode) => {
      if (!node.children || node.children.length === 0) {
        const isChecked = checked.includes(node.id);
        map[node.id] = { isChecked, isIndeterminate: false };
        return map[node.id];
      }
      
      let checkedCount = 0;
      let indetCount = 0;
      node.children.forEach(c => {
        const childState = evaluate(c);
        if (childState.isChecked) checkedCount++;
        if (childState.isIndeterminate) indetCount++;
      });
      
      const isChecked = checkedCount === node.children.length && checkedCount > 0;
      const isIndeterminate = (checkedCount > 0 && checkedCount < node.children.length) || indetCount > 0;
      
      map[node.id] = { isChecked, isIndeterminate };
      return map[node.id];
    };
    
    data.forEach(evaluate);
    return map;
  }, [data, checked]);

  // --- 🌟 THE FIX: Refs to prevent Stale Closures ---
  // We store the rapidly changing arrays in refs so the callback can always read 
  // the newest data without forcing React.memo to re-render the entire tree.
  const latestChecked = React.useRef(checked);
  const latestStateMap = React.useRef(stateMap);

  React.useEffect(() => {
    latestChecked.current = checked;
  }, [checked]);

  React.useEffect(() => {
    latestStateMap.current = stateMap;
  }, [stateMap]);

  // 3. Central handler for all cascading logic
  // Wrapped in useCallback so the function reference never changes for the child components
  const handleNodeToggle = React.useCallback((node: TreeNode) => {
    const currentState = latestStateMap.current[node.id];
    const newChecked = new Set(latestChecked.current); // Always reads the absolute latest array

    if (currentState.isChecked || currentState.isIndeterminate) {
      // Remove node and all its descendants
      const descendants = descendantsMap[node.id];
      newChecked.delete(node.id);
      descendants.forEach(id => newChecked.delete(id));

      // Ancestors can no longer be "fully checked" if a child was removed
      let currId = parentMap[node.id];
      while (currId) {
        newChecked.delete(currId);
        currId = parentMap[currId];
      }
    } else {
      // Add node and all its descendants
      newChecked.add(node.id);
      const descendants = descendantsMap[node.id];
      descendants.forEach(id => newChecked.add(id));

      // Check ancestors: If ALL children of an ancestor are now checked, check the ancestor
      let currId = parentMap[node.id];
      while (currId) {
        const parentNode = nodeMap[currId];
        const allChecked = parentNode.children!.every(c => newChecked.has(c.id));
        if (allChecked) {
          newChecked.add(currId);
        } else {
          break; 
        }
        currId = parentMap[currId];
      }
    }

    // Fire the new array back to the parent page
    onCheckChange(Array.from(newChecked));
  }, [descendantsMap, parentMap, nodeMap, onCheckChange]);

  return (
    <List disablePadding>
      {data.map((node) => (
        <TreeItem key={node.id} node={node} stateMap={stateMap} onToggle={handleNodeToggle} />
      ))}
    </List>
  );
}