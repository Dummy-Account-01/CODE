// src/mocks/handlers.ts
import { http, HttpResponse, passthrough } from "msw";

// Importing massive JSON files
import setSaleOrgData from './data/setSaleOrg.json';
import menusData from './data/menus.json';
import detailData from './data/detail.json';

type LoginBody = { adminId?: string; adminPassword?: string };
type SelectOrganizationBody = Record<string, unknown>;

// Use the same base URL as your axios instance (from env or fallback)
// const base = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api").replace(/\/$/, "");
const loginUrl = `/login`;
// const adminInfoUrl = `/adminInfo`;
const SelectOrganizationUrl = `/SelectOrganization`;
const SetSaleOrganizeUrl = `/SetSaleOrganize`;
const getAllMenusByRolesUrl = `/user/menuManage/getAllMenusByRoles`;
const detailUrl = `/user/adminManage/admin/detail`;
const logoutUrl = `/gateway-logout`;


export const handlers = [
  http.all('/portal-base/*', () => {
    console.log('[MSW] Passthrough for /portal-base/* request');
    return passthrough();
  }),

  // Login endpoint
  http.post(loginUrl, async ({ request }) => {
    const body = (await request.json()) as LoginBody;
    // simulate latency
    await new Promise((r) => setTimeout(r, 400));

    console.log("[MSW] /login called with", body);

    // Accept any credentials for mock, or validate against a known user
    // Here we accept 'demo' / '123456' as valid
    if (body.adminId === "zhengkun" && body.adminPassword === "123456") {
      return HttpResponse.json(
        {
          code: 200,
          message: "Success",
          errorMessage: null,
          expMsg: null,
          data: null,
          success: true,
          failed: false,
          error: false,
          failData: null,
          failMsgType: null,
          failMsg: null,
          voClass: null,
          dtoClass: null,
          genericsClass: null,
          sysConfig: null,
        },
        {
          status: 200,
          // Set a cookie (optional, but mimics real behavior)
          headers: new Headers([
            ["Set-Cookie", "B2B_MANAGE_SESSION=mock-session-1; Path=/; HttpOnly; SameSite=Strict"],
            ["Set-Cookie", "manage-web-session-v2=mock-session-2; Path=/mapi; HttpOnly; SameSite=Strict"],
          ]),
        }
      );
    }

    // Invalid credentials
    return HttpResponse.json(
      {
        code: 401,
        message: "Invalid credentials",
        errorMessage: "Invalid adminId or password",
        success: false,
        // ... other fields as needed
      },
      { status: 401 }
    );
  }),

  // Admin info endpoint
  // http.get(adminInfoUrl, async () => {
  //   // Check for session cookie (optional, but you could verify)
  //   await new Promise((r) => setTimeout(r, 200));

  //   console.log("[MSW] /adminInfo called");

  //   // Return mock admin info
  //   return HttpResponse.json(
  //     {
  //       code: 200,
  //       message: "Success",
  //       errorMessage: null,
  //       expMsg: null,
  //       data: {
  //         adminId: "zhengkun",
  //         buList: [
  //           {
  //             id: 5,
  //             name: "India",
  //             friendlyName: "india",
  //             countryCode: null,
  //             layer: 1,
  //             parentId: 0,
  //             deleteStatus: "0",
  //             createdBy: "admin",
  //             creationTime: 1558582775000,
  //             modifiedBy: null,
  //             modificationTime: null,
  //             saleOrganizeId: null,
  //             buId: 5,
  //             buAdminId: 48851,
  //             adminId: null,
  //             children: null,
  //             permissionName: null,
  //             permissionValue: null,
  //             salesOrgnizes: null,
  //             userConfigDTO: null,
  //             specialSupportTimeStart: null,
  //             specialSupportTimeEnd: null,
  //           },
  //         ],
  //       },
  //       // data: {
  //       //     "adminId": "zhengkun",
  //       //     "buList": [
  //       //         {
  //       //             "id": 5,
  //       //             "name": "India",
  //       //             "friendlyName": "india",
  //       //             "countryCode": null,
  //       //             "layer": 1,
  //       //             "parentId": 0,
  //       //             "deleteStatus": "0",
  //       //             "createdBy": "admin",
  //       //             "creationTime": 1558582775000,
  //       //             "modifiedBy": null,
  //       //             "modificationTime": null,
  //       //             "saleOrganizeId": null,
  //       //             "buId": 5,
  //       //             "buAdminId": null,
  //       //             "adminId": null,
  //       //             "children": [
  //       //                 {
  //       //                     "id": 443,
  //       //                     "name": "India(SUB_BU)",
  //       //                     "friendlyName": "India(SUB_BU)",
  //       //                     "countryCode": null,
  //       //                     "layer": 2,
  //       //                     "parentId": 5,
  //       //                     "deleteStatus": "0",
  //       //                     "createdBy": "admin",
  //       //                     "creationTime": 1558582775000,
  //       //                     "modifiedBy": null,
  //       //                     "modificationTime": null,
  //       //                     "saleOrganizeId": null,
  //       //                     "buId": 5,
  //       //                     "buAdminId": null,
  //       //                     "adminId": null,
  //       //                     "children": [
  //       //                         {
  //       //                             "id": 444,
  //       //                             "name": "India",
  //       //                             "friendlyName": "India",
  //       //                             "countryCode": "IN",
  //       //                             "layer": 3,
  //       //                             "parentId": 443,
  //       //                             "deleteStatus": "0",
  //       //                             "createdBy": "admin",
  //       //                             "creationTime": 1558582775000,
  //       //                             "modifiedBy": "zhengkun",
  //       //                             "modificationTime": 1667390138000,
  //       //                             "saleOrganizeId": "8304",
  //       //                             "buId": 5,
  //       //                             "buAdminId": 15741,
  //       //                             "adminId": null,
  //       //                             "children": null,
  //       //                             "permissionName": null,
  //       //                             "permissionValue": null,
  //       //                             "salesOrgnizes": null,
  //       //                             "userConfigDTO": null,
  //       //                             "specialSupportTimeStart": null,
  //       //                             "specialSupportTimeEnd": null
  //       //                         }
  //       //                     ],
  //       //                     "permissionName": null,
  //       //                     "permissionValue": null,
  //       //                     "salesOrgnizes": null,
  //       //                     "userConfigDTO": null,
  //       //                     "specialSupportTimeStart": null,
  //       //                     "specialSupportTimeEnd": null
  //       //                 }
  //       //             ],
  //       //             "permissionName": null,
  //       //             "permissionValue": null,
  //       //             "salesOrgnizes": null,
  //       //             "userConfigDTO": null,
  //       //             "specialSupportTimeStart": null,
  //       //             "specialSupportTimeEnd": null
  //       //         }
  //       //     ]
  //       // },
  //       success: true,
  //       failed: false,
  //       error: false,
  //       failData: null,
  //       failMsgType: null,
  //       failMsg: null,
  //       voClass: null,
  //       dtoClass: null,
  //       genericsClass: null,
  //       sysConfig: null,
  //     },
  //     { status: 200 }
  //   );
  // }),

  // Select Organization endpoint
  http.post(SelectOrganizationUrl, async ({ request }) => {
    const body = (await request.json()) as SelectOrganizationBody;
    console.log('[MSW] /SelectOrganization called with', body);

    await new Promise((r) => setTimeout(r, 300)); // simulate delay

    return HttpResponse.json(
      {
        code: 200,
        message: 'Success',
        errorMessage: null,
        expMsg: null,
        data: [
          {
            saleOrganizeId: '8304',
            saleOrganizeShort: 'IN',
            saleOrganizeName: 'India Branch 1',
            channel: null,
          },
        ],
        success: true,
        failed: false,
        error: false,
        failData: null,
        failMsgType: null,
        failMsg: null,
        voClass: null,
        dtoClass: null,
        genericsClass: null,
        sysConfig: null,
      },
      { status: 200 }
    );
  }),

  // Set Sale Organization endpoint
  http.get(SetSaleOrganizeUrl, async ({ request }) => {
    const url = new URL(request.url);
    const saleOrganizeId = url.searchParams.get('saleOrganizeId');
    const adminId = url.searchParams.get('adminId');
    console.log('[MSW] /SetSaleOrganize', { saleOrganizeId, adminId });
    await new Promise((r) => setTimeout(r, 300)); // simulate delay
    return HttpResponse.json(setSaleOrgData);
  }),

  // Get all menus endpoint
  http.get(getAllMenusByRolesUrl, async ({ request }) => {
    const url = new URL(request.url);
    const showAll = url.searchParams.get('showAll');
    console.log('[MSW] /getAllMenusByRoles', { showAll });
    await new Promise((r) => setTimeout(r, 300)); // simulate delay
    return HttpResponse.json(menusData);
  }),

  // Detail endpoint
  http.get(detailUrl, async () => {
    console.log('[MSW] /admin/detail');
    await new Promise((r) => setTimeout(r, 300)); // simulate delay
    return HttpResponse.json(detailData);
  }),

  // Logout endpoint
  http.get(logoutUrl, async () => {
    console.log('[MSW] /gateway-logout called');
    await new Promise((r) => setTimeout(r, 300));
    return HttpResponse.json(
      {
        code: 200,
        message: 'Success',
        success: true,
      },
      { status: 200 }
    );
  }),
];