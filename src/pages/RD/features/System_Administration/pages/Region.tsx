"use client";
import * as React from "react";
import {
  CircularProgress,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";
import {  AddBoxOutlined, IndeterminateCheckBoxOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useSendDataMutation } from "@/store/api/globalApi";
import CustomPagination from "@/components/CustomPagination";

type NodeType = {
  id: number;
  name: string;
  layer: number;
  friendlyName: string;
  abbr?: string;
  children?: NodeType[];
};

export default function RegionPage() {
  const [sendData, { data, isLoading, isError }] = useSendDataMutation();

  // ✅ single expand control
  const [expandedId, setExpandedId] = React.useState<number | null>(null);

  // ✅ pagination state
  const [page] = React.useState(0);
  const [rowsPerPage] = React.useState(10);

  const navigate = useNavigate();

  const fetchRegions = async () => {
    const token = localStorage.getItem("accessToken");

    try {
      await sendData({
        service: "portal-base",
        url: "/region/mgr/GetSubBusinessUnitList",
        method: "POST",
        body: {
          pagination: {
            current: page + 1,
            pageSize: rowsPerPage,
          },
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "x-session-buid": 5,
        },
      }).unwrap();
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };
  const showPagination =  true;
  React.useEffect(() => {
    fetchRegions();
  }, [page, rowsPerPage]);

  const rows: NodeType[] = data?.data?.list || data?.list || [];
  const total = data?.data?.total || rows.length;

  // ✅ Recursive Row Renderer
  const renderRows = (row: NodeType, level = 0): React.ReactNode[] => {
    const hasChildren = row.children && row.children.length > 0;
    const isOpen = expandedId === row.id;
    

    const handleToggle = () => {
      setExpandedId(isOpen ? null : row.id);
    };

   

    return [
      <TableRow
        key={row.id}
        sx={{
          "& .MuiTableCell-root": {
            fontWeight: 400, // 👈 lighter text
            borderEnd: "none", // 👈 remove row line
            color: "#4B5563", // optional soft text color
          },
          "&:hover": {
            backgroundColor: "#edf8ff !important", // 👈 your desired color
          },
        }}
      >
        {/* ICON COLUMN */}
        <TableCell width={40} sx={{ pl: 2 }}>
          {hasChildren ? (
            <IconButton
              sx={{
                p: 0.3,
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.08)",
                  color: "primary.main",
                },
              }}
              size="small"
              onClick={handleToggle}
            >
              {isOpen ? (
                <IndeterminateCheckBoxOutlined sx={{ fontSize: 16 }} />
              ) : (
                <AddBoxOutlined sx={{ fontSize: 16 }} />
              )}
            </IconButton>
          ) : null}
        </TableCell>

        <TableCell>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography>{row.name}</Typography>
          </Box>
        </TableCell>

        <TableCell>{row.layer}</TableCell>
        <TableCell>{row.friendlyName}</TableCell>
        <TableCell>{row.abbr || "N/A"}</TableCell>

        <TableCell>
          {row.layer === 3 && (
            <Typography
              sx={{ cursor: "pointer", color: "#2F75EC" }}
              onClick={() =>
                navigate("/systemManage/regionStructure", {
                  state: row,
                })
              }
            >
              layer
            </Typography>
          )}
        </TableCell>
      </TableRow>,

      ...(hasChildren && isOpen
        ? row.children!.flatMap((child) => renderRows(child, level + 1))
        : []),
    ];
  };
   const onPageChange = () =>{
      console.log('next page')    }
      
    const onRowsPerPageChange = () =>{
      console.log('next page')    }

  return (
    <Box sx={{ p: 1 }}>
      <Card sx={{ borderRadius: 0.5, boxShadow: 3 }}>
        <CardContent>
          {isLoading && <CircularProgress />}

          {isError && (
            <Typography color="error">Failed to load regions</Typography>
          )}

          {rows.length > 0 && (
            <>
              <TableContainer component={Paper}  sx={{ boxShadow: "none" }}>
                <Table
                  size="small"
                  sx={{
                    "& .MuiTableCell-root": {
                      py: 2,
                      // borderLeft: "none",
                      // borderRight: "none",
                    },
                  }}
                >
                  <TableHead
                    sx={{
                      backgroundColor: "#f6f6f6",
                      "& .MuiTableCell-root": {
                        py: 1.5,
                        fontWeight: 500,
                      },
                    }}
                  >
                    <TableRow>
                      <TableCell width={50} />
                      <TableCell>Region Name</TableCell>
                      <TableCell>Layer</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Abbr</TableCell>
                      <TableCell>Operation</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {rows.flatMap((row) => renderRows(row))}
                  </TableBody>
                </Table>
              </TableContainer>

              {showPagination && (
                <Box
                  sx={{
                    // mt: 0.5,
                    bgcolor: "#fff",
                    borderRadius: 0.5,
                    // border: "1px solid #E1E4E8",
                    px: 2,
                  }}
                >
                  <CustomPagination
                    count={total}
                    displayCount={false}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={onPageChange}
                    onRowsPerPageChange={onRowsPerPageChange}
                  />
                </Box>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}