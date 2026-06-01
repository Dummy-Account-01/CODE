import { useMemo } from "react";

export type ApiNode = {
  id: number;
  name: string;
  children?: ApiNode[];
};

export type TreeItem = {
  id: string;
  label: string;
  children?: TreeItem[];
};

export const useTreeData = (data: ApiNode[]) => {
const mapToTreeItems = (items: ApiNode[]): TreeItem[] => {
  return items
    .filter(item => item && item.id && item.name) // ✅ guard
    .map((item) => ({
      id: String(item.id),
      label: item.name,
      children:
        item.children && item.children.length > 0
          ? mapToTreeItems(item.children)
          : undefined,
    }));
};

  const treeData = useMemo(() => {
    if (!data || data.length === 0) return [];
    return mapToTreeItems(data);
  }, [data]);

  return treeData;
};