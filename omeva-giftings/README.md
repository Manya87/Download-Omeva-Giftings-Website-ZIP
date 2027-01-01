# OMEVA GIFTINGS

Brand and catalogue website with enquiry, client-tracking and vendor-workflow previews.

## Run locally

Open the `omeva-giftings` folder in VS Code, then run:

```powershell
npm install
npm run dev
```

For a production build:

```powershell
npm run build
npm run preview
```

## Website sections

- Home: company positioning, catalogue services and brochure highlights
- Products & services: corporate stationery, customised gifts, awards, institutional supplies, sportswear and event merchandise
- About: capabilities listed in the supplied brochure
- Brochure: page previews and a link to the original eight-page 2027 PDF
- Contact: quotation email addresses printed in the brochure
- Quote form: local-only sample enquiry with delivery and privacy fields
- Client portal: demo order progress lookup by reference and work email
- Vendor portal: demo production stages without client identity, budget or enquiry notes
- Privacy & confidentiality: explains preview storage and the intended client/vendor separation

The supplied PDF, logo and brochure-page previews are in `public`.

## Privacy and production readiness

This repository is still a front-end demonstration, not a production order-management service.
Quote data and workflow stages are stored in the browser's `localStorage`; they are not sent to
OMEVA. The client reference/email lookup is not authentication, and browser storage is not a
security boundary. Do not enter real customer information.

The portal screens minimize visible data, and the website describes the intended confidentiality
rules. Enforcing those rules requires a backend with authenticated client/vendor accounts,
server-side order ownership and vendor assignment checks, protected document access, and audit
logging. Do not publish the portals as secure until those controls are implemented and reviewed.

The pages use Google Fonts when online; the Privacy page discloses that external request. The
phone number printed in the brochure appears to be missing a digit, so only the brochure's email
addresses are published as direct contact links pending confirmation.

Before production, also confirm the brochure's catalogue year, contact details, institutional
references, privacy notice, data retention rules and deployment configuration.
