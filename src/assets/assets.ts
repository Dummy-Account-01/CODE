
import MenuCollapseIcon from "@/assets/icons/Side Bar Close Icon.svg?react"
import MenuExpandIcon from "@/assets/icons/Side Bar Open Icon.svg?react"
import pramaFavicon from "/Prama-India-Favicon.png";
import pramaLogo from "@/assets/images/Prama-Logo.png";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import IconButton from "@mui/material/IconButton";
import { Add, Download } from "@mui/icons-material";
import InfoIcon from "@mui/icons-material/Info";  
import GppBadIcon from '@mui/icons-material/GppBad';
import type { DeleteAccountData } from "@/types/types";
import NoDataImg from "@/assets/images/empty-folder.png";


export const MOCK_DELETE_RECORDS: DeleteAccountData[] = [
  { id: 1, prmId: "PRM-5001", email: "user1@techcorp.in", company: "TechCorp India", source: "Portal", submitDate: "2026-03-01", country: "India", submitDeal: "Deal-001", status: "Pending" },
  { id: 2, prmId: "PRM-5002", email: "admin@globalsol.com", company: "Global Solutions", source: "App", submitDate: "2026-03-02", country: "India", submitDeal: "Deal-002", status: "Reviewed" },
  { id: 3, prmId: "PRM-5003", email: "info@lankanet.lk", company: "Lanka Networks", source: "Portal", submitDate: "2026-03-03", country: "Sri Lanka", submitDeal: "Deal-003", status: "Pending" },
  { id: 4, prmId: "PRM-5004", email: "contact@nepalint.np", company: "Nepal Integrators", source: "System", submitDate: "2026-03-04", country: "Nepal", submitDeal: "-", status: "Deleted" },
];

export { MenuCollapseIcon, MenuExpandIcon, pramaFavicon, pramaLogo, ExpandLessIcon, ExpandMoreIcon, LogoutOutlinedIcon, IconButton, Add, Download, InfoIcon, GppBadIcon, NoDataImg };

