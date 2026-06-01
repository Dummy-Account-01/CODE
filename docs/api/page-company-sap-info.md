# Page Company SAP Info API

## Endpoint
`POST /mapi/portal-user/companyInfoManage/PageCompanySapInfo`

## Description
Fetches a paginated list of customers (companies) with their associated SAP information. This endpoint supplies the data for the main table in the Customer Management page. It supports pagination and can also accept filter parameters (though the basic call only sends pagination).

## Request

### Headers
| Header         | Value              | Required | Description                         |
|----------------|--------------------|----------|-------------------------------------|
| `Content-Type` | `application/json` | Yes      | Indicates the request body format.  |
| `Cookie`       | Session cookie     | Yes      | The session cookie obtained from `/login`. |

### Body
The request body is a JSON object containing pagination details and optional filter fields. The minimal request observed is:

| Field        | Type   | Required | Description                                      |
|--------------|--------|----------|--------------------------------------------------|
| `pagination` | object | Yes      | Pagination settings (see below).                 |

**`pagination` object structure:**

| Field       | Type   | Required | Description                         |
|-------------|--------|----------|-------------------------------------|
| `current`   | number | Yes      | Current page number (1‑based).      |
| `pageSize`  | number | Yes      | Number of items per page.           |

**Example request body:**
```json
{
  "pagination": {
    "current": 1,
    "pageSize": 10
  }
}
```

> **Note:** The API may accept many optional filter fields (e.g., `companyName`, `sapId`, `email`). These are listed in the `condition` object of the response but are not shown in the observed request. For now, only pagination is sent.

## Response

### Success (200 OK)
Returns a JSON object following the common API wrapper structure. The `data` field contains the paginated customer list.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | object  | Contains `list`, `pagination`, and totals. |
| `success`      | boolean | `true`.                              |

**`data` object structure:**

| Field          | Type          | Description                                      |
|----------------|---------------|--------------------------------------------------|
| `list`         | array         | Array of customer records (see below).           |
| `totalSize`    | number        | Total number of records across all pages.        |
| `pageSize`     | number        | Number of items per page (echoed from request).  |
| `pageNum`      | number        | Current page number (1‑based).                   |
| `totalNum`     | number        | Total number of pages.                           |
| `pagination`   | object        | Pagination info echoed from request.             |
| `condition`    | object        | Optional filter conditions (always present, may be null). |

**Customer record (`list` item) structure:**

| Field                   | Type          | Description                                        |
|-------------------------|---------------|----------------------------------------------------|
| `id`                    | number        | Internal ID of the company.                        |
| `buId`                  | number        | Business unit ID.                                  |
| `countryId`             | number        | Country ID.                                        |
| `companyName`           | string        | Company name.                                      |
| `isActive`              | string        | `"0"` or `"1"` indicating active status.           |
| `createdBy`             | string        | Username of creator.                               |
| `creationTime`          | number        | Timestamp (milliseconds) of creation.              |
| `modifiedBy`            | string        | Last modifier.                                     |
| `modificationTime`      | number        | Last modification timestamp.                       |
| `city`                  | string        | City.                                              |
| `province`              | string        | Province/state.                                    |
| `phone`                 | string        | Phone number.                                      |
| `email`                 | string        | Email address.                                     |
| `companyType`           | string        | Company type code (e.g., `"1"`).                   |
| `status`                | string        | Status (e.g., `"1"`).                              |
| `sapId`                 | string        | SAP ID.                                            |
| `sapUserGroup`          | string        | SAP user group (e.g., `"003"`).                    |
| `countryName`           | string        | Country name.                                      |
| `companyTypeName`       | string        | Display name of company type (e.g., `"Distributor"`). |
| `sapInfo`               | object        | Nested SAP details (see below).                    |
| `specialSupportActive`  | string        | Special support flag (`"0"` or `"1"`).             |
| `activeFrightCharge`    | boolean       | Whether freight charge is active.                  |

**`sapInfo` object structure (abbreviated):**

| Field               | Type   | Description                              |
|---------------------|--------|------------------------------------------|
| `userId`            | string | SAP user ID (same as `sapId`).           |
| `userSapId`         | string | Same as `userId`.                        |
| `userName`          | string | Company name (same as `companyName`).    |
| `userEmail`         | string | Email address.                           |
| `userMobile`        | string | Mobile number.                           |
| `userSaleOrg`       | string | Sales organization ID (e.g., `"8304"`).  |
| `userSaleGroup`     | string | Sales group code (e.g., `"G10"`).        |
| `region`            | string | Region name.                             |
| `regionId`          | string | Region ID.                               |
| `panNumber`         | string | PAN number (may be null).                 |
| `gstNumber`         | string | GST number (may be null).                 |
| `branch`            | string | Branch name.                             |
| `district`          | string | District name.                           |
| `paymentTerm`       | string | Payment terms.                           |
| `addressList`       | array  | List of addresses.                       |
| `billingAddress`    | object | Default billing address.                 |
| `userConfigDTO`     | object | User‑specific configuration.              |
| `customerName`      | string | Customer name (same as `companyName`).   |

**Example response (abbreviated):**
```json
{
  "code": 200,
  "message": "Success",
  "data": {
    "list": [
      {
        "id": 36267,
        "companyName": "SMART PLUS COMPANY",
        "isActive": "0",
        "sapId": "603449",
        "companyTypeName": "Distributor",
        "sapInfo": {
          "userId": "603449",
          "userEmail": "mohammed@smartplus.com.sa",
          "userMobile": "9010477666",
          "region": "Riyadh",
          "district": "India South"
          // ... more fields
        }
        // ... more fields
      }
      // ... more customers
    ],
    "totalSize": 11,
    "pageSize": 10,
    "pageNum": 1,
    "totalNum": 2,
    "pagination": {
      "current": 1,
      "pageSize": 10,
      "total": 11
    }
  },
  "success": true
}
```

### Error (4xx/5xx)
If the request fails (e.g., invalid session, missing parameters), the API returns a standard error response with `success: false` and an appropriate message.

## Notes
- This endpoint is the primary data source for the Customer Management table.
- The `list` array contains **all customer data** needed for the main table, including nested `sapInfo` which provides additional details for the expanded row.
- Pagination parameters (`current`, `pageSize`) must be sent in the request body.
- The `condition` object in the response can be ignored; it is a placeholder for filter values if they were sent.
- The response includes both the company‑level fields and the nested `sapInfo`. In your frontend, you may flatten or restructure this data as needed.

## Related Endpoints
- `GET /mapi/portal-user/access/mgr/GetAllRoles` – to populate role dropdowns.
- `GET /mapi/user/listResourceGroup` – to populate display group dropdown.
- `GET /mapi/user/userManage/getAttributeList?attrFld=BZIRK` – for district list.
- `GET /mapi/user/userManage/getAttributeList?attrFld=VKGRP` – for city/sales group list.
- `GET /mapi/user/userManage/getAttributeList?attrFld=Region_ID` – for region/state list.
- `GET /mapi/portal-base/business-unit/mgr/GetNowAuthBusinessUnitNodes` – for business unit tree.
- `GET /mapi/portal-base/region/mgr/GetAvlCountries` – for country list.

## Example Usage (cURL)
```bash
curl -X POST 'http://pramaindia-admintest.hikvision.com/mapi/portal-user/companyInfoManage/PageCompanySapInfo' \
  -H 'Content-Type: application/json' \
  -b 'sessionId=mock-session' \
  -d '{"pagination":{"current":1,"pageSize":10}}'
```