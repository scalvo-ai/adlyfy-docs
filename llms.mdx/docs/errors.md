# Errors and limits (/docs/errors)

Every error uses the same envelope:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Record not found",
    "details": "..."
  },
  "statusCode": 404,
  "path": "/api/v1/meta/campaigns",
  "timestamp": "2026-06-30T12:00:00.000Z"
}
```

Branch on `statusCode` and `error.code`. Show `error.message` to people; `error.details` is optional and may be a string or a list.

## Status codes [#status-codes]

| Status | Code | What to do |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` or a bad-request code | Fix the request; `details` lists the fields |
| 401 | `UNAUTHORIZED` | Check `x-api-key`; refresh the access token |
| 402 | `PLAN_LIMIT` | The plan limit is reached; see below |
| 403 | `FORBIDDEN` | The ad account is not active or not owned by this external user |
| 404 | `NOT_FOUND` | The ID does not exist for this external user |
| 409 | `CONFLICT` | The record already exists |
| 424 | `SHOPIFY_TOKEN_INVALID` | The merchant must connect the store again; see [Shopify errors](/docs/shopify#errors) |
| 429 | Too many requests | Wait and retry with backoff |
| 500, 502, 503 | `INTERNAL_ERROR`, `BAD_GATEWAY`, `SERVICE_UNAVAILABLE` | Retry later; platform errors are passed through in `message` |

## Plan limits [#plan-limits]

On the Free plan, one ad account can be active per platform: Meta, Google Ads, TikTok and Shopify each have their own slot. Activating a second account on the same platform returns `402`:

```json
{
  "success": false,
  "error": {
    "code": "PLAN_LIMIT",
    "message": "Your Free plan allows only 1 active ad account per platform.",
    "resource": "ad_accounts",
    "plan": "FREE",
    "current": 1,
    "limit": 1,
    "platform": "meta",
    "upgrade": { "action": "CONTACT_US", "label": "Contact us", "url": "https://..." }
  },
  "statusCode": 402
}
```

Show `error.upgrade.label` as a button that opens `error.upgrade.url`, or deactivate the current account with `POST /ads-accounts/deactivate` to free the slot.