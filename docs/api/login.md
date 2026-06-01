# Login API

## Endpoint
`POST /mapi/login`

## Description
Authenticates a user and establishes a session. Upon successful login, the server sets an `httpOnly` session cookie, which must be included in subsequent requests (automatically handled by the browser).

## Request

### Headers
| Header         | Value              | Required |
|----------------|--------------------|----------|
| `Content-Type` | `application/json` | Yes      |

### Body
The request body must be a JSON object with the following fields:

| Field           | Type   | Required | Description                 |
|-----------------|--------|----------|-----------------------------|
| `adminId`       | string | Yes      | The admin username.         |
| `adminPassword` | string | Yes      | The admin password.         |

**Example:**
```json
{
  "adminId": "zhengkun",
  "adminPassword": "123456"
}
```

## Response

### Success (200 OK)
Returns a JSON object with the following structure:

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `errorMessage` | null    | Always `null`.                      |
| `expMsg`       | null    | Always `null`.                      |
| `data`         | null    | Always `null`.                       |
| `success`      | boolean | `true`.                              |
| `failed`       | boolean | `false`.                             |
| `error`        | boolean | `false`.                             |
| `failData`     | null    | Always `null`.                       |
| ... other fields | null  | Various internal fields, all `null`. |

**Example:**
```json
{
  "code": 200,
  "message": "Success",
  "errorMessage": null,
  "expMsg": null,
  "data": null,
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

**Note:** The server also sets a session cookie (e.g., `JSESSIONID`) in the response headers. This cookie is automatically sent with subsequent requests and must be included for authenticated endpoints.

### Error (401 Unauthorized)
When credentials are invalid, the server responds with a `401` status and a similar JSON structure with `success: false` and an error message.

**Example:**
```json
{
  "code": 401,
  "message": "Invalid credentials",
  "errorMessage": "Invalid adminId or password",
  "success": false,
  "failed": true,
  "error": true,
  ...
}
```

## Authentication Mechanism
- The API uses **session‑based authentication**.
- After a successful login, the server returns a session cookie (`Set-Cookie` header) that the browser automatically stores and sends with every subsequent request.
- No token is returned in the response body; authentication relies entirely on the cookie.
- To maintain the session, all API clients (including the frontend) must include cookies in requests. In axios, this is done by setting `withCredentials: true` on the instance.

## Related Endpoints
After login, the client should call `GET /mapi/adminInfo` to retrieve user details and business unit list.

## Example Usage (cURL)
```bash
curl -X POST 'http://pramaindia-admintest.hikvision.com/mapi/login' \
  -H 'Content-Type: application/json' \
  -d '{"adminId": "zhengkun", "adminPassword": "123456"}' \
  -c cookies.txt   # save cookies for subsequent requests
```

## Notes
- The login endpoint does not return any user data; it only establishes a session.
- All fields in the response are part of a common API wrapper used across all endpoints.
- In the observed implementation, the server sets a cookie named `JSESSIONID` (or similar). The exact cookie name may vary.