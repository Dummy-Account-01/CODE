# Set Sale Organize API

## Endpoint
`GET /mapi/SetSaleOrganize`

## Description
Sets the selected sales organization for the current admin session. This endpoint is called after the user clicks "Login" on the SaleOrganize page. It returns configuration data specific to the chosen sales organization, which controls various UI behaviours, pricing rules, feature toggles, etc.

## Request

### Query Parameters
| Parameter          | Type   | Required | Description                                      |
|--------------------|--------|----------|--------------------------------------------------|
| `saleOrganizeId`   | string | Yes      | The ID of the selected sales organization (e.g., `"8304"`). |
| `adminId`          | string | Yes      | The admin's username (e.g., `"zhengkun"`).       |

**Example URL:**
```
/mapi/SetSaleOrganize?saleOrganizeId=8304&adminId=zhengkun
```

### Headers
| Header         | Value              | Required | Description                         |
|----------------|--------------------|----------|-------------------------------------|
| `Cookie`       | Session cookie     | Yes      | The session cookie obtained from `/login`. |

## Response

### Success (200 OK)
Returns a JSON object following the common API wrapper structure. The `data` field contains the configuration for the sales organization.

| Field          | Type    | Description                         |
|----------------|---------|-------------------------------------|
| `code`         | integer | Always `200` on success.            |
| `message`      | string  | `"Success"`.                        |
| `data`         | object  | Contains `sysConfig`, `saleOrganize`, and `setting`. |
| `success`      | boolean | `true`.                              |

**`data` object structure:**

| Field           | Type   | Description                                                                 |
|-----------------|--------|-----------------------------------------------------------------------------|
| `sysConfig`     | object | System configuration including account, order, stock, and UI settings.     |
| `saleOrganize`  | object | Details of the selected sales organization (ID, name, permissions, etc.).  |
| `setting`       | object | Consolidated settings merging various configs (account, index, order, etc.). |

**Example response:**
```json
{
  "code": 200,
  "message": "Success",
  "data": {
    "sysConfig": {
      "configId": null,
      "saleorganizeId": "8304",
      "accountConfig": "{\"addCustomerFromSap\":true,\"addUserAutoInitWallet\":true,\"canUpdateOngoingPromotion\":true,\"createAccountForShipTo\":false,\"dataAccessControl\":true,\"enableFrightCharge\":false,\"enablePromotionStockLimit\":false,\"enableShareWallet\":false,\"forgetPasswordSendEmail\":false,\"forgetPasswordSendShortMessage\":false,\"groupAccountMode\":false,\"loginVerificationCode\":false,\"parentChildMode\":\"\",\"promotionZpr3FromSap\":false,\"showEwalletCurrency\":false,\"showEwalletNotes\":false,\"showLiveChat\":true,\"showOwnPromotion\":false,\"updatePasswordVerificationCode\":false,\"userArea\":\"T1,T2,T3\",\"userAreaList\":[\"T1\",\"T2\",\"T3\"],\"userGrade\":\"L1\",\"userGradeList\":[\"L1\"],\"verificationCodeSendEmail\":false,\"verificationCodeSendShortMessage\":false}",
      "addressConfig": { ... },
      "indexConfig": { ... },
      "orderConfig": { ... },
      "stockConfig": { ... },
      "userCenterConfig": { ... },
      "internationConfig": { ... },
      "productConfig": { ... },
      "accountConfigVO": { ... },   
      "addressConfigVO": { ... },
      "indexConfigVO": { ... },
      "orderConfigVO": { ... },
      "stockConfigVO": { ... },
      "userCenterConfigVO": { ... },
      "productSettingVO": { ... }
    },
    "saleOrganize": {
      "saleOrganizeId": "8304",
      "saleOrganizeShort": "IN",
      "saleOrganizeName": "India Branch 1",
      "createdBy": "zyl",
      "creationTime": 1528768934000,
      "modifiedBy": "zhengkun",
      "modificationTime": 1768980148000,
      "deleteStatus": "0",
      "factory": "{\"factorys\":[{\"saleOrganizeId\":\"8304\",\"id\":\"304B\",\"name\":\"test\",\"repertorys\":[\"1004\"],\"parentSaleOrganizeId\":null,\"specialStockLocation\":null}]}",
      "channel": "20",
      "groups": "00",
      "permission": "{\"promotion\": false,\"address\":true,\"shortMessage\":true,\"addAddress\":true}",
      "priceStyle": "ZIN1",
      "discountStyle": "ZK07,ZPC1",
      "parentSaleOrganizeId": null,
      "saleOrganizeLevel": "1",
      "factoryList": [ ... ],
      "permissionMap": {
        "address": true,
        "addAddress": true,
        "shortMessage": true,
        "promotion": false
      }
    },
    "setting": { ... }  // merged settings object
  },
  "success": true
}
```

### Error (4xx/5xx)
If the session is invalid or parameters are missing, returns a standard error response with `success: false`.

## Notes
- This endpoint must be called after a successful login and after the user has selected a sales organization (via `SelectOrganization`).
- The returned configuration data may be stored in Redux to drive UI behaviour across the application.
- The `sysConfig` contains many stringified JSON objects; they should be parsed when used in the frontend.

## Related Endpoints
- `POST /mapi/SelectOrganization` – to obtain the `saleOrganizeId`.
- `GET /mapi/adminInfo` – to get the `adminId`.

## Example Usage (cURL)
```bash
curl -X GET 'http://pramaindia-admintest.hikvision.com/mapi/SetSaleOrganize?saleOrganizeId=8304&adminId=zhengkun' \
  -b 'sessionId=mock-session'
```