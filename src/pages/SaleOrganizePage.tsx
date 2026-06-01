// src/pages/SaleOrganizePage.tsx
import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
  Paper,
  Radio,
  CircularProgress,
} from "@mui/material";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";
import UnfoldLessIcon from "@mui/icons-material/UnfoldLess";
import { SimpleTreeView, TreeItem } from "@mui/x-tree-view";
import pramaLogo from "@/assets/images/Prama-Logo.png";
import portalIcon from "@/assets/images/pps-icon.png";
import bgImg from "@/assets/images/gray-elegant-bg.png";
import { useNavigate } from "react-router-dom";
import { notify } from "@/utils/notify";
import { useAppSelector } from "@/store/hooks";
import { useLazyGetAdminDetailQuery, useLazyGetAllMenusByRolesQuery, useLazySetSaleOrganizeQuery, useSelectOrganizationMutation } from "@/store/api/authApi";
import type { BusinessUnit } from "@/types/auth";
import { useDispatch } from "react-redux";
import { setMenus } from '@/store/slices/menuSlice';




// Types
interface OrgNode {
  id: string;
  label: string;
  layer: number;
  buId: number;
  parentId: number;
  buAdminId: number | null;
  children?: OrgNode[];
}


// Recursive function to convert API nodes to OrgNode (if needed, but often the shape is already compatible)
const convertToOrgNode = (item: BusinessUnit): OrgNode => ({
  id: String(item.id),
  label: item.name,
  layer: item.layer,
  buId: item.buId,
  parentId: item.parentId,
  buAdminId: item.buAdminId,
  children: item.children ? item.children.map(convertToOrgNode) : undefined,
});

export default function SaleOrganizePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<OrgNode | null>(null);
  const [selectedSaleOrgId, setSelectedSaleOrgId] = useState<string | null>(null);
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [selectOrganization, { isLoading: selectLoading }] = useSelectOrganizationMutation();
  const [triggerSetSaleOrganize] = useLazySetSaleOrganizeQuery();
  const [triggerGetAllMenus] = useLazyGetAllMenusByRolesQuery();
  const [triggerGetAdminDetail] = useLazyGetAdminDetailQuery();

  // Build tree directly from user.buList (nested structure)
  const tree = useMemo(() => {
    if (!user?.buList) return [];
    return user.buList.map(convertToOrgNode);
  }, [user]);

  const allNodeIds = useMemo(() => {
    const ids: string[] = [];
    const walk = (nodes: OrgNode[]) => {
      nodes.forEach((node) => {
        ids.push(node.id);
        if (node.children) walk(node.children);
      });
    };
    walk(tree);
    return ids;
  }, [tree]);

  const toggleExpandAll = (expand: boolean) => {
    setExpandedItems(expand ? allNodeIds : []);
  };

  const handleNodeSelect = async (node: OrgNode) => {
    // Guard: if buAdminId is null, prevent selection (should not happen for leaf nodes)
    if (node.buAdminId === null) {
      notify.error('This node cannot be selected');
      return;
    }

    setSelectedNode(node);
    setSelectedSaleOrgId(null); // reset until new data loads
    try {
      const payload = {
        buAdminId: node.buAdminId, // now it's a number (non-null)
        id: Number(node.id),
        layer: node.layer,
        buId: node.buId,
      };
      const response = await selectOrganization(payload).unwrap();
      if (response.success && response.data.length > 0) {
        const saleOrgId = response.data[0].saleOrganizeId;
        const saleOrganizeShort = response.data[0].saleOrganizeShort;
        setSelectedSaleOrgId(saleOrgId);
        setCountryCode(saleOrganizeShort);
        console.log('Sales organizations:', response.data);
        // Optionally store the whole list in Redux if needed
      } else {
        notify.error('Failed to load sales organizations');
      }
    } catch (error) {
      console.error('SelectOrganization failed:', error);
      notify.error('Failed to select organization');
    }
  };

  const renderTree = (nodes: OrgNode[]): React.ReactNode =>
    nodes.map((node) => {
      const isLeaf = !node.children || node.children.length === 0;
      // const isSelected = selectedNode?.id === node.id;

      return (
        <TreeItem
          key={node.id}
          itemId={node.id}
          sx={{
            '& .MuiTreeItem-content.Mui-selected': {
              backgroundColor: 'transparent !important',
              '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04) !important' }
            },
            '& .MuiTreeItem-content.Mui-focused': {
              backgroundColor: 'transparent !important',
            }
          }}
          label={
            <Box 
              sx={{ display: 'flex', alignItems: 'center', pr: 1, py: 0.5 }}
              onClick={() => {
                // 3. Make the plain text of a leaf node clickable for selection
                if (isLeaf) {
                  handleNodeSelect(node);
                }
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  fontWeight: 400, 
                  color: 'inherit' 
                }}
              >
                {node.label}
              </Typography>
            </Box>
          }
        >
          {node.children && renderTree(node.children)}
        </TreeItem>
      );
    }
  );

  const handleLoginClick = async () => {
    if (!selectedNode) {
      notify.error('Please select a sales organization');
      return;
    }
    if (!selectedSaleOrgId) {
      notify.error('Sales organization ID not available - please select again');
      return;
    }
    setLoading(true);
    try {
      // Execute all three in parallel
      const [setSaleRes, menusRes, detailRes] = await Promise.all([
        triggerSetSaleOrganize({ saleOrganizeId: selectedSaleOrgId, adminId: user!.adminId }).unwrap(),
        triggerGetAllMenus({ showAll: false , saleOrganizeId: selectedSaleOrgId ,adminId: user!.adminId }).unwrap(),
        triggerGetAdminDetail().unwrap(),
      ]);

      // Check success – adjust according to actual response structure
      if (setSaleRes.success && menusRes.success && detailRes.success) {
        // Store the data as needed (e.g., in Redux slices)
        // You may want to save the menu tree for the sidebar, the config, etc.
        console.log('SetSaleOrganize:', setSaleRes.data);
        console.log('Menus:', menusRes.data);
        console.log('AdminDetail:', detailRes.data);
        dispatch(setMenus(menusRes.data || []));
        notify.success('Login successful');
        navigate('/'); // or wherever the main dashboard is
      } else {
        notify.error('Failed to load necessary data');
      }
    } catch {
      notify.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // or a loading spinner while redirecting
  }

  if (tree.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* HEADER */}
      <Box>
        <Box sx={{ px: 15, py: 2, bgcolor: '#FFFFFF', borderBottom: '1px solid', borderColor: 'divider' }}>
          <img src={pramaLogo} alt="Prama" style={{ height: 47 }} />
        </Box>
        <Box
          sx={{
            px: 4,
            py: 2.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            backgroundColor: '#F9FBFD',
            backgroundImage: `url(${bgImg})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'bottom center',
          }}
        >
          <Box component="img" src={portalIcon} alt="Portal" sx={{ height: 60 }} />
          <Typography variant="h5" fontSize="1.4rem" fontWeight="bold" color="#333333">
            PPS Pro Admin Portal
          </Typography>
        </Box>
      </Box>

      {/* CONTENT */}
      <Box sx={{ p: 4, pt: 1, display: 'flex', justifyContent: 'center' }}>
        <Card sx={{ width: '100%', maxWidth: 960, borderRadius: 1 }}>
          <CardContent sx={{ p: 4 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="h6" fontSize="1.05rem" fontWeight={700} color="#2b2b2b">
                  Please select BU/SubBU/Country and Sales org
                </Typography>
              </Box>

              <Stack direction="row" spacing={1}>
                <Button variant="outlined" startIcon={<UnfoldMoreIcon />} onClick={() => toggleExpandAll(true)}>
                  Expand All
                </Button>
                <Button variant="outlined" startIcon={<UnfoldLessIcon />} onClick={() => toggleExpandAll(false)}>
                  Collapse All
                </Button>
              </Stack>

              <Paper variant="outlined" sx={{ p: 2 }}>
                <SimpleTreeView
                  expandedItems={expandedItems}
                  onExpandedItemsChange={(_event, ids) => setExpandedItems(ids)}
                >
                  {renderTree(tree)}
                </SimpleTreeView>
              </Paper>

              {/* Selection Displayed Outside */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {selectedNode && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#F0F5FF', px: 1.5, py: 0.5, my: 1, borderRadius: 1 }}>
                      {/* Fake Radio button just for display purposes */}
                      <Radio checked={true} size="small" disableRipple sx={{ p: 0, mr: 1, color: '#19459D' }} />
                      <Typography variant="body2" fontWeight={600} color="#19459D">
                        {countryCode}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Box>

              <Button
                variant="contained"
                size="large"
                sx={{ alignSelf: 'flex-start', px: 7, borderRadius: 0.75, fontWeight: 600 }}
                disabled={loading || selectLoading || !selectedSaleOrgId}
                onClick={handleLoginClick}
              >
                {loading ? 'Processing...' : 'Login'}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}