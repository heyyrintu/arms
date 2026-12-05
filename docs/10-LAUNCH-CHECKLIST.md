# 10 · Public launch checklist (must all pass)

## Company & content approvals
- [ ] Business owner confirms exact company/legal/trading names, domain, verified email, phone, address and hours.
- [ ] Owner verifies all service claims and the ARMS/client payroll responsibility explanations.
- [ ] All published jobs are genuine, authorized, unexpired and salary/locations accurately represented.
- [ ] Real photography is approved/licensed, with worker/site permission where needed.
- [ ] Any testimonials, clients, awards and numbers have evidence and explicit permission.

## Privacy & security approvals
- [ ] Final privacy notice and employer/candidate contact channels approved for actual jurisdiction.
- [ ] Consent/notice records, access limits, retention/deletion workflows, backups and incident plans implemented.
- [ ] Admin MFA/authorization tested; no CV or applicant PII publicly readable.
- [ ] Private CV storage, file validation and malware risk mitigation implemented.
- [ ] Form validation, abuse controls and secret management verified.

## Functional checks
- [ ] Employer form stores, routes, acknowledges and handles errors.
- [ ] Talent registration stores, acknowledges and can be corrected/deleted.
- [ ] Job application only accepts approved live jobs and actually persists.
- [ ] Admin can publish/close jobs; closing immediately removes application capability.
- [ ] All mobile/desktop routes, links, filters, menus and empty/error states tested.
- [ ] Demo jobs disabled and preview banners removed on production.

## Quality/deploy
- [ ] Accessibility audit, performance budget, responsive checks and basic SEO passes.
- [ ] Production HTTPS, proper domain, emails, backups and observability configured.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` and E2E suite pass.
- [ ] Owner signs off on staging before public deployment.

**Do not mark ready or launch while any mandatory item remains unchecked.**

## Email-only company website release

This release covers the existing English/Hindi company, services, sector, career,
jobs, contact, support and privacy pages. Employer enquiries go through the
published email address. The site lists genuine vacancies only when configured.
Public applications, profile registration, employer forms and CV uploads remain
closed. The full checklist above applies before launching recruitment intake.

- [ ] Owner approves the company details, service and payroll copy, both
  languages, labelled illustrative imagery and the email-only privacy wording,
  and confirms that the enquiry mailbox is monitored.
- [ ] Use a separate Coolify Dockerfile application at repository root, internal
  port 3000. Use the root `Dockerfile`, not `Dockerfile.staging`. This app
  needs no database, staff, applicant storage, SES or staging credentials.
- [ ] Test the separate release on a temporary hostname with the default
  `NEXT_PUBLIC_SITE_LAUNCH_READY=false`. After sign-off, rebuild with the
  Docker build argument `NEXT_PUBLIC_SITE_LAUNCH_READY=true` to enable
  indexing and canonical URLs for `https://armstalentpartners.com`.
- [ ] Move the production hostname from the existing private staging app to the
  company app. Keep staging reachable only through its private gate on a
  separate hostname. Verify HTTPS and the www redirect after switching.
- [ ] From the public URL, verify both languages, the employer email link,
  privacy copy, crawl rules and sitemap, and confirm an anonymous visitor can
  browse without the staging unlock. Confirm staff and intake remain closed.
  Keep the previous working domain mapping available for rollback.
