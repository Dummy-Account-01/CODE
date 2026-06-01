// src/pages/RD_Pages/Customer_Management/DeleteAccount.tsx

import { useCallback, useMemo, useState } from "react";
import { Box, Paper, Grid } from "@mui/material";
import toast from "react-hot-toast";

import CTASection, { type CTAButtonConfig } from "@/components/CTASection";
import SidebarSearchTree, { type TreeItem } from "@/components/SideSearchtree";
import SearchSectionSysMenu, { type SearchFieldConfig } from "../components/SearchSectionSysMenu";
import { useGetDataQuery, useLazyGetDataQuery, useSendDataMutation } from "@/store/api/globalApi";
import ConfirmationModal from "@/components/ConfirmationModal";
import MenuTree from "../components/MenuTree";


const transformToTree = (data: any[]): TreeItem[] => {
  return data.map((item) => {
    const childMenus = item.childMenuDTOList?.length
      ? transformToTree(item.childMenuDTOList)
      : [];

    const buttonNodes = item.buttonDTOList?.length
      ? item.buttonDTOList.map((btn: any) => ({
        id: `${item.menuId}-btn-${btn.buttonId}`,
        label: btn.buttonName,
        type: "button",
        buttonId: btn.buttonId,
        children: [],
      }))
      : [];

    return {
      id: String(item.menuId),
      label: item.menuName,
      type: "menu",
      menuRoute: item.menuRoute,
      children: [...childMenus, ...buttonNodes],
    };
  });
};


// ------------------------------------------ Main Component ------------------------------------------
export default function SystemMenu() {

  // State for Table Data
  const [active, setActive] = useState(true);
  const [selectedType, setSelectedType] = useState<"parentMenu" | "childMenu" | "button" | null>(null);
  const [fetchData] = useLazyGetDataQuery();
  const [sendData] = useSendDataMutation();
  const [refreshKey, setRefreshKey] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // const [parentID, setParentID] = useState(0);
  const [BtnId, setBtnId] = useState("");
  const [disable, setDisable] = useState(false)
  // const location = useLocation();
  // const id = location.state?.id || location.state || "";
  const [form, setForm] = useState<Record<string | number, string | number>>({
    menuName: "",
    menuRoute: "",
    parentMenu: "",
    buttonName: ""
  });


  const username = localStorage.getItem("userName")


  const handleReset = () => {
    // setForm({
    //   menuName: "",
    //   menuRoute: "",
    //   parentMenu: "",
    //   buttonName: "",
    //   buttonCode: "",
    //   parentMenuTree: "",
    //   parentMenuId: "",
    // });
    setDisable(false);
    setActive(true);
  };

  const handleAddMenu = () => {
    setSelectedType("childMenu")
    setActive(false);
    setBtnId("addMenu");
    setDisable(true);
    setForm({
      menuName: "",
      menuRoute: "",
      menuId: "",
      parentMenu: "",
      parentMenuId: ""
    });
  }

  const handleAddButton = () => {
    setSelectedType("button")
    setActive(false);
    setDisable(true);
    setBtnId("addButton");
    setForm({
      menuId: "",
      buttonName: "",
      buttonCode: "",
      parentMenu: "",
      parentMenuId: "",
      parentMenuTree: ""
    });
  }

  const handleEditButton = () => {
    if (!form.menuId) {
      toast.error("please select the node")
      setDisable(false);
    } else {
      setBtnId("edit");
      setActive(false);
      setDisable(true);
      setForm({
        menuName: form.menuName,
        menuRoute: form.menuRoute,
        buttonName: form.buttonName,
        buttonCode: form.buttonCode,
        parentMenu: form.parentMenuId,
        menuId: form.buttonName ? form.menuId : form.menuId,
        parentMenuId: form.parentMenuId,
        buttonId: form.buttonId
      });
    }
  }


    const openModel = () => {
      setIsDeleteModalOpen(true);
      setBtnId("delete")
    }



    const RELATIVE_URL = "/user/menuManage/getAllMenusByRoles?showAll=true";


    const { data, refetch } = useGetDataQuery({
      service: 'b2b-user',
      url: RELATIVE_URL,
      showToast: false,
    });

    const treeData = useMemo(() => {
      return transformToTree(data?.data || []);
    }, [data]);

    const getParentMenuData = useMemo(() => {
      if (!data?.data) return [];
      return transformToTree(data.data).map((item: any) => ({
        label: item.label,
        id: item.id,
      }));
    }, [data]);

    const ParentMenuTree = useMemo(() => {
      if (!data?.data) return [];
      return data.data.map((item: any) => ({
        id: item.menuId,
        label: item.menuName,
        children: item.childMenuDTOList?.map((child: any) => ({
          id: child.menuId,
          label: child.menuName,
          children: child.buttonDTOList?.map((btn: any) => ({
            id: btn.buttonId,
            label: btn.buttonName,
          })),
        })),
      }));
    }, [data]);

    // console.log(data)

    const handleTreeSelect = useCallback(
      async (node: TreeItem) => {
        try {
          if (node.type === "button" && node.buttonId) {
            // Button node → call button API
            const res = await fetchData({
              service: "b2b-user",
              url: `/user/menuManage/getButtonById?buttonId=${node.buttonId}`,
            }).unwrap();

            console.log("button data", res.data);

            setForm(() => {
              const updated = {
                buttonId: res.data.buttonId,
                buttonName: res.data.buttonName,
                buttonCode: res.data.buttonCode,
                menuId: res.data.menuId,
                parentMenuTree: res.data.menuId,
                deleteStatus: res.data.deleteStatus
              }
              console.log("Updated button details:", updated); // log here
              return updated;
            })

            setSelectedType("button");
            setActive(true);
          } else {
            // Menu node → call menu API
            const res = await fetchData({
              service: "b2b-user",
              url: `/user/menuManage/getMenuById?menuId=${node.id}`,
            }).unwrap();

            // console.log("menu data", res.data);

            if (res.data.parentMenuId) {
              // console.log("child menu data", res.data);
              // Child menu
              setForm(() => {
                const updatedChildMenu = {
                  menuName: res.data.menuName ?? res.data.menuName ?? "",
                  menuRoute: res.data.menuRoute ?? "",
                  parentMenu: String(res.data.parentMenuId),
                  parentMenuId: res.data.parentMenuId,
                  menuId: res.data.menuId,
                  deleteStatus: res.data.deleteStatus
                }
                // console.log("Updated updatedChildMenu:", updatedChildMenu);
                return updatedChildMenu
              });
              setSelectedType("childMenu");
              setActive(true);
            } else {
              // console.log("menu data", res.data);
              // Parent menu
              setForm(() => {
                const updatedParentMenu = {
                  menuName: res.data.menuName ?? res.data.mName ?? "",
                  menuRoute: res.data.menuRoute ?? "",
                  menuId: res.data.menuId ?? null,
                  deleteStatus: res.data.deleteStatus,
                  parentMenuId: res.data.parentMenuId,
                }
                // console.log("Updated updatedParentMenu:", updatedParentMenu);
                return updatedParentMenu
              });
              setSelectedType("parentMenu");
              setActive(true);
            }
          }
        } catch (err) {
          console.error("error", err);
        }
      },
      [fetchData]
    );


    // useEffect(() => {
    //   console.log("Form updated:", form.menuId, form.parentMenuId);
    // }, [form]);


    const handleConfirm = async () => {

      // console.log("menu id", form.menuId)
      // console.log("parent menu id", form.parentMenuId)

      setRefreshKey((prev) => prev + 1);

      setIsDeleteModalOpen(false);

      let url, payload;

      if (BtnId === "addMenu") {
        switch (true) {
          case !form.menuName:
            toast.error("menu is missing");
            return;

          case !form.menuRoute:
            toast.error("menu route is missing");
            return;
        }
        url = "/user/menuManage/addMenu";
        payload = {
          menuName: form.menuName,
          menuUrl: form.menuRoute,
          menuDesc: "",
          parentMenuId: form.parentMenu,
          deleteStatus: form.deleteStatus,
          menuRoute: form.menuRoute,
          menuId: form.menuId,
          mName: form.menuName,
          createdBy: "",
        };
        // console.log("submited data", payload)
        handleReset();
      } else if (BtnId === "addButton") {
        switch (true) {
          case !form.buttonName:
            toast.error("Button Name is missing");
            return;

          case !form.buttonCode:
            toast.error("Button Code is missing");
            return;
        }
        url = "/user/menuManage/addButton";
        payload = {
          menuId: form.parentMenuTree,
          buttonName: form.buttonName,
          buttonCode: form.buttonCode,
          createdBy: username
        };
        // console.log("add button payload", payload)
        handleReset();
      } else if (BtnId === "edit") {
        if (form.buttonName) {
          url = `/user/menuManage/updateButton/${form.buttonId}`;
          payload = {
            menuId: form.parentMenuTree,
            buttonName: form.buttonName,
            buttonCode: form.buttonCode,
            modifiedBy: username,
          }
          // console.log("uploaded button data", payload)
          // console.log("url", url)
        } else {
          url = `/user/menuManage/updateMenu/${form.menuId}`;
          payload = {
            menuName: form.menuName,
            menuUrl: form.menuRoute,
            menuDesc: "",
            parentMenuId: form.parentMenu,
            menuRoute: form.menuRoute,
            mName: "",
            modifiedBy: username,
            menuId: form.menuId
          }
          console.log("uploaded data", payload)
          // console.log("url", url)
        }
      } else if (BtnId === "delete") {
        if (form.buttonName) {
          url = `/user/menuManage/updateButton/${form.buttonId}`;
          payload = {
            menuId: form.menuId,
            buttonId: form.buttonId,
            deleteStatus: 1
          }
          handleReset();
          // console.log(url)
          // console.log("delete button data", payload)
        } else {
          url = `/user/menuManage/updateMenu/${form.menuId}`;
          payload = {
            menuId: form.menuId,
            deleteStatus: 1
          }
          handleReset();
        }
      }

      try {
        const res = await sendData({
          service: 'b2b-user',
          url: url,
          method: "POST",
          body: payload,
          headers: {
            "Content-Type": "application/json",
          },
          showToast: true,
        }).unwrap();

        // console.log("url", url)

        // console.log("callback data", res);
        refetch()
        if (res.success) {
          toast.success(res.message);
          setDisable(false);
        } else {
          toast.error(res.failMsg);
        }
      } catch (err) {
        console.error("error", err);
      }
    };


    // --- Configurations for Lego Blocks ---
    const PRIMARY_SEARCH_FIELDS: SearchFieldConfig[] = [
      { name: "menuName", label: "Menu Name", type: "text" },
      { name: "menuRoute", label: "Menu Route", type: "text" },
    ];

    const ParentMenuFields: SearchFieldConfig[] = [
      { name: "menuName", label: "Menu Name", type: "text" },
      { name: "menuRoute", label: "Menu Route", type: "text" },
      // { name: "parentMenu", label: "Parent Menu id", type: "text" },
      // { name: "menuId", label: "MenuId", type: "text" },
    ];

    const ChildMenuFields: SearchFieldConfig[] = [
      { name: "menuName", label: "Menu Name", type: "text", required: true },
      { name: "menuRoute", label: "Menu Route", type: "text", required: true },
      // { name: "parentMenu", label: "Parent Menu id", type: "text" },
      // { name: "parentMenu", label: "MenuId", type: "text" },
      { name: "parentMenu", label: "Parent Menu", type: "select", options: getParentMenuData },
    ];


    const AddButtonField: SearchFieldConfig[] = [
      { name: "buttonName", label: "Button Name", type: "text", required: true },
      { name: "buttonCode", label: "Code", type: "text", required: true },
      // { name: "menuId", label: "Parent Menu Id", type: "text" },
      // { name: "parentMenuTree", label: "MenuId", type: "text" },
      { name: "parentMenuTree", label: "Parent Menu", type: "select", options: ParentMenuTree },
      // { name: "buttonId", label: "buttonId", type: "text" },
    ];


    const CTA_BUTTONS: CTAButtonConfig[] = [
      {
        label: "Add Menu",
        variant: "contained",
        disabled: false,
        onClick: () => handleAddMenu(),
      },
      {
        label: "Add Button",
        variant: "contained",
        disabled: false,
        onClick: () => handleAddButton()
      },
      {
        label: "Edit",
        variant: "outlined",
        disabled: false,
        onClick: () => handleEditButton()
      },
      {
        label: "Delete",
        variant: "outlined",
        disabled: false,
        onClick: () => openModel()
      },
    ];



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
            <MenuTree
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
          <Box sx={{ boxShadow: "0 0 10px rgba(0, 21, 41, 0.08)", position: 'sticky', top: 0, }}>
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
                    selectedType === "parentMenu"
                      ? ParentMenuFields
                      : selectedType === "childMenu"
                        ? ChildMenuFields
                        : selectedType === "button"
                          ? AddButtonField
                          : PRIMARY_SEARCH_FIELDS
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
                />

              </Grid>

              <ConfirmationModal
                open={isDeleteModalOpen}
                onClose={() => {
                  setIsDeleteModalOpen(false);
                }}
                onConfirm={handleConfirm}
                message="Are you sure ?">
              </ConfirmationModal>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    );
  }