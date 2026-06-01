# Select Organization API

## Endpoint
`POST /mapi/SelectOrganization`

## Description
This endpoint is called **immediately** when a user selects an organization node (radio button) on the SaleOrganize page. It validates the selection and returns the list of sales organizations accessible to the user for the chosen node.

## Request

### Headers
| Header         | Value              | Required | Description                         |
|----------------|--------------------|----------|-------------------------------------|
| `Content-Type` | `application/json` | Yes      | Indicates the request body format.  |
| `Cookie`       | Session cookie     | Yes      | The session cookie obtained from `/login`. |

### Body
| Field        | Type   | Required | Description                                                                 |
|--------------|--------|----------|-----------------------------------------------------------------------------|
| `buAdminId`  | number | Yes      | Business unit admin ID – comes from the user's admin info (`/adminInfo`).   |
| `id`         | number | Yes      | ID of the selected node (extracted from the tree node).                     |
| `layer`      | number | Yes      | Hierarchy level of the selected node (e.g., `1` for top‑level).             |
| `buId`       | number | Yes      | Business unit ID – also from the user's admin info.                         |

**Example:**
```json
{
  "buAdminId": 48851,
  "id": 5,
  "layer": 1,
  "buId": 5
}
```

## Response

### Success (200 OK)
Returns a JSON object following the common API wrapper structure. The `data` field contains an array of sales organizations.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | array   | List of sales organizations (see below). |
| `success`      | boolean | `true`.                              |

**`data` array item structure:**

| Field                | Type          | Description                             |
|----------------------|---------------|-----------------------------------------|
| `saleOrganizeId`     | string        | Sales organization ID (e.g., `"8304"`). |
| `saleOrganizeShort`  | string        | Short code (e.g., `"IN"`).              |
| `saleOrganizeName`   | string        | Display name (e.g., `"印度分部1"`).      |
| `channel`            | string or null | Channel information, if any.            |

**Example response:**
```json
{
  "code": 200,
  "message": "Success",
  "data": [
    {
      "saleOrganizeId": "8304",
      "saleOrganizeShort": "IN",
      "saleOrganizeName": "印度分部1",
      "channel": null
    }
  ],
  "success": true
}
```

### Error (4xx/5xx)
Returns an appropriate HTTP status code with an error response where `success` is `false`.

**Example (401 Unauthorized):**
```json
{
  "code": 401,
  "message": "Unauthorized",
  "success": false
}
```

## Notes
- This endpoint is triggered **as soon as the user selects a radio button**, not when the "Login" button is clicked.
- The response contains the sales organization(s) that become available for the user. This data should be stored (e.g., in Redux) for later use throughout the application.
- The `id`, `layer`, `buId`, and `buAdminId` values must be correctly extracted from the tree node and user info.
- The session cookie (obtained from `/login`) must be sent with the request; otherwise the server will respond with `401`.

## Related Endpoints
- `POST /mapi/login` – to obtain a session.
- `GET /mapi/adminInfo` – to get the `buAdminId` and `buId`.

## Example Usage (cURL)
```bash
curl -X POST 'http://pramaindia-admintest.hikvision.com/mapi/SelectOrganization' \
  -H 'Content-Type: application/json' \
  -b 'sessionId=mock-session' \
  -d '{"buAdminId":48851,"id":5,"layer":1,"buId":5}'
```
