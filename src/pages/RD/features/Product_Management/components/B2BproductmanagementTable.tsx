// src/components/CustomTable.tsx

import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    type SelectChangeEvent,
    Checkbox,
    Typography,
    Tooltip,
    Avatar,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InfoIcon from "@mui/icons-material/Info";
import YesNoSwitch from "@/components/YesNoSwitch";
import NoDataDesign from "@/components/NoDataDesign";
import CustomPagination from "@/components/CustomPagination";
import Link from '@mui/material/Link';
import { useLazyGetDataQuery, useSendDataMutation } from "@/store/api/globalApi";
import toast from "react-hot-toast";
import ConfirmationModal from "@/components/ConfirmationModal";

export interface TableColumnConfig {
    id: string;
    label: string | React.ReactNode;
    align?: "left" | "right" | "center" | "justify" | "inherit";
    minWidth?: number | string;
    maxWidth?: number | string;
    truncateText?: boolean;
    isImage?: boolean;
    isToggleButton?: boolean;
    isButton?: boolean;
    isDate?: boolean;
}

interface CustomTableProps<T> {
    columns: TableColumnConfig[];
    data: T[];
    page: number;
    rowsPerPage: number;
    totalCount: number;
    onPageChange: (newPage: number) => void;
    onRowsPerPageChange: (event: SelectChangeEvent<number>) => void;
    // NEW: Require a function to extract a unique ID from the row
    getRowId: (row: T) => string | number;
    customRenderers?: Record<string, (row: T, index: number) => React.ReactNode>;
    expandable?: boolean;
    renderExpandedRow?: (row: T, index: number) => React.ReactNode;
    selectable?: boolean; // Turns checkboxes on/off
    showSelectionBanner?: boolean;
    selected?: (string | number)[]; // Array of checked IDs
    onSelectionChange?: (selectedIds: (string | number)[]) => void; // Updates parent state
    showPagination?: boolean;
    tableBgColor?: string;
    freezeFront?: number; // Number of data columns to freeze on the left
    freezeLast?: number;  // Number of data columns to freeze on the right
    onToggleSuccess?: () => void;
}

export default function B2BproductmanagementTable<T extends Record<string, unknown>>({
    columns, data, page, rowsPerPage, totalCount, onPageChange, onRowsPerPageChange,
    getRowId, customRenderers, expandable, renderExpandedRow, selectable, showSelectionBanner,
    selected, onSelectionChange, showPagination = true, tableBgColor = "#F7F8FA", freezeFront = 0, freezeLast = 0, onToggleSuccess
}: CustomTableProps<T>) {

    // FIXED: State now tracks unique IDs, not array indices
    const [expandedRowIds, setExpandedRowIds] = useState<Set<string | number>>(new Set());
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] = useState(false);
    const [isChecked, setIsChecked] = useState<{ [key: string]: boolean | number }>({})
    const [BtnId, setBtnId] = useState("");

    const [pendingToggle, setPendingToggle] = useState<{
        rowId: string;
        columnId: string;
        value: number;
    } | null>(null);

    const [pendingDelete, setPendingDelete] = useState<{
        rowId: string;
    } | null>(null);

    const [fetchData] = useLazyGetDataQuery();
    const [sendData] = useSendDataMutation();

    useEffect(() => {
        if (data?.length) {
            const initialChecked = data.reduce((acc, row) => {
                columns.forEach(col => {
                    if (col.isToggleButton) {
                        const key = `${row.id}-${col.id}`;
                        acc[key] = row[col.id] === "1"; // "1" => true, else false
                    }
                });
                return acc;
            }, {} as { [key: string]: boolean });

            setIsChecked(initialChecked);
        }
    }, [data, columns]);



    const toggleRow = (rowId: string | number) => {
        setExpandedRowIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(rowId)) {
                newSet.delete(rowId);
            } else {
                newSet.add(rowId);
            }
            return newSet;
        });
    };

    // --- Offset Calculation Helpers ---
    // Calculates how far from the left a frozen column should be
    const getLeftOffset = (index: number) => {
        let offset = selectable ? 52 : 0; // Checkbox column is typically 52px wide
        for (let i = 0; i < index; i++) {
            offset += Number(columns[i].minWidth || 100);
        }
        return offset;
    };

    // Calculates how far from the right a frozen column should be
    const getRightOffset = (index: number) => {
        let offset = 0;
        for (let i = columns.length - 1; i > index; i--) {
            offset += Number(columns[i].minWidth || 100);
        }
        return offset;
    };

    const TableRowStyles = {
        bgcolor: tableBgColor,
        '& .MuiTableCell-root': { py: 1.5 },
        "&:hover": {
            bgcolor: "#E8F4FF !important", // Solid equivalent of your previous hover color
        },
        "&.Mui-selected": {
            bgcolor: "#E6F4FF !important", // Solid background for selected rows
        },
        "&.Mui-selected:hover": {
            bgcolor: "#D9EFFF !important", // Solid background for selected + hovered rows
        }
    };

    let service = "b2b-product"

    const handelToggleButton = async (rowId: string, columnId: string) => {

        const key = `${rowId}-${columnId}`;

        const value = isChecked[key] ? 0 : 1;

        setIsConfirmModalOpen(true);
        setPendingToggle({ rowId, columnId, value });
        return;
    }

    // const TOGGLE_COLUMNS = new Set(["Locked", "SRDLocked", "B2B_EOL", "OutOfStock"]);

    // const handelToggleButton = (rowId: string, columnId: string) => {
    //     const key = `${rowId}-${columnId}`;
    //     const value = isChecked[key] ? 0 : 1;

    //     if (!TOGGLE_COLUMNS.has(columnId)) return;

    //     setPendingToggle({ rowId, columnId, value });
    //     setIsConfirmModalOpen(true);
    // };

    const handleConfirm = async () => {


        if (!pendingToggle) return;


        const { rowId, columnId, value } = pendingToggle;

        if (columnId === 'Locked') {
            try {
                const res = await fetchData({
                    service: service,
                    url: `/productManage/updateLock?productSapId=${rowId}&lock=${value}`,
                }).unwrap();

                // console.log('url', url)

                if (res.success) {
                    toast.success(res.message);
                    setIsChecked((prev) => ({
                        ...prev,
                        [`${rowId}-${columnId}`]: !prev[`${rowId}-${columnId}`],
                    }));
                    onToggleSuccess?.()
                } else {
                    toast.error(res.failMsg);
                }
                // console.log('res', res)
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }
        } else if (columnId === 'SRDLocked') {
            try {
                const res = await sendData({
                    service: service,
                    url: `/productManage/updateSrdLockStatus?productSapId=${rowId}&srdLock=${value}`,
                    method: "POST",
                }).unwrap();

                if (res.success) {
                    setIsConfirmModalOpen(false);
                    setIsChecked((prev) => ({
                        ...prev,
                        [`${rowId}-${columnId}`]: !prev[`${rowId}-${columnId}`],
                    }));
                    toast.success(res.message);
                    onToggleSuccess?.()
                } else {
                    toast.error(res.failMsg);
                    setIsConfirmModalOpen(true);
                }

            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }

        } else if (columnId === 'B2B_EOL') {
            try {
                const res = await sendData({
                    service: service,
                    url: `/productManage/updateB2bEol?productSapId=${rowId}&b2bEol=${value}`,
                    method: "POST",
                }).unwrap();

                if (res.success) {
                    toast.success(res.message);
                    setIsChecked((prev) => ({
                        ...prev,
                        [`${rowId}-${columnId}`]: !prev[`${rowId}-${columnId}`],
                    }));
                    onToggleSuccess?.()
                } else {
                    toast.error(res.failMsg);
                }
                // console.log('res', res)
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }
        } else if (columnId === 'OutOfStock') {
            try {
                const res = await fetchData({
                    service: service,
                    url: `/productManage/updateOutOfStock?productSapId=${rowId}&outOfStock=${value}`
                }).unwrap();

                if (res.success) {
                    toast.success(res.message);
                    setIsChecked((prev) => ({
                        ...prev,
                        [`${rowId}-${columnId}`]: !prev[`${rowId}-${columnId}`],
                    }));
                    onToggleSuccess?.()
                } else {
                    toast.error(res.failMsg);
                }
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }
        }

    }


    const handleCheckSelect = (e: any, rowId: any) => {
        const newSelected = e.target.checked
            ? [...(selected || []), rowId]
            : (selected || []).filter(id => id !== rowId);
        onSelectionChange?.(newSelected);
    }


    const handleDeletProduct = async (rowId: any) => {
        setPendingDelete({ rowId });
        setIsConfirmDeleteModalOpen(true);
        setBtnId("delete")
    }

    const handleDeleteConfirm = async () => {
        if (!pendingDelete) return;
        const { rowId } = pendingDelete;

        if (BtnId === "delete") {
            try {
                const res = await sendData({
                    service: service,
                    url: `/productManage/batch/delete`,
                    method: 'POST',
                    body: {
                        "condition": {
                            "batchOptIdsDo": [
                                {
                                    "productSapId": rowId,
                                }
                            ]
                        },
                    },
                }).unwrap();

                if (res.success) {
                    toast.success(res.message);
                    onToggleSuccess?.()
                } else {
                    toast.error(res.failMsg);
                }
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }
        }

    }
    return (
        <>
            {/* Selection Info Banner */}
            {selectable && showSelectionBanner && (
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        bgcolor: "#e6f4ff", // Light blue background
                        border: "1px solid #91caff", // Blue border
                        borderRadius: 1,
                        px: 2,
                        py: 1,
                        mb: 2, // Space between banner and table
                    }}
                >
                    <InfoIcon sx={{ color: "#1677ff", fontSize: 20 }} />
                    <Typography variant="body2" sx={{ color: "#333" }}>
                        Has chosen <Box component="span" sx={{ color: "#1677ff", fontWeight: 600 }}>{selected?.length || 0}</Box> items
                    </Typography>
                    <Typography
                        variant="body2"
                        onClick={() => onSelectionChange?.([])} // Clears the selection array
                        sx={{
                            color: "#1677ff",
                            cursor: "pointer",
                            ml: 2,
                            "&:hover": { textDecoration: "underline" },
                        }}
                    >
                        Clear
                    </Typography>
                </Box>
            )}

            <Paper elevation={0} sx={{ p: 2, pt: 0, bgcolor: tableBgColor, border: "1px solid #E1E4E8", borderRadius: 1, display: "flex", flexDirection: "column", width: "100%" }}>

                <Box sx={{ width: "100%", overflowX: "auto", scrollbarWidth: "thin", scrollbarColor: "#647496 transparent", "&::-webkit-scrollbar": { width: 6, height: 6 }, "&::-webkit-scrollbar-track": { background: "transparent" }, "&::-webkit-scrollbar-thumb": { backgroundColor: "#ccc", borderRadius: 4 }, maxHeight: 350 }}>
                    <Table size="small" stickyHeader >
                        <TableHead>
                            <TableRow>
                                {/* Render Checkbox in Header if selectable is true */}
                                {selectable && (
                                    <TableCell padding="checkbox" sx={{
                                        ...(freezeFront > 0 && { position: 'sticky', left: 0, zIndex: 3, backgroundColor: tableBgColor })
                                    }}>
                                        <Checkbox
                                            color="primary"
                                            indeterminate={selected!.length > 0 && selected!.length < data.length}
                                            checked={data.length > 0 && selected!.length === data.length}
                                            onChange={(e) => onSelectionChange?.(e.target.checked ? data.map(getRowId) : [])}
                                        />
                                    </TableCell>
                                )}

                                {columns.map((column, index) => {
                                    const isFrozenLeft = index < freezeFront;
                                    const isLastFrozenLeft = isFrozenLeft && index === freezeFront - 1;
                                    const isFrozenRight = index >= columns.length - freezeLast;
                                    const isFirstFrozenRight = isFrozenRight && index === columns.length - freezeLast;

                                    let stickySx = {};
                                    if (isFrozenLeft) {
                                        stickySx = {
                                            position: "sticky", left: getLeftOffset(index), zIndex: 3, backgroundColor: tableBgColor,
                                            ...(isLastFrozenLeft && {
                                                borderRight: "1px solid #E1E4E8",
                                                // Projects an invisible box outside the cell to cast a clean shadow
                                                "&::after": { content: '""', position: "absolute", top: 0, right: 0, bottom: "-1px", width: "30px", transform: "translateX(100%)", boxShadow: "inset 10px 0 8px -8px rgba(0,0,0,0.1)", pointerEvents: "none" }
                                            })
                                        };
                                    } else if (isFrozenRight) {
                                        stickySx = {
                                            position: "sticky", right: getRightOffset(index), zIndex: 3, backgroundColor: tableBgColor,
                                            ...(isFirstFrozenRight && {
                                                borderLeft: "1px solid #E1E4E8",
                                                "&::before": { content: '""', position: "absolute", top: 0, left: 0, bottom: "-1px", width: "30px", transform: "translateX(-100%)", boxShadow: "inset -10px 0 8px -8px rgba(0,0,0,0.1)", pointerEvents: "none" }
                                            })
                                        };
                                    }

                                    return (
                                        <TableCell key={column.id} align={column.align || 'left'} style={{ minWidth: column.minWidth, maxWidth: column.maxWidth }} sx={{ py: 2, ...stickySx }}>
                                            {column.label}
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.length > 0 ? (
                                data.map((row, index) => {
                                    // Get the unique ID for this row
                                    const rowId = getRowId(row);
                                    const isExpanded = expandedRowIds.has(rowId);
                                    const isSelected = selected?.includes(getRowId(row));

                                    return (
                                        // Use the unique ID as the React key
                                        <React.Fragment key={rowId}>

                                            {/* Added selected={isSelected} to highlight the entire row when checked */}
                                            <TableRow sx={TableRowStyles} selected={isSelected}>
                                                {/* Render the Checkbox Cell before the other columns */}
                                                {selectable && (
                                                    <TableCell padding="checkbox" sx={{
                                                        ...(freezeFront > 0 && { position: 'sticky', left: 0, zIndex: 1, backgroundColor: 'inherit' })
                                                    }}>
                                                        <Checkbox
                                                            color="primary"
                                                            checked={isSelected}
                                                            onChange={
                                                                (e) => handleCheckSelect(e, rowId)}
                                                        />
                                                    </TableCell>
                                                )}

                                                {columns.map((column, colIndex) => {
                                                    // --- NEW: Sticky Body Cell Logic ---
                                                    const isFrozenLeft = colIndex < freezeFront;
                                                    const isLastFrozenLeft = isFrozenLeft && colIndex === freezeFront - 1;
                                                    const isFrozenRight = colIndex >= columns.length - freezeLast;
                                                    const isFirstFrozenRight = isFrozenRight && colIndex === columns.length - freezeLast;

                                                    let stickySx = {};
                                                    if (isFrozenLeft) {
                                                        stickySx = {
                                                            position: "sticky", left: getLeftOffset(colIndex), zIndex: 1, backgroundColor: 'inherit',
                                                            ...(isLastFrozenLeft && {
                                                                borderRight: "1px solid #E1E4E8",
                                                                "&::after": { content: '""', position: "absolute", top: 0, right: 0, bottom: "-1px", width: "30px", transform: "translateX(100%)", boxShadow: "inset 10px 0 8px -8px rgba(0,0,0,0.1)", pointerEvents: "none" }
                                                            })
                                                        };
                                                    } else if (isFrozenRight) {
                                                        stickySx = {
                                                            position: "sticky", right: getRightOffset(colIndex), zIndex: 1, backgroundColor: 'inherit',
                                                            ...(isFirstFrozenRight && {
                                                                borderLeft: "1px solid #E1E4E8",
                                                                "&::before": { content: '""', position: "absolute", top: 0, left: 0, bottom: "-1px", width: "30px", transform: "translateX(-100%)", boxShadow: "inset -10px 0 8px -8px rgba(0,0,0,0.1)", pointerEvents: "none" }
                                                            })
                                                        };
                                                    }

                                                    if (column.id === 'expand' && expandable) {
                                                        return (
                                                            <TableCell key={column.id} align="center" sx={stickySx}>
                                                                <IconButton size="small" onClick={() => toggleRow(rowId)}>
                                                                    {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                                                                </IconButton>
                                                            </TableCell>
                                                        );
                                                    }
                                                    if (customRenderers && customRenderers[column.id]) {
                                                        return (
                                                            <TableCell key={column.id} align={column.align || 'left'} sx={stickySx}>
                                                                {customRenderers[column.id](row, index)}
                                                            </TableCell>
                                                        );
                                                    }

                                                    // Global Truncate Text Logic
                                                    const cellValue = String(row[column.id] ?? "");
                                                    if (column.truncateText) {
                                                        return (
                                                            <TableCell key={column.id} align={column.align || 'left'} sx={stickySx}>
                                                                <Tooltip
                                                                    title={cellValue}
                                                                    placement="top"
                                                                    arrow
                                                                    slotProps={{
                                                                        tooltip: {
                                                                            sx: {
                                                                                backgroundColor: "#151515", // Change to your desired color
                                                                                color: 'white',           // Text color
                                                                                fontSize: '0.75rem',     // Optional: adjust size
                                                                                p: 1.5
                                                                            },
                                                                        },
                                                                        arrow: {
                                                                            sx: {
                                                                                color: '#151515',           // Matches the tooltip background
                                                                            },
                                                                        },
                                                                    }}
                                                                >
                                                                    <Typography
                                                                        variant="body2"
                                                                        sx={{
                                                                            display: "-webkit-box",
                                                                            WebkitLineClamp: 3,
                                                                            WebkitBoxOrient: "vertical",
                                                                            overflow: "hidden",
                                                                            textOverflow: "ellipsis",
                                                                            cursor: "pointer",
                                                                        }}
                                                                    >
                                                                        {cellValue}
                                                                    </Typography>
                                                                </Tooltip>
                                                            </TableCell>
                                                        );
                                                    }

                                                    return (
                                                        <TableCell key={column.id} align={column.align || 'left'} sx={stickySx}>
                                                            {
                                                                column.isImage ?
                                                                    (<Avatar src={column.id} alt="product" variant="square" />) :
                                                                    column.isToggleButton ? (<YesNoSwitch
                                                                        checked={!!isChecked[`${row.id}-${column.id}`]}
                                                                        onChange={() => handelToggleButton(String(row.id), column.id)}
                                                                    />) : column.isButton ? (
                                                                        <>
                                                                            <Link
                                                                                component="button"
                                                                                underline="none"
                                                                                variant="body2"
                                                                                onClick={() => {
                                                                                    console.info(`I'm a button - ${row.id}`);
                                                                                }}
                                                                            >Edit
                                                                            </Link>
                                                                            {" | "}
                                                                            <Link
                                                                                id={BtnId}
                                                                                component="button"
                                                                                underline="none"
                                                                                variant="body2"
                                                                                onClick={
                                                                                    () => {
                                                                                        // console.info(`I'm a button - ${row.id}`);
                                                                                        handleDeletProduct(rowId)
                                                                                    }}
                                                                            >Delete
                                                                            </Link>
                                                                            {" | "}
                                                                            <Link
                                                                                component="button"
                                                                                underline="none"
                                                                                variant="body2"
                                                                                onClick={() => {
                                                                                    console.info("I'm a button.");
                                                                                }}

                                                                            >Log
                                                                            </Link>
                                                                        </>
                                                                    ) : column.isDate ? (
                                                                        <>{String(row[column.id] ?? "").slice(0, 10)}</>
                                                                    ) : (
                                                                        <>{String(row[column.id] ?? "")}</>
                                                                    )
                                                            }
                                                        </TableCell>
                                                    );
                                                })}
                                            </TableRow>

                                            {
                                                isExpanded && renderExpandedRow && (
                                                    <TableRow>
                                                        <TableCell colSpan={columns.length + (selectable ? 1 : 0)} sx={{ p: 0, borderBottom: 'none' }}>
                                                            {renderExpandedRow(row, index)}
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            }
                                        </React.Fragment>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} align="center" sx={{ borderBottom: "none" }}>
                                        <NoDataDesign />
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Box>

                {showPagination && (
                    <Box sx={{ mt: 5, bgcolor: "#fff", borderRadius: 1, border: "1px solid #E1E4E8", px: 2 }}>
                        <CustomPagination
                            count={totalCount}
                            page={page}
                            displayCount={true}
                            rowsPerPage={rowsPerPage}
                            onPageChange={onPageChange}
                            onRowsPerPageChange={onRowsPerPageChange}
                        />
                    </Box>
                )}

                <ConfirmationModal
                    open={isConfirmModalOpen}
                    onClose={() => {
                        setIsConfirmModalOpen(false);
                    }}
                    onConfirm={handleConfirm}
                    message="Are you sure ?">
                </ConfirmationModal>
                <ConfirmationModal
                    open={isConfirmDeleteModalOpen}
                    onClose={() => {
                        setIsConfirmDeleteModalOpen(false);
                    }}
                    onConfirm={handleDeleteConfirm}
                    message="Are you sure you want to delete it?">
                </ConfirmationModal>
            </Paper >
        </>
    );
}
