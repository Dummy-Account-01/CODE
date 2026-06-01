# March5, 2026: All the pages in Customer Managment module are built. (API analysis for this module is remaining)
```
└── 📁PRAMA-admin-portal-frontend
    └── 📁docs
        └── 📁api
            ├── adminInfo.md
            ├── detail.md
            ├── getAllMenusByRoles.md
            ├── login.md
            ├── page-company-sap-info.md
            ├── selectOrganization.md
            ├── setSaleOrganization.md
    └── 📁public
        ├── mockServiceWorker.js
        ├── Prama-India-Favicon.png
    └── 📁src
        └── 📁assets
            └── 📁icons
                └── 📁side-bar-icons
                    ├── ...all the icons...
                ├── Hikvision Icon.svg
                ├── Side Bar Close Icon.svg
                ├── Side Bar Open Icon.svg
            └── 📁images
                ├── gray-elegant-bg.png
                ├── gray-elegant-bg1.jpg
                ├── hikvision-logo.png
                ├── no-data-image.png
                ├── pps-icon.png
                ├── Prama-Logo.png
            ├── AP-RD-sidebar-categories.json
            ├── AP-SRD-sidebar-categories.json
        └── 📁components
            ├── ActiveStatusSwitch.tsx
            ├── CheckboxTree.tsx
            ├── ConfirmationModal.tsx
            ├── CTASection.tsx
            ├── CustomPagination.tsx
            ├── CustomTable.tsx
            ├── EditOperationMenu.tsx
            ├── FieldLayout.tsx
            ├── NoDataDesign.tsx
            ├── ProtectedRoute.tsx
            ├── SearchSection.tsx
            ├── YesNoSwitch.tsx
        └── 📁layouts
            ├── AppLayout.tsx
        └── 📁mocks
            └── 📁data
                ├── detail.json
                ├── menus.json
                ├── setSaleOrg.json
            ├── browser.ts
            ├── handlers.ts
        └── 📁pages
            └── 📁RD_Pages
                └── 📁Customer_Management
                    └── 📁components
                        ├── AddCustomerModal.tsx
                        ├── ChangeLogModal.tsx
                        ├── DetailModal.tsx
                        ├── KYCDetailModal.tsx
                        ├── ModalFormField.tsx
                        ├── SAPInfoFormModal.tsx
                        ├── SetB2BInfoModal.tsx
                        ├── SetRoleModal.tsx
                        ├── ShippingAddressModal.tsx
                        ├── UploadPurchaseEmailModal.tsx
                    ├── constants.ts
                    ├── CustomerLoginRecord.tsx
                    ├── CustomerManagement.tsx
                    ├── CustomerManagementOPT.tsx
                    ├── DeleteAccount.tsx
                    ├── RoleAddOrEdit.tsx
                    ├── RoleManagement.tsx
            ├── HomePage.tsx
            ├── LoginPage.tsx
            ├── SaleOrganizePage.tsx
        └── 📁store
            └── 📁api
                ├── authApi.ts
            └── 📁slices
                ├── authSlice.ts
            ├── hooks.ts
            ├── index.ts
        └── 📁theme
            ├── index.ts
        └── 📁types
            ├── auth.ts
            ├── svg.d.ts
        └── 📁utils
            ├── DateRangePickerInput.tsx
            ├── notify.ts
        ├── App.tsx
        ├── index.css
        ├── main.tsx
    ├── .env.development
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    └── vite.config.ts
```


<!-- Temporary Credentials -->
Demo login:
username: demo
password: password123



<!-- To Run App -->
Script to Run App
```
npm run dev

```