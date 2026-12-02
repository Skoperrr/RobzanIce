# ROBZAN Ice Cubes

A mobile-first ice supply website for Johannesburg and Gauteng. React 19, Vite, Tailwind CSS, GSAP ScrollTrigger and Lucide icons. Fonts and images are served locally.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

## Verify and deploy

```sh
npm test
npm run build
npm run preview
```

Serve the contents of `dist/` from the root of a static host over HTTPS. Navigation uses URL fragments, so shared page links work without server-side route rewrites.

## Business settings

Edit `SITE_CONFIG` in `src/config.js` before customer launch. Confirm the phone number, WhatsApp destination, order email, address, social accounts and collection hours. The initial contact values are the requested demonstration details. Add approved quotations to the `reviews` array as objects containing `name`, `business` and `quote`. No attributed customer statements were supplied with the brief.

The calculator uses 150 g per guest-hour for drinks at events and 500 g per commercial cover per day. It calculates a whole-bag mix from the four retail pack sizes. These planning assumptions are displayed alongside the calculator.

Product buttons open the quick-order drawer with the item selected. Calculated orders carry the complete pack mix and inputs into the drawer. The customer reviews and sends the message in WhatsApp. Quote enquiries use the same handoff. General enquiries prepare an email in the visitor’s mail client. Orders and delivery slots are confirmed by the business. Order drafts stay in the visitor’s session storage.

## Structure

- `src/Hero.jsx` contains the scroll-scrubbed production scene, stage controls and reduced-motion mode.
- `src/Pages.jsx` contains the commercial pages, catalogue, FAQs, filterable gallery and customer feedback.
- `src/Forms.jsx` contains the order builder, calculator and enquiry forms.
- `src/supply.js` contains bag allocation and WhatsApp message formatting.
- `src/common.jsx` contains the header, footer, accessible dialogs and shared controls.
- `public/media/` contains local brand and product imagery.

The brand lockup uses the original cube and lettering extracted from the supplied company profile. The faucet layers use the matching Moen 87233SRS product photograph. The ice-maker illustration follows the supplied reference. Packaging and commercial gallery pictures are illustrative. Replace them with approved photography for documentary use.
