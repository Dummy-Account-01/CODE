// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useCallback, useMemo, useState } from "react";
import { Box, Paper, Grid, } from "@mui/material";
// import InfoIcon from "@mui/icons-material/Info";    

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree";
import SearchSectionSysMenu, { type SearchFieldConfig } from "../components/SearchSectionSysMenu";
import { useGetDataQuery, useLazyGetDataQuery, useSendDataMutation } from "@/store/api/globalApi";
import toast from "react-hot-toast";
import ConfirmationModal from "@/components/ConfirmationModal";
import { selectType } from "@/utils/const";
import PortalMenuTree from "../components/PortalMenuTree";



const transformToTree = (data: any): TreeItem[] => {
  const normalize = Array.isArray(data) ? data : [data]; // wrap single object in array

  return normalize.map((item) => {
    const childMenus = item.children?.length
      ? transformToTree(item.children)
      : [];

    return {
      id: String(item.id),
      label: item.name,
      type: item.type,
      children: childMenus,
      url: item.url,
      code: item.code,
    };
  });
};



// ------------------------------------------ Main Component ------------------------------------------
export default function PortalMenu() {
  // State for Table Data
  const [fetchData] = useLazyGetDataQuery();
  const [selectedType, setSelectedType] = useState<"PrimaryField" | "ActiveFields" | "EditFields" | null>(null);
  const [active, setActive] = useState(true);
  const [BtnId, setBtnId] = useState("");
  const [sendData] = useSendDataMutation();
  const [refreshKey, setRefreshKey] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [disable, setDisable] = useState(false)
  const [isFocus, setIsFocus] = useState(false)
  // State for Search Form (Using the strictly typed strings we fixed earlier!)

  const [form, setForm] = useState<Record<string, string | number>>({
    name: "",
    url: "",
    code: "",
    parentMenuId: "",
    sort: "",
    parentMenu: "",
    parentId: "",
    id: ""
  });




  const RELATIVE_URL = "/access/mgr/GetAllResources";

  const { data, refetch } = useGetDataQuery({
    service: 'portal-user',
    url: RELATIVE_URL,
    showToast: true,
  });


  const treeData = useMemo(() => {
    return transformToTree(data?.data || []);
  }, [data]);


  function flattenTree(node: any) {
    const currentEntry = { id: node.id, label: node.name };

    const childEntries = (node.children || []).flatMap((child: any) =>
      flattenTree(child)
    );

    return [currentEntry, ...childEntries];
  }

  const getParentMenuData = (data?.data || []).flatMap((item: any) =>
    flattenTree(item)
  );




  // --- Configurations for Lego Blocks ---
  const PrimaryField: SearchFieldConfig[] = [
    { name: "name", label: "Menu Name", type: "text", isFocus: isFocus },
    { name: "url", label: "Menu Url", type: "text" },
    { name: "code", label: "Code", type: "text" },
    // { name: "parentMenuId", label: "Type", type: "select", options: selectType },
    { name: "sort", label: "Sort", type: "number" },
    // { name: "parentId", label: "id", type: "text" },
  ];

  const ActiveFields: SearchFieldConfig[] = [
    { name: "name", label: "Menu Name", type: "text", isFocus: isFocus, required: true },
    { name: "url", label: "Menu Url", type: "text", required: true },
    { name: "code", label: "Code", type: "text", required: true },
    { name: "parentMenu", label: "Parent Menu", type: "select", options: getParentMenuData },
    { name: "parentMenuId", label: "Type", type: "select", options: selectType, required: true },
    { name: "sort", label: "Sort", type: "number", required: true },
    // { name: "parentMenu", label: "id", type: "text" },
  ];


  const EditFields: SearchFieldConfig[] = [
    { name: "name", label: "Menu Name", type: "text", isFocus: isFocus, required: true },
    { name: "url", label: "Menu Url", type: "text", required: true },
    { name: "code", label: "Code", type: "text", required: true },
    // { name: "parentMenu", label: "Parent Menu", type: "select", options: getParentMenuData },
    { name: "parentMenuId", label: "Type", type: "select", options: selectType, required: true },
    { name: "sort", label: "Sort", type: "number", required: true },
    // { name: "parentMenu", label: "id", type: "text" },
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
      variant: "contained",
      disabled: false,
      onClick: () => handleEdit()
    },
    {
      label: "Delete",
      variant: "outlined",
      disabled: false,
      onClick: () => openPopUp()
    },
  ];



  const handleTreeSelect = useCallback(
    async (node: TreeItem) => {
      setSelectedType("PrimaryField");
      const url = `/access/mgr/GetResourceDetail?id=${node.id}`;

      try {
        const res = await fetchData({
          service: 'portal-user',
          url: url,
          showToast: false,
        }).unwrap();

        // console.log("callback data", res.data.id);
        // setParentID(res.parentId)
        setActive(true);
        setForm(() => {
          const updated = {
            id: res.data.id,
            name: res.data.name,
            url: res.data.url,
            code: res.data.code,
            parentMenuId: res.data.type === "1" ? 1 : 2,
            sort: res.data.sort,
            // defaultValue: res.data.isDefault,
            parentMenu: res.data.parentMenu,
            parentId: res.data.parentId

          };
          // console.log("Updated parentId:", updated); // log here
          return updated;
        });
      } catch (err) {
        console.error("error", err);
      }
    },
    [fetchData],
  );


  const handleReset = () => {
    setDisable(false);
    setSelectedType("PrimaryField");
    setActive(true);
    setForm({
      name: "",
      url: "",
      code: "",
      sort: "",
      parentMenuId: ":",
      parentMenu: "",
      parentId: "",
      id: ""
    });
  };

  const handleAddMenu = () => {
    setActive(false);
    setBtnId("add");
    setDisable(true);
    setIsFocus(PrimaryField[0].isFocus = true);
    setSelectedType("ActiveFields");
    setForm({
      name: "",
      url: "",
      code: "",
      // sort: "",
      id: "",
      // parentMenuId: "",
      // parentMenu: "",
      // parentId: ""
    });
  }


  const openPopUp = () => {
    // setActive(false);
    setIsDeleteModalOpen(true)
    setBtnId("delete")
  }

  const handleEdit = () => {
    if (!form.id) {
      toast.error("please select the node")
      setDisable(false);
    } else {
      setIsFocus(PrimaryField[0].isFocus = true);
      setActive(false);
      setBtnId("edit");
      setDisable(true);
      setSelectedType("EditFields");
      setForm({
        name: form.name,
        url: form.url,
        code: form.code,
        sort: form.sort,
        id: form.id,
        parentMenuId: form.parentMenuId,
        parentMenu: form.parentMenu,
        parentId: form.id
      });
    }
  }



  const handleConfirm = async () => {

    if (!form.name) {
      toast.error("Please insert menu name");
      return; // stop execution
    } else if (!form.url) {
      toast.error("Please insert menu url");
      return;
    } else if (!form.code) {
      toast.error("Please insert code");
      return;
    } else if (!form.parentMenuId) {
      toast.error("Please insert menu type");
      return;
    } else if (!form.sort) {
      toast.error("Please insert menu sort");
      return;
    }

    setRefreshKey((prev) => prev + 1);

    let url, payload;

    if (BtnId === "add") {
      if (isNaN(Number(form.sort))) {
        toast.error("Enter sort in numbers only");
        return;
      }
      url = "/access/mgr/AddResource";
      payload = {
        name: form.name,
        type: Number(form.parentMenuId),
        parentId: form.parentMenu ?? 0,
        code: form.code,
        url: form.url,
        sort: form.sort,
        isDefault: form.defaultValue
      };
      // console.log(payload)
      // setRefreshKey((prev) => prev + 1);
    } else if (BtnId === "edit") {
       if (isNaN(Number(form.sort))) {
        toast.error("Enter sort in numbers only");
        return;
      }
      url = "/access/mgr/UpdateResource";
      payload = {
        id: form.id,
        name: form.name,
        url: form.url,
        code: form.code,
        type: Number(form.parentMenuId),
        sort: form.sort,
        parentMenu: form.parentId,
        isDefault: form.defaultValue
      };
      // console.log("Selected node:", node);
      // console.log(payload)
      setRefreshKey((prev) => prev + 1);
    } else if (BtnId === "delete") {
      url = `/access/mgr/DeleteResource?id=${form.id}`;
      // console.log("deleted node:", node);
      setRefreshKey((prev) => prev + 1);
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (BtnId === "add") {
      headers["x-session-adminid"] = "zhengkun";
    }

    try {
      const res = await sendData({
        service: 'portal-user',
        url: url,
        method: "POST",
        body: payload,
        headers,
        showToast: true,
      }).unwrap();

      refetch();
      // console.log("callback data", res);
      if (res.success) {
        toast.success(res.message);
        setIsDeleteModalOpen(false)
        setDisable(false);
      } else {
        toast.error(res.failMsg);
      }
    } catch (err) {
      console.error("error", err);
    }
  };



  return (
    <Grid container spacing={2}>
      {/* LEFT SIDEBAR */}
      <Grid size={{ xs: 12, md: 3, lg: 3 }} >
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
          <PortalMenuTree
            key={refreshKey}
            data={treeData}
            isActiveSearch={false}
            selectionMode="single"
            isDisable={disable}
            onSelect={(node) => handleTreeSelect(node)} />
        </Paper>
      </Grid>

      {/* RIGHT MAIN CONTENT */}
      <Grid size={{ xs: 12, md: 9, lg: 9 }}>
        <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)", position: 'sticky', top: 0 }}>
          <Paper
            elevation={0}
            sx={{ borderRadius: 1, p: 3.5, background: "#fff" }}
          >
            <Grid container direction="column" spacing={2}>
              {/* CTA Buttons */}
              <CTASection buttons={CTA_BUTTONS} />

              {/* Search Section */}
              <SearchSectionSysMenu
                primaryFields={
                  selectedType === "PrimaryField"
                    ? PrimaryField
                    : selectedType === "ActiveFields"
                      ? ActiveFields
                      : selectedType === "EditFields"
                        ? EditFields
                        : PrimaryField
                }
                advancedFields={[]}
                hasFoldButton={false}
                values={form}
                onChange={(name, value) =>
                  setForm((prev) => ({ ...prev, [name]: value }))
                }
                onConfirm={handleConfirm}
                onCancel={handleReset}
                defaultUnfold={true}
                isDisable={active}
                form={form}
                setForm={setForm}
                isFocus={isFocus}
              />

              <ConfirmationModal
                open={isDeleteModalOpen}
                onClose={() => {
                  setIsDeleteModalOpen(false);
                }}
                onConfirm={handleConfirm}
                message="Are you sure ?">
              </ConfirmationModal>
            </Grid>
          </Paper>
        </Box>
      </Grid>
    </Grid >
  );
}