// SideSearchTree.tsx
import { useState, useMemo } from "react";
import {
  Box,
  List,
} from "@mui/material";
import { SimpleTreeView } from "@mui/x-tree-view";
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import type { Props, TreeItems } from "@/types/types";



// Helper function to get all descendant IDs of a node
const getAllChildIds = (item: TreeItems): string[] => {
  let ids = [item.id];
  if (item.children) {
    for (const child of item.children) {
      ids = ids.concat(getAllChildIds(child));
    }
  }
  return ids;
};



export default function MenuTree({ data, onSelect, isDisable }: Props) {
  const [search] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Filter tree by search
  const filteredData = useMemo(() => {
    if (!search) return data;

    const filterTree = (items: TreeItems[]): TreeItems[] =>
      items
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
        .filter(Boolean) as TreeItems[];

    return filterTree(data);
  }, [search, data]);

  // Recursive renderer
  const renderTree = (item: any, level: number = 0, isDisable : boolean = false) => {
    // Add prefix only for level 0 (first/top level)
    const prefix =
      level === 0
        ? item.menuRoute?.toLowerCase().includes("srd")
          ? "[SRD] "
          : "[RD] "
        : "";

    // console.log(item)
    return (
      <TreeItem
        key={item.id}
        itemId={item.id.toString()}
        disabled={isDisable}
        label={
          <>
            {prefix && (
              <span style={{ fontWeight: "500", marginRight: 4 }}>
                {prefix}
              </span>
            )}
            {item.label}
          </>
        }
      >
        {item.children?.map((child: any) => renderTree(child, level + 1, isDisable))}
      </TreeItem>
    );
  };



  return (
    <Box sx={{ width: "100%", maxWidth: "100%" }}>
      <List dense disablePadding>
        <SimpleTreeView
          expansionTrigger="iconContainer"
          selectedItems={selectedId}
          onSelectedItemsChange={(event, id) => {
            setSelectedId(id);
            if (id && onSelect) {
              // lookup node if needed
              const findNodeById = (nodes: TreeItems[], nodeId: string): TreeItems | null => {
                for (const node of nodes) {
                  if (node.id.toString() === nodeId) return node;
                  if (node.children) {
                    const found = findNodeById(node.children, nodeId);
                    if (found) return found;
                  }
                }
                return null;
              };
              const node = findNodeById(filteredData, id);
              if (node) onSelect(node);
            }
          }}
        >
          {filteredData.map((item) => renderTree(item, 0, isDisable))}
        </SimpleTreeView>
      </List>
    </Box>
  );
}