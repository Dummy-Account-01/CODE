// src/layouts/components/Sidebar.tsx

import React, { useEffect, useMemo } from "react";
import { NavLink } from "react-router-dom";
import {
  Box,
  Paper,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";

import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// import RD_SideBarCategories from "@/assets/AP-RD-sidebar-categories.json";
// import SRD_SideBarCategories from "@/assets/AP-SRD-sidebar-categories.json";
import pramaFavicon from "/Prama-India-Favicon.png";
import pramaLogo from "@/assets/images/Prama-Logo.png";
import type { MenuItem } from '@/types/auth';

// Icons
import icon1 from '@/assets/icons/side-bar-icons/icon1.svg?react';
import icon2 from '@/assets/icons/side-bar-icons/icon2.svg?react';
import icon3 from '@/assets/icons/side-bar-icons/icon3.svg?react';
import icon4 from '@/assets/icons/side-bar-icons/icon4.svg?react';
import icon5 from '@/assets/icons/side-bar-icons/icon5.svg?react';
import icon6 from '@/assets/icons/side-bar-icons/icon6.svg?react';
import icon7 from '@/assets/icons/side-bar-icons/icon7.svg?react';
import icon8 from '@/assets/icons/side-bar-icons/icon8.svg?react';
import icon9 from '@/assets/icons/side-bar-icons/icon9.svg?react';
import icon10 from '@/assets/icons/side-bar-icons/icon10.svg?react';
import icon11 from '@/assets/icons/side-bar-icons/icon11.svg?react';
import icon12 from '@/assets/icons/side-bar-icons/icon12.svg?react';
import icon13 from '@/assets/icons/side-bar-icons/icon13.svg?react';
import icon14 from '@/assets/icons/side-bar-icons/icon14.svg?react';
import icon15 from '@/assets/icons/side-bar-icons/icon15.svg?react';

/* --- TYPES & MAPS --- */
type SidebarItem = { id: number; label: string; icon?: string; path?: string; children?: SidebarItem[]; };
type Mode = "RD" | "SRD";

const ICON_COMP_MAP: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9, icon10, icon11, icon12, icon13, icon14, icon15
};

const getIcon = (key?: string, size = 16) => {
  if (!key) return null;
  const Comp = ICON_COMP_MAP[key];
  return Comp ? <Comp width={size} height={size} style={{ display: "block" }} /> : null;
};

const SIDEBAR_EXPANDED_WIDTH = 260;
const SIDEBAR_COLLAPSED_WIDTH = 80;

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  openGroupId: string | null;
  setOpenGroupId: React.Dispatch<React.SetStateAction<string | null>>;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  data: MenuItem[];
}

export default function Sidebar({ collapsed, setCollapsed, openGroupId, setOpenGroupId, setTitle , data}: SidebarProps) {
  // Mode State (Only Sidebar needs this)
  const [mode, setMode] = React.useState<Mode>(() => {
    return localStorage.getItem("app-mode") === "SRD" ? "SRD" : "RD";
  });

  useEffect(() => {
    localStorage.setItem("app-mode", mode);
  }, [mode]);

 const { rdSidebarItems, srdSidebarItems } = useMemo(() => {
  const rd: SidebarItem[] = [];
  const srd: SidebarItem[] = [];

  data.forEach((menu, index) => {
    const item: SidebarItem = {
      id: menu.menuId,
      label: menu.menuName,
      path: menu.menuRoute || "/",
      icon: `icon${(index % 15) + 1}`,
      children: menu.childMenuDTOList?.map((child, cIndex) => ({
        id: child.menuId,
        label: child.menuName,
        path: child.menuRoute || "/",
        icon: `icon${(cIndex % 15) + 1}`,
      })),
    };

    if (menu.menuRoute?.startsWith("/srd/")) {
      srd.push(item);
    } else {
      rd.push(item);
    }
  });

  return { rdSidebarItems: rd, srdSidebarItems: srd };
}, [data]);

const sidebarItems = mode === "RD" ? rdSidebarItems : srdSidebarItems;

  // const sidebarItems = useMemo<SidebarItem[]>(
  //   () => mode === "RD" ? (RD_SideBarCategories as SidebarItem[]) : (SRD_SideBarCategories as SidebarItem[]),
  //   [mode]
  // );

//   const sidebarItems: SidebarItem[] = useMemo(() => {
//   return data.map((menu,index) => ({
//     id: menu.menuId,
//     label: menu.menuName,
//     path: menu.menuRoute || "/", 
//     icon: `icon${(index % 15) + 1}`,
//     children: menu.childMenuDTOList?.map((child) => ({
//       id: child.menuId,
//       label: child.menuName,
//       path: child.menuRoute || "/",
//       icon: `icon${(index % 15) + 1}`,
//     })),
//   }));
// }, [data]);

  const toggleGroup = (id: string) => setOpenGroupId((prev) => (prev === id ? null : id));
  const formatTitle = (...parts: string[]) => parts.join("\u00A0\u00A0\u00A0/\u00A0\u00A0\u00A0");

  return (
    <Paper
      square
      sx={{
        width: collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_EXPANDED_WIDTH,
        bgcolor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        transition: "width 150ms cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* LOGO */}
      <Box sx={{ py: 1.5, px: collapsed ? 2.5 : 3, display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#ffffff" }}>
        <Box component="img" src={collapsed ? pramaFavicon : pramaLogo} alt="Prama" sx={{ height: 40, width: collapsed ? 40 : 'auto' }} />
      </Box>

      {/* RD / SRD TOGGLE */}
      <Box sx={{ px: collapsed ? 0 : 1, py: collapsed ? 0 : 1.5, display: "flex", justifyContent: "center" }}>
        <Box sx={{ display: "flex", bgcolor: "#ffffff", borderRadius: collapsed ? 0 : 5, overflow: "hidden", width: 90, height: collapsed ? 35 : 25 }}>
          {(["RD", "SRD"] as const).map((item) => (
            <Box
              key={item}
              onClick={() => setMode(item)}
              sx={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500, cursor: "pointer",
                color: mode === item ? "#fff" : "#000000", bgcolor: mode === item ? "#3ba55e" : "#d1d1d1", transition: "all 250ms ease",
                "&:hover": { bgcolor: mode === item ? "#2F75EC" : "rgba(47,117,236,0.12)" },
              }}
            >
              {item}
            </Box>
          ))}
        </Box>
      </Box>

      {/* ITEMS LIST */}
      <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden", scrollbarWidth: "thin", scrollbarColor: "transparent transparent", "&:hover": { scrollbarColor: "#647496 transparent" } }}>
        <List sx={{ mt: 1 }}>
          {sidebarItems.map((item) => {
            const isOpen = openGroupId === item.id;
            return (
              <React.Fragment key={item.id}>
                <ListItemButton
                  onClick={() => { toggleGroup(item.id); setCollapsed(false); }}
                  sx={{
                    minHeight: 50, px: collapsed ? 1.5 : 2, pr: collapsed ? 0 : 1, justifyContent: collapsed ? "center" : "flex-start",
                    color: isOpen ? "#030303" : "#000000", "&.active": isOpen ? "#3A6CFF" : "#000000", "&:hover": { bgcolor: "rgba(58,108,255,0.08)" },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, display: "flex", justifyContent: "center", color: "#000000" }}>
                    {getIcon(item.icon)}
                  </ListItemIcon>
                  {!collapsed && <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} sx={{ whiteSpace: "nowrap" }} />}
                  {!collapsed && (isOpen ? <ExpandLessIcon sx={{ fontSize: 18 }} /> : <ExpandMoreIcon sx={{ fontSize: 18 }} />)}
                </ListItemButton>
                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List disablePadding>
                    {item.children?.map((child) => (
                      <ListItemButton
                        key={child.id} component={NavLink} to={child.path!}
                        onClick={() => setTitle(formatTitle("Home", item.label, child.label))}
                        sx={{
                          pl: 4, fontSize: 14, color: "#000000",
                          "&:hover": { color: "#213D8F", bgcolor: "rgba(58,108,255,0.08)" },
                          "&.active": { color: "#ffffff", bgcolor: "#213D8F", fontWeight: 500 },
                        }}
                      >
                        {!collapsed && <ListItemText primary={child.label} primaryTypographyProps={{ fontSize: 14 }} />}
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </React.Fragment>
            );
          })}
        </List>
      </Box>
    </Paper>
  );
}