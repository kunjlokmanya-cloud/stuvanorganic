# STUVAN ORGANICS LLP website

Responsive Next.js foundation for the STUVAN ORGANICS LLP agriculture website.
The source directory contains proposal documents and document-generation
scripts, not an existing web application, so this app is isolated in `website/`.

## Run locally

1. Install Node.js 20.9 or later.
2. From this directory, run `npm install`.
3. Run `npm run dev`, then open `http://localhost:3000`.
4. Run `npm run build` to validate a production build.

## Current implementation

- Responsive public pages: home, about, solutions and solution topics, products,
  crop guide, knowledge centre, research, dealer/business enquiries, contact,
  cart and privacy.
- Responsive navigation, page metadata, accessible focus treatment, reduced
  motion support and empty states.
- Editorial and product content is withheld until STUVAN confirms source
  information. Potential crops and solution topics are labeled as planning
  examples, not as confirmed product coverage or agricultural advice.
- Contact and business enquiries use an email link; this app does not store or
  transmit form submissions.
- Search is visible but disabled while no approved catalogue is available.

## Not live yet

This is a public-site foundation, not a production commerce or admin system.
There is no PostgreSQL connection, schema/migration, authentication, admin
dashboard, enquiry storage, image upload, checkout, inventory, customer
accounts, orders, Razorpay processing, WhatsApp integration or analytics.
Those require implementation, configuration and security testing before
being represented as available.

The `.env.example` lists integration placeholders only. Do not put credentials
in frontend code or commit real `.env` files.

## Before launch

- Supply and approve company profile, official contact/address details, logo,
  images, product master data, labels and technical documents.
- Obtain technical review for crop suitability and any agricultural guidance.
- Confirm pricing, inventory, delivery, returns, taxes and payment terms.
- Implement server-side enquiry handling, database, authentication and admin
  role permissions before collecting customer data.
- Review legal/privacy content and enable indexing only after the actual public
  content, domain and production configuration are ready.
- Configure and verify the production payment integration before enabling
  retail checkout.

The current app intentionally disallows search indexing via metadata and
`robots.ts` because the public content and production deployment are not ready.
