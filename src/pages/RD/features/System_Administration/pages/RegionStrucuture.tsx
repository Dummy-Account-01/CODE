import { useCallback, useEffect, useMemo, useState } from "react";
import { Box, Paper, Grid } from "@mui/material";
import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree";
import SearchSectionSysMenu, {
  type SearchFieldConfig,
} from "../components/SearchSectionSysMenu";
import {
  useGetDataQuery,
  useLazyGetDataQuery,
  useSendDataMutation,
} from "@/store/api/globalApi";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import ConfirmationModal from "@/components/ConfirmationModal";
import RegionStructureModifyModal from "../components/RegionStructureModifyModal";
import GlobalModal from "@/components/GlobalModal";
import CustomTable from "@/components/CustomTable";
import type { TableColumnConfig } from "@/types/types";

// ------------------------------------------ Main Component ------------------------------------------

const transformToTree = (data: any[]): TreeItem[] => {
  return data.map((item) => ({
    id: String(item.id), // convert number → string
    label: item.name || item.friendlyName || "Unnamed",
    children: item.children?.length ? transformToTree(item.children) : [],
  }));
};

interface RegionTable extends Record<string, unknown> {
  id: number;
  nodeId: string | number;
  nodeName: string;
  preParentName: string;
  subParentName: string;
  createdBy: string;
  creationTime: string;
}

const RegionModify_FIELDS: TableColumnConfig[] = [
  { id: "nodeId", label: "Node ID" },
  { id: "nodeName", label: "Node Name" },
  { id: "preParentName", label: "Previous parent node" },
  { id: "subParentName", label: "Subsequent parent node" },
  { id: "createdBy", label: "Operator" },
  { id: "creationTime", label: "Operation time" },
];

export default function RegionStructure() {
  const [active, setActive] = useState(true);
  const [parentID, setParentID] = useState(0);
  const [selectNode, setSelectedNode] = useState(0);
  const [isModalOpen, setisModalOpen] = useState(false);
  const [isopen, setisOpen] = useState(false);
  const [isDeleteModalOpen, setisDeleteModalOpen] = useState(false);
  const [BtnId, setBtnId] = useState("");
  const [page, setPage] = useState(0);
  const [disable, setDisable] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dndActive, setdndActive] = useState(false);
  // const [droppedId, setDroppedId] = useState();
  const [treeResetTrigger, setTreeResetTrigger] = useState(0);
  const [recordsData, setRecordsData] = useState<RegionTable[]>([]);
  const [sendData] = useSendDataMutation();
  const [fetchData] = useLazyGetDataQuery();
  const [isFocus, setIsFocus] = useState(false);
  const [resetFlag, setResetFlag] = useState(false);
  const [editableTreeData, setEditableTreeData] = useState<TreeItem[]>([]); 

  const location = useLocation();
  const id = location.state?.id || location.state || "";
  const layer = location.state?.layer ||  "";



  const RELATIVE_URL = "/business-unit/mgr/GetBuChildrenNodes";
  const { data, refetch } = useGetDataQuery({
    service: "portal-base",
    url: RELATIVE_URL,
    params: {
      id: id,
      includeChildren: true,
    },
    showToast: false,
  });

   useEffect(() => {
  if (data?.data) {
    const Tempdata = transformToTree(data.data);
    console.log('Tempdata', Tempdata)
    setEditableTreeData(Tempdata);
  }
}, [resetFlag])


  const displayedRows = useMemo(() => {
    return recordsData.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage,
    );
  }, [recordsData, page, rowsPerPage]);

  const treeData = useMemo(() => {
    return transformToTree(data?.data || []);
  }, [data, treeResetTrigger]);

  const RefetchGetBUChild = async (resetFlagg?:boolean) => {
    const url = "/business-unit/mgr/GetBuChildrenNodes";
    try {
      const res = await fetchData({
        service: "portal-base",
        url: url,
        params: {
          id: id,
          includeChildren: true,
        },
        showToast: false,
      }).unwrap();

      console.log("res GetBuChildrenNodes", res);
      if(resetFlagg){
      const Tempdata = transformToTree(res.data);
      console.log("Tempdata", Tempdata);
      setEditableTreeData(Tempdata);
      }
      if(parentID === 0){
        setParentID(res.data[0].parentId);
      }
    } catch (err) {
      console.log("err", err);
    }
  };

  const [form, setForm] = useState<Record<string, string>>({
    name: "",
    layer: "",
    creationTime: "",
    createdBy: "",
  });


  function getMessage(error: string): string {
  const index = error.indexOf(":");

  return index !== -1
    ? error.substring(index + 1).trim()
    : error;
}

  // --- Handlers ---
  const handleConfirm = async (droppedNodeId?: any) => {
    let url, payload;

    if (BtnId === "Add") {
      url = "/business-unit/mgr/AddBusinessUnitNode";
      payload = {
        name: form.name,
        parentId: selectNode === 0 ? id : selectNode ,
        layer: form.layer,
      };
    } else if (BtnId === "Edit") {
      url = "/business-unit/mgr/UpdateBusinessUnitNode";
      payload = {
        id: selectNode,
        name: form.name,
        parentId: parentID,
        layer: form.layer,
      };
    } else if (BtnId === "Delete") {
      url = `/business-unit/mgr/DeleteBusinessUnitNode?id=${selectNode}`;
      payload = {};
    } else if (BtnId === "Save") {
      url = `/region/mgr/modifyRegion`;
      payload = {
        nodeId: droppedNodeId?.nodeId.draggedNodeId[0].index,
        countryId: parentID + "",
        subParentId: droppedNodeId?.nodeId.targetNodeId.targetItem + "",
      };
    }
    try {
      const res = await sendData({
        service: "portal-base",
        url: url,
        method: "POST",
        body: payload,
        headers: {
          Authorization: "Bearer xyz",
          "x-session-buid": 5,
        },
        showToast: true,
      }).unwrap();

      console.log("handleConfirm", res);
      if (res.success) {
        setisDeleteModalOpen(false);
        setActive(true);
        setDisable(false);
        RefetchGetBUChild();
        toast.success(res.message);
      } else {   
        toast.error(getMessage(res.failMsg));
      }
    } catch (err) {
     alert(err)
    }
  };

  const handleReset = () => {
    setDisable(false);
    setActive(true);
    setForm({
      name: "",
      layer: "",
      creationTime: "",
      createdBy: "",
    });
  };

  const handleAddMenu = () => {
    setActive(false);
    setDisable(true);
    setBtnId("Add");
    setIsFocus((PRIMARY_SEARCH_FIELDS[0].isFocus = true));
    setForm((prev) => ({
      ...prev,
      name: "",
      layer: form.layer === "" ? layer + 1 : form.layer + 1,
    }));
  };

  const handleEditMenu = () => {
    setActive(false);
    setDisable(true);
    setBtnId("Edit");
    setIsFocus((PRIMARY_SEARCH_FIELDS[0].isFocus = true));
    setForm((prev) => ({
      ...prev,
      name: form.name,
    }));
  };

  const handleDeleteMenu = () => {
    setisDeleteModalOpen(true);
    setBtnId("Delete");
  };

  const handleModifyMenu = () => {
    setisModalOpen(true);
    RefetchGetBUChild();
    setdndActive(true);
    setBtnId("Save");
  };

  const handleHistory = async () => {
    const urlHis = `/region/mgr/regionModifyLogPage`;
    const payloadHis = {
      condition: {
        countryId: parentID,
      },
      pagination: {
        current: 1,
        pageSize: 10,
        total: 0,
      },
    };

    try {
      const res = await sendData({
        service: "portal-base",
        url: urlHis,
        method: "POST",
        body: payloadHis,
        headers: {
          Authorization: "Bearer xyz",
          "x-session-buid": 5,
        },
        showToast: true,
      }).unwrap();

      console.log("callback data", res);
      if (res.success) {
        setRecordsData(res?.data?.list || []);
        setisOpen(true);
      } else {
        toast.error(res.failMsg);
      }
    } catch (err) {
      toast.error(err);
    }
  };


  const handleBtnReset = async () => {
     setActive(true);
    setDisable(false);
    setResetFlag((prev) => !prev);
    RefetchGetBUChild(true);
    refetch();
  };


  const handleTreeSelect = useCallback(
    async (node: TreeItem) => {
      const url = "/business-unit/mgr/GetBusinessUnitNode";

      try {
        const res = await fetchData({
          service: "portal-base",
          url: url,
          params: {
            id: node.id,
            includeChildren: true,
          },
          showToast: false,
        }).unwrap();
        console.log("callback data", res);
        setForm((prev) => ({
          ...prev,
          name: res.data.name,
          layer: res.data.layer,
          creationTime: res.data.creationTime,
          createdBy: res.data.createdBy,
        }));
        setParentID(res.data.parentId);
        setSelectedNode(res.data.id);
      } catch (err) {
        console.error("error", err);
      }
    },
    [fetchData],
  );

  // --- Configurations for Lego Blocks ---
  const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
    { name: "name", label: "name", type: "text", isFocus: isFocus },
    { name: "layer", label: "layer", type: "text" },
    { name: "creationTime", label: "create time", type: "dateRange" },
    { name: "createdBy", label: "Create By", type: "text" },
  ];
  const ActiveFields: SearchFieldConfig[] = [
    { name: "name", label: "name", type: "text", isFocus: isFocus },
    { name: "layer", label: "layer", type: "text", disabled: true },
  ];

  const CTA_BUTTONS: CTAButtonConfig[] = [
    {
      label: "Add",
      variant: "contained",
      disabled: false,
      onClick: () => handleAddMenu(),
    },
    {
      label: "Edit",
      variant: "outlined",
      disabled: false,
      onClick: () => handleEditMenu(),
    },
    {
      label: "Delete",
      variant: "outlined",
      disabled: false,
      onClick: () => handleDeleteMenu(),
    },
    {
      label: "Modify",
      variant: "contained",
      disabled: false,
      onClick: () => handleModifyMenu(),
    },
    {
      label: "History",
      variant: "contained",
      disabled: false,
      onClick: () => handleHistory(),
    },
  ];
  return (
    <Grid container spacing={2}>
      {/* LEFT SIDEBAR */}
      <Grid size={{ xs: 12, md: 3, lg: 2.5 }}>
        <Paper
          elevation={0}
          sx={{
            height: "100%",
            p: 2,
            borderRadius: 1,
            background: "#fff",
            boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)",
          }}
        >
          <SidebarSearchTree
            data={treeData}
            isDisable={disable}
            selectedId={selectNode + ""}
            isActiveSearch={false}
            selectionMode="single"
            onSelect={(node) => handleTreeSelect(node)}
          />
        </Paper>
      </Grid>

      {/* RIGHT MAIN CONTENT */}
      <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
        <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)" }}>
          <Paper
            elevation={0}
            sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}
          >
            <Grid container direction="column" spacing={2}>
              {/* CTA Buttons */}
              <CTASection buttons={CTA_BUTTONS} />

              {/* Search Section */}
              <SearchSectionSysMenu
                primaryFields={active ? PRIMARY_SEARCH_FIELDS : ActiveFields}
                advancedFields={[]}
                hasFoldButton={false}
                values={form}
                onChange={(name, value) =>
                  setForm((prev) => ({ ...prev, [name]: value }))
                }
                onConfirm={handleConfirm}
                onCancel={handleBtnReset}
                defaultUnfold={true}
                isDisable={active}
                isFocus={isFocus}
              />
            </Grid>
          </Paper>
        </Box>
      </Grid>

      <ConfirmationModal
        open={isDeleteModalOpen}
        message="Are you sure you want to delete?"
        onClose={() => {
          setisDeleteModalOpen(false);
        }}
        onConfirm={() => handleConfirm()}
      />

      <RegionStructureModifyModal
        open={isModalOpen}
        menuTreeData={resetFlag ?  editableTreeData : treeData}
        onClose={() => {
          setisModalOpen(false);
        }}
        onReset={handleBtnReset}
        enableDnd={dndActive}
        onConfirm={(droppedNodeId) => {
          // setDroppedId(droppedNodeId);
          console.log("Save clicked! Dropped node ID:", droppedNodeId);
          handleConfirm(droppedNodeId);
        }}
      />

      <div>
        <GlobalModal
          open={isopen}
          title="History"
          onClose={() => setisOpen(false)}
          hideFooter={true}
        >
          <Box sx={{ p: 3 }}>
            <CustomTable
              columns={RegionModify_FIELDS}
              data={displayedRows}
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={recordsData.length}
              onPageChange={(newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setPage(0);
              }}
              getRowId={(row) => row.nodeId}
              expandable={false}
            />
          </Box>
        </GlobalModal>
      </div>
    </Grid>
  );
}
