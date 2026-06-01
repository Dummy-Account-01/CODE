# Admin Info API

## Endpoint
`GET /mapi/adminInfo`

## Description
Retrieves information about the currently authenticated admin, including their admin ID and a list of business units (BUs) they have access to. This endpoint requires an active session (the session cookie obtained from `/login`).

## Request

### Headers
No special headers are required beyond the standard `Cookie` header (automatically sent by the browser).  
The request does not require a body.

## Response

### Success (200 OK)
Returns a JSON object following the common API wrapper structure. The `data` field contains the admin information.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | object  | Contains the admin details (see below). |
| `success`      | boolean | `true`.                              |
| ...            | ...     | Other wrapper fields are similar to login response. |

**`data` object structure:**

| Field      | Type          | Description                               |
|------------|---------------|-------------------------------------------|
| `adminId`  | string        | The admin's username (e.g., `"zhengkun"`). |
| `buList`   | array of objects | List of business units accessible to the admin. |

**`buList` item structure:**

| Field                   | Type    | Description                                        |
|-------------------------|---------|----------------------------------------------------|
| `id`                    | integer | Business unit ID.                                  |
| `name`                  | string  | Business unit name (e.g., `"India"`).              |
| `friendlyName`          | string  | Display name (e.g., `"india"`).                     |
| `countryCode`           | string or null | Country code, if applicable.                  |
| `layer`                 | integer | Hierarchy level.                                   |
| `parentId`              | integer | Parent BU ID (0 if root).                          |
| `deleteStatus`          | string  | `"0"` = active, `"1"` = deleted.                   |
| `createdBy`             | string  | Username of creator.                               |
| `creationTime`          | number  | Timestamp (milliseconds).                          |
| `modifiedBy`            | string or null | Last modifier.                               |
| `modificationTime`      | number or null | Last modification timestamp.                 |
| `saleOrganizeId`        | string or null | Sales organization ID.                       |
| `buId`                  | integer | Business unit ID (same as `id`).                   |
| `buAdminId`             | integer | Admin user ID for this BU.                         |
| `adminId`               | null    | Always `null`.                                     |
| `children`              | null    | Nested BUs (if any).                               |
| `permissionName`        | null    | (Internal)                                         |
| `permissionValue`       | null    | (Internal)                                         |
| `salesOrgnizes`         | null    | (Internal)                                         |
| `userConfigDTO`         | null    | (Internal)                                         |
| `specialSupportTimeStart`| null   | Special support period start.                      |
| `specialSupportTimeEnd`  | null   | Special support period end.                        |

**Example response:**
```json
{
  "code": 200,
  "message": "Success",
  "errorMessage": null,
  "expMsg": null,
  "data": {
    "adminId": "zhengkun",
    "buList": [
      {
        "id": 5,
        "name": "India",
        "friendlyName": "india",
        "countryCode": null,
        "layer": 1,
        "parentId": 0,
        "deleteStatus": "0",
        "createdBy": "admin",
        "creationTime": 1558582775000,
        "modifiedBy": null,
        "modificationTime": null,
        "saleOrganizeId": null,
        "buId": 5,
        "buAdminId": 48851,
        "adminId": null,
        "children": null,
        "permissionName": null,
        "permissionValue": null,
        "salesOrgnizes": null,
        "userConfigDTO": null,
        "specialSupportTimeStart": null,
        "specialSupportTimeEnd": null
      }
    ]
  },
  "success": true,
  "failed": false,
  "error": false,
  "failData": null,
  "failMsgType": null,
  "failMsg": null,
  "voClass": null,
  "dtoClass": null,
  "genericsClass": null,
  "sysConfig": null
}
```

### Error (401 Unauthorized)
If the session is missing or invalid, the API returns `401` with a similar error structure.

**Example:**
```json
{
  "code": 401,
  "message": "Unauthorized",
  "success": false,
  ...
}
```

## Notes
- This endpoint must be called **after** successful login because it relies on the session cookie.
- The `buList` can be used to determine which business unit(s) the admin can manage, often used in dropdowns or filters in the UI.
- Timestamps are in milliseconds since epoch. Use `dayjs` to format them as needed.

## Related Endpoints
- `POST /mapi/login` – To obtain a session.

## Example Usage (cURL)
```bash
curl -X GET 'http://pramaindia-admintest.hikvision.com/mapi/adminInfo' \
  -b cookies.txt   # send the session cookie saved from login
```
