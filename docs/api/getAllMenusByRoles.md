# Get All Menus by Roles API

## Endpoint
`GET /mapi/user/menuManage/getAllMenusByRoles`

## Description
Returns the complete navigation menu tree for the logged‑in admin, based on their assigned roles. The response includes menu items, their hierarchy, and associated button‑level permissions. This data is used to build the sidebar and control feature access throughout the application.

## Request

### Query Parameters
| Parameter  | Type    | Required | Description                                      |
|------------|---------|----------|--------------------------------------------------|
| `showAll`  | boolean | No       | If `true`, returns all menus regardless of role (default `false`). |

**Example URL:**
```
/mapi/user/menuManage/getAllMenusByRoles?showAll=false
```

### Headers
| Header         | Value              | Required | Description                         |
|----------------|--------------------|----------|-------------------------------------|
| `Cookie`       | Session cookie     | Yes      | The session cookie obtained from `/login`. |

## Response

### Success (200 OK)
Returns a JSON object with a `data` array containing the root menu items. Each menu item can have a `childMenuDTOList` of nested items and a `buttonDTOList` of button‑level permissions.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | array   | List of root menu items (see below). |
| `success`      | boolean | `true`.                              |

**Menu item structure:**

| Field               | Type          | Description                                         |
|---------------------|---------------|-----------------------------------------------------|
| `menuId`            | number        | Unique menu ID.                                     |
| `menuName`          | string or null| Display name of the menu.                           |
| `menuUrl`           | string or null| URL path (may be relative).                         |
| `parentMenuId`      | number        | ID of the parent menu (0 for root).                 |
| `menuRoute`         | string        | Route path used in the frontend router.             |
| `mName`             | string        | Internationalization key or internal name.          |
| `mSort`             | number        | Sort order.                                         |
| `permissionId`      | number or null| Permission ID associated with this menu.            |
| `childMenuDTOList`  | array         | List of child menu items (same structure).          |
| `buttonDTOList`     | array or null | List of button permissions for this menu.           |

**Button item structure:**

| Field          | Type          | Description                         |
|----------------|---------------|-------------------------------------|
| `buttonId`     | number        | Unique button ID.                   |
| `menuId`       | number        | Menu ID this button belongs to.     |
| `buttonName`   | string        | Display name of the button.         |
| `buttonCode`   | string        | Permission code (used for access control). |
| `buttonSort`   | number        | Sort order.                         |
| `permissionId` | number        | Permission ID.                      |

**Example response (abbreviated):**
```json
{
  "code": 200,
  "message": "Success",
  "data": [
    {
      "menuId": 2,
      "menuName": "User management",
      "menuUrl": null,
      "parentMenuId": 0,
      "menuRoute": "/userManage",
      "mName": "menu.userManage",
      "mSort": 102,
      "childMenuDTOList": [
        {
          "menuId": 709,
          "menuName": null,
          "menuUrl": null,
          "parentMenuId": 2,
          "menuRoute": "/userManage/companyAndUser",
          "mName": "Customer Management",
          "mSort": 10025,
          "buttonDTOList": [
            {
              "buttonId": 841,
              "menuId": 709,
              "buttonName": "b2b.btns.Export",
              "buttonCode": "epartner.customerManage.userAndCompany.export",
              "buttonSort": 131,
              "permissionId": 1195
            },
            {
              "buttonId": 1761,
              "menuId": 709,
              "buttonName": "KYC",
              "buttonCode": "epartner.customerManage.userAndCompany.KYC",
              "buttonSort": 279,
              "permissionId": 1487
            }
            // ... more buttons
          ]
        }
        // ... other child menus
      ]
    }
    // ... other root menus
  ],
  "success": true
}
```

## Notes
- The menu tree is used to dynamically generate the sidebar navigation in the frontend.
- Button‑level permissions can be used to conditionally show/hide action buttons in tables and forms.
- The `menuRoute` should be used with React Router for navigation.

## Related Endpoints
- `GET /mapi/adminInfo` – provides user info including roles.
- `GET /mapi/user/adminManage/admin/detail` – provides detailed permissions.

## Example Usage (cURL)
```bash
curl -X GET 'http://pramaindia-admintest.hikvision.com/mapi/user/menuManage/getAllMenusByRoles?showAll=false' \
  -b 'sessionId=mock-session'
```
