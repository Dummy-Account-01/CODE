// src/layouts/AppLayout.tsx

import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { useAppSelector } from "@/store/hooks";

export default function AppLayout() {
  /* --- SHARED STATES --- */

  const menus = useAppSelector((state) => state.menu.items);
  // 1. Sidebar Collapse State
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try { return JSON.parse(localStorage.getItem("sidebar-collapsed") || "false"); } 
    catch { return false; }
  });

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(collapsed));
  }, [collapsed]);

  // 2. Open Category Group State
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const prevOpenGroupRef = useRef<string | null>(null);

  // 3. Header Breadcrumb Title State
  const [title, setTitle] = useState<string>(() => {
    return localStorage.getItem("header-title") || "Home";
  });

  useEffect(() => {
    localStorage.setItem("header-title", title);
  }, [title]);


  /* --- SHARED HANDLER --- */
  // Handles the smart collapse logic (remembering what folder was open)
  const toggleSidebar = () => {
    setCollapsed((prev) => {
      const next = !prev;
      if (next) {
        prevOpenGroupRef.current = openGroupId;
        setOpenGroupId(null);
      } else {
        if (prevOpenGroupRef.current) {
          setOpenGroupId(prevOpenGroupRef.current);
          prevOpenGroupRef.current = null;
        }
      }
      return next;
    });
  };
  console.log('menus', menus)
  /* --- RENDER --- */
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        openGroupId={openGroupId}
        setOpenGroupId={setOpenGroupId}
        setTitle={setTitle}
        data={menus}
      />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        
        <Header
          collapsed={collapsed}
          toggleSidebar={toggleSidebar}
          title={title}
          setTitle={setTitle}
        />

        {/* Dynamic Page Content */}
        <Box sx={{ flex: 1, p: 2, overflow: "auto", minWidth: 0 }}>
          <Outlet />
        </Box>

      </Box>
    </Box>
  );
}