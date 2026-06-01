# Admin Detail API

## Endpoint
`GET /mapi/user/adminManage/admin/detail`

## Description
Returns detailed information about the currently logged‑in admin, including role IDs, role names, and a flat list of all permissioned menus and buttons. This data complements the menu tree and is used to enforce permissions across the application.

## Request

### Query Parameters
None.

### Headers
| Header         | Value              | Required | Description                         |
|----------------|--------------------|----------|-------------------------------------|
| `Cookie`       | Session cookie     | Yes      | The session cookie obtained from `/login`. |

## Response

### Success (200 OK)
Returns a JSON object with the admin details inside the `data` field.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | object  | Admin details (see below).          |
| `success`      | boolean | `true`.                              |

**`data` object structure:**

| Field                 | Type          | Description                                         |
|-----------------------|---------------|-----------------------------------------------------|
| `adminId`             | string        | Admin username.                                     |
| `adminName`           | string        | Display name of the admin.                          |
| `roleIds`             | array(number) | List of role IDs assigned to the admin.             |
| `roleNames`           | array(string) | List of role names.                                 |
| `loginPermissions`    | array         | Flat list of all permissioned menus (see below).    |
| `loginMenuPermissions`| array         | Full menu objects (hierarchical) with button lists. |
| ...                   | ...           | Additional fields (may be present).                 |

**`loginPermissions` item structure:**

| Field          | Type          | Description                         |
|----------------|---------------|-------------------------------------|
| `menuId`       | number        | Menu ID.                            |
| `menuName`     | string or null| Menu name.                          |
| `menuUrl`      | string or null| URL path.                           |
| `permissionId` | number        | Permission ID.                      |
| `parentMenuId` | number        | Parent menu ID.                     |
| `menuRoute`    | string        | Route path.                         |
| `mName`        | string        | Internal name.                      |

**`loginMenuPermissions` item structure** is similar to the menu items in `getAllMenusByRoles`, but includes all menus regardless of hierarchy.

**Example response (abbreviated):**
```json
{
  "code": 200,
  "message": "Success",
  "data": {
    "adminId": "zhengkun",
    "adminName": "Dipu Kumar",
    "roleIds": [306, 311, 305, 1],
    "roleNames": [
      "Promotion Approval Test 1",
      "IN_ADMIN",
      "Promotion Management_Approval1225-1",
      "Prama_Admin_Special Approve"
    ],
    "loginPermissions": [
      {
        "menuId": 102,
        "menuName": "index-productmanagement",
        "menuUrl": "/product/product-list",
        "permissionId": 102,
        "parentMenuId": 1,
        "menuRoute": "/product/productManage",
        "mName": "menu.product.productManage"
      },
      {
        "menuId": 709,
        "menuName": null,
        "menuUrl": null,
        "permissionId": 562,
        "parentMenuId": 2,
        "menuRoute": "/userManage/companyAndUser",
        "mName": "Customer Management"
      }
      // ... many more
    ],
    "loginMenuPermissions": [
      {
        "menuId": 102,
        "menuName": "index-productmanagement",
        "menuUrl": "/product/product-list",
        "menuDesc": "product management-product management",
        "parentMenuId": 1,
        "menuRoute": "/product/productManage",
        "mName": "menu.product.productManage",
        "mSort": 1003,
        "permissionId": 102,
        "buttonDTOList": [
          {
            "buttonId": 721,
            "menuId": 102,
            "buttonName": "Batch Upload Attachment",
            "buttonCode": "product.product.batchUploadAttachment",
            "buttonSort": 114,
            "permissionId": 1174
          }
        ]
      }
      // ... other menus
    ]
  },
  "success": true
}
```

## Notes
- This endpoint provides both a flat list (`loginPermissions`) and a hierarchical list (`loginMenuPermissions`) of permitted menus. The hierarchical list includes button details.
- The data can be used to quickly check if a user has access to a specific menu or button without traversing the full menu tree.
- The `roleNames` may be useful for displaying role information in the UI.

## Related Endpoints
- `GET /mapi/adminInfo` – basic admin info and business unit list.
- `GET /mapi/user/menuManage/getAllMenusByRoles` – full menu tree with hierarchy.

## Example Usage (cURL)
```bash
curl -X GET 'http://pramaindia-admintest.hikvision.com/mapi/user/adminManage/admin/detail' \
  -b 'sessionId=mock-session'
```