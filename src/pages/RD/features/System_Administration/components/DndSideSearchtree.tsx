// DndTreeWhite.tsx
import React, { useEffect, useState } from "react";
import {
  StaticTreeDataProvider,
  Tree,
  UncontrolledTreeEnvironment,
  TreeItem,
} from "react-complex-tree";
import "react-complex-tree/lib/style.css";

export type MyTreeItem = {
  id: string;
  label: string;
  children?: MyTreeItem[];
  parent?: string | null;
};

type DropInfo = {
  draggedNodeId: string;
  targetNodeId: string | null;
  oldParentId: string | null;
};

const convertToTreeData = (items: MyTreeItem[]): Record<string, TreeItem> => {
  const result: Record<string, TreeItem> = {};

  const traverse = (item: MyTreeItem, parent?: string) => {
    result[item.id] = {
      index: item.id,
      title: item.label,
      children: item.children?.map((c) => c.id) || [],
      parent: parent || "root",
      isFolder: item.children && item.children.length > 0,
    };

    item.children?.forEach((child) => traverse(child, item.id));
  };

  items.forEach((item) => traverse(item));
  return result;
};

export default function DndTreeWhite({
  data,
  onNodeDrop,
}: {
  data: MyTreeItem[];
  onNodeDrop?: (info: DropInfo) => void;
}) {
  const [treeData, setTreeData] = useState<Record<string, TreeItem>>({});
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [droppedIds, setDroppedIds] = useState<Set<string>>(new Set());
  const [treeKey, setTreeKey] = useState(0);

  useEffect(() => {
    const flatData = convertToTreeData(data);
    // console.log("Dnd tree received data", data);

    const updatedTreeData: Record<string, TreeItem> = {
      root: {
        index: "root",
        title: "Root",
        children: data.map((item) => item.id),
        parent: null,
        isFolder: true,
      },
      ...flatData,
    };

    setTreeData(updatedTreeData);
    setTreeKey((prev) => prev + 1);
  }, [data]);

  const handleDrop = ({
    sourceItem,
    destinationItem,
  }: {
    sourceItem: TreeItem;
    destinationItem: TreeItem;
  }) => {
    if (!destinationItem || !sourceItem) return;

    const draggedId = sourceItem.index;

    const oldParentId = treeData[draggedId]?.parent || "root";
    const newParentId = destinationItem.index;

    if (oldParentId === newParentId) return;

    const oldParent = treeData[oldParentId];
    const newParent = treeData[newParentId];

    const newOldParentChildren =
      oldParent?.children?.filter((id) => id !== draggedId) || [];

    const newNewParentChildren = [...(newParent?.children || []), draggedId];

    const updatedTree = {
      ...treeData,
      [oldParentId]: {
        ...oldParent,
        children: newOldParentChildren,
      },
      [newParentId]: {
        ...newParent,
        children: newNewParentChildren,
      },
      [draggedId]: {
        ...treeData[draggedId],
        parent: newParentId,
      },
    };

    setTreeData(updatedTree);

    setDroppedIds(new Set([draggedId, newParentId]));
    setExpandedIds((prev) => new Set(prev).add(newParentId));

    // ✅ FIXED: proper payload
    onNodeDrop?.({
      draggedNodeId: sourceItem,
      targetNodeId: destinationItem,
      oldParentId,
    });
  };

  const dataProvider = React.useMemo(
    () =>
      new StaticTreeDataProvider(treeData, (item) => ({
        ...item,
        index: item.index,
      })),
    [treeData],
  );

  return (
    <>
      <style>{`
        :root {
          --rct-color-tree-bg: none;
          --rct-color-tree-focus-outline: none;
          --rct-color-focustree-item-selected-bg: #d6ebff;
          --rct-color-focustree-item-focused-border:#d6ebff;
          --rct-color-focustree-item-draggingover-bg: #8fb2ef;
          --rct-color-focustree-item-draggingover-font: #fffff;
          --rct-color-focustree-item-dropped-font: #ff0000;
          --rct-color-focustree-item-draggingover-color: #ffffff;
          --rct-color-search-highlight-bg: #7821e2;
          --rct-color-drag-between-line-bg: #57acf6;
          --rct-color-arrow: #fffff;
          --rct-item-height: 30px;
        }
        /* NEW: CSS class for dropped node */
        .dropped {
          color: red !important;
        }
      `}</style>
      <UncontrolledTreeEnvironment
        dataProvider={dataProvider}
        key={treeKey}
        getItemTitle={(item) => item.title}
        viewState={{
          expandedItems: Array.from(expandedIds),
          selectedItems: [],
        }}
        canDragAndDrop={true}
        canReorderItems={true}
        canDropOnFolder={true}
        onSelectItems={(selectedIds) => {
          const id = selectedIds[0];
          if (id && treeData[id]) {
            // console.log("Selected node:", treeData[id]);
          }
        }}
        onDrop={(item, target) => {
          // console.log("Dragged:", item);
          // console.log("Dropped on:", target);

          handleDrop({
            sourceItem: item,
            destinationItem: target,
          });
        }}
      >
        <Tree
          treeId="tree-2"
          rootItem="root"
          treeLabel="Tree Example"
          treeItemRenderer={(props) => (
            <div
              className={droppedIds.has(props.item.index) ? "dropped" : ""}
              style={{
                padding: "2px 4px",
                borderRadius: 4,
                backgroundColor: "white",
                width: "100%",
                cursor: "pointer",
              }}
            >
              {props.item.title}
            </div>
          )}
        />
      </UncontrolledTreeEnvironment>
    </>
  );
}
