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
import type { B2bProductManagaData, DeleteAccountData, TableColumnConfig } from '@/types/types';

export const ICON_COMP_MAP: Record<
  string,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9,
  icon10, icon11, icon12, icon13, icon14, icon15
};



export const DELETE_ACCOUNT_COLUMNS: TableColumnConfig[] = [
  { id: "Material Code", label: "Material Code", minWidth: 200 },
  { id: "Picture", label: "Picture", minWidth: 100 },
  { id: "Product Name", label: "Product Name", minWidth: 200 },
  { id: "source", label: "Source", minWidth: 200 },
  { id: "submitDate", label: "Submit Date", minWidth: 200 },
  { id: "country", label: "Country", minWidth: 200 },
  { id: "submitDeal", label: "Submit Deal", minWidth: 200 },
  { id: "status", label: "Status", minWidth: 200 },
];

export const B2B_PRODUCT_MANAGE_TABLE_COLUMNS = [
  { id: "id", label: "Material Code", minWidth: 150 },
  { id: "Picture", label: "Picture", minWidth: 100, isImage: true },
  { id: "ProductName", label: "Product Name", minWidth: 200 },
  { id: "MatDescription", label: "Material Description(SAP)", minWidth: 200 },
  { id: "GoodsName", label: "Goods Name", minWidth: 200 },
  { id: "KeyMaterial", label: "Key Material", minWidth: 200 },
  { id: "Category1", label: "Category1", minWidth: 200 },
  { id: "Category2", label: "Category2", minWidth: 200 },
  { id: "UnitPrice", label: "Unit Price", minWidth: 200 },
  { id: "PriceValidFrom", label: "Price Valid From", minWidth: 200, isDate: true },
  { id: "PriceValidTo", label: "Price Valid To", minWidth: 200, isDate: true  },
  { id: "Stock", label: "Stock", minWidth: 200 },
  { id: "Stock_7_14_28", label: "Stock 7 | 14 | 28", minWidth: 200 },
  { id: "Locked", label: "Locked", minWidth: 100, isToggleButton: true },
  { id: "SRDLocked", label: "SRD Locked", minWidth: 100, isToggleButton: true },
  { id: "B2B_EOL", label: "B2B EOL", minWidth: 100, isToggleButton: true },
  { id: "OutOfStock", label: "Out of Stock", minWidth: 100, isToggleButton: true },
  { id: "Operation", label: "Operation", minWidth: 100, isButton: true },
]

// export const B2B_PRODUCT_MANAGE_TABLE_DATA: B2bProductManagaData[] = [
//   { id: 1, Picture: 'Img', ProductName: 'test', MatDescription: 'test', GoodsName: 'test', KeyMaterial: 'test', Category1: 'test', Category2: 'test', UnitPrice: 'test', B2B_EOL: 'test', Locked: 'test', Operation: 'test', OutOfStock: 'test', PriceValidFrom: 'test', PriceValidTo: 'test', SRDLocked: 'test', Stock: 'test', Stock_7_14_28: 'test' },
//   { id: 2, Picture: 'Img', ProductName: 'test', MatDescription: 'test', GoodsName: 'test', KeyMaterial: 'test', Category1: 'test', Category2: 'test', UnitPrice: 'test', B2B_EOL: 'test', Locked: 'test', Operation: 'test', OutOfStock: 'test', PriceValidFrom: 'test', PriceValidTo: 'test', SRDLocked: 'test', Stock: 'test', Stock_7_14_28: 'test' },
// ]


export const MOCK_DELETE_RECORDS: DeleteAccountData[] = [
  { id: 1, prmId: "PRM-5001", email: "user1@techcorp.in", company: "TechCorp India", source: "Portal", submitDate: "2026-03-01", country: "India", submitDeal: "Deal-001", status: "Pending" },
  { id: 2, prmId: "PRM-5002", email: "admin@globalsol.com", company: "Global Solutions", source: "App", submitDate: "2026-03-02", country: "India", submitDeal: "Deal-002", status: "Reviewed" },
  { id: 3, prmId: "PRM-5003", email: "info@lankanet.lk", company: "Lanka Networks", source: "Portal", submitDate: "2026-03-03", country: "Sri Lanka", submitDeal: "Deal-003", status: "Pending" },
  { id: 4, prmId: "PRM-5004", email: "contact@nepalint.np", company: "Nepal Integrators", source: "System", submitDate: "2026-03-04", country: "Nepal", submitDeal: "-", status: "Deleted" },
];

export const statusopt = ["Ongoing", "Not Started", "Finished", "All"];

export const Yes_No = ["Yes", "No"];

export const producttype = ["Info missing", "Project product", "Distribution offline product"];
export const productcat = ["Hikvision", "Prama", "EZVIZ"];

export const selectType = [
  {
    label: 'menu',
    id: 1
  },
  {
    label: "tab",
    id: 2
  }
]