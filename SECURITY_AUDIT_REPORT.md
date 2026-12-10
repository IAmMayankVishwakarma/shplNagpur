# SHPL Security Audit Report

## Severity summary

| Severity | File | Finding | Fix or pending action | Verification |
|---|---|---|---|---|
| Critical | Contact webhook environment | Delivery credentials may be absent | Deployment must configure HTTPS allowlisted webhook and token | Environment not configured; no delivery claimed |
| High | `app/api/contact/route.js` | No distributed rate limiting | Redis or platform/WAF limiter remains required | Source reviewed; no external service configured |
| Medium | `app/api/contact/route.js` | In-memory fallback UUID keys prevent shared trust-off buckets but are not production rate limiting | Documented deployment blocker | Six direct requests were process-local smoke-tested |
| Medium | `next.config.js` | CSP uses unsafe-inline | Required for current Next.js/Bootstrap inline style behavior; verify at deployment | Security headers smoke-tested |
| Low | `next.config.js` | Framework banner exposed | `poweredByHeader: false` added | Final server verification pending in deployed environment |

## Implemented controls

- 16 KB JSON body limit.
- Required name, email, subject and meaningful message validation.
- Missing and invalid timestamps rejected.
- Timestamps expire after one hour.
- Honeypot company field.
- HTTPS-only webhook.
- Exact hostname allowlist.
- No webhook ports, credentials, hash or query string.
- Manual redirect handling.
- 8-second webhook timeout.
- Generic browser error responses.
- HTML sanitization with `sanitize-html`.
- External links receive `noopener noreferrer`.
- Google Maps iframe allowlist.
- Security headers and CSP.
- No committed secrets found.

## Proxy and rate limiting

Forwarded IP headers are used only when `CONTACT_FORM_TRUST_PROXY=true`. Without trusted proxy mode, the API creates unique per-request keys rather than treating every direct request as one `"direct"` bucket.

The in-memory Map is not a distributed or restart-safe limiter. Production deployment requires Redis or platform/WAF configuration.

## Environment variables

The following variables are server-only:

- `CONTACT_FORM_WEBHOOK_URL`
- `CONTACT_FORM_WEBHOOK_HOSTS`
- `CONTACT_FORM_WEBHOOK_TOKEN`
- `CONTACT_FORM_TRUST_PROXY`

No real values are committed.

