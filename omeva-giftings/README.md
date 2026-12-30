# Omeva Giftings | Corporate Gifting Website

A polished React + Vite **front-end demonstration** for corporate gifting enquiries and order tracking.

## Start on Windows (VS Code)

1. Install Node.js LTS for Windows ARM64 (for Snapdragon X devices).
2. Extract this ZIP, then open the `omeva-giftings` folder in VS Code.
3. Open Terminal > New Terminal and run:

```powershell
npm install
npm run dev
```

4. Open the localhost URL shown in the terminal.

## Pages
- Home: corporate gifting landing page
- Collections: corporate gifts, onboarding kits, festive hampers, merchandise
- How it works: enquiry to delivery process
- Get a quote: local demo enquiry form
- Client portal: local enquiry tracking
- Vendor portal: demo production workflow
- Admin: demo order management

## IMPORTANT: Demo limitations

- Enquiries and statuses are stored **only in the current browser's localStorage**. They do not sync across devices or users.
- The client/vendor/admin views are **not secured or authenticated**. All demo enquiries can be viewed from the same browser. Do not enter real customer personal information.
- No actual email, quotation delivery, file upload, payment collection, database, logistics integration, or backend exists.
- A fictional sample enquiry is included for demonstration.
- Replace sample content and contact details with verified business details before publishing.
- Fonts are loaded from Google Fonts when online, with fallback fonts available offline.

## Production roadmap

1. Add a Node.js/Express API and PostgreSQL database.
2. Add role-based authentication and authorization for clients, vendors and admins.
3. Store quotations, sample attachments, approvals, invoices and delivery events on the server.
4. Integrate payment gateway securely using server-side order creation and webhook verification.
5. Add input validation, rate limiting, audit logs, privacy policy, backups and deployment configuration.

## Build for production preview

```powershell
npm run build
npm run preview
```
