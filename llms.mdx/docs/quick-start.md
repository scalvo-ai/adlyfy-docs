# Quick Start (/docs/quick-start)

This guide takes you from zero to your first successful Adlyfy API call.

There are two parts:

1. **One-time setup in the Adlyfy portal.** Create an account, register your app, and get an API key.
2. **Make API calls.** Mint an access token, then call any platform endpoint.

<Callout type="info">
All requests go to the production API at `https://api.adlyfy.dev/api/v1`.
</Callout>

## Part 1: Set up in the Adlyfy portal [#part-1-set-up-in-the-adlyfy-portal]

### Step 1: Create your Adlyfy account [#step-1-create-your-adlyfy-account]

Sign up on the Adlyfy portal. This creates your **tenant**, the isolated workspace that owns your apps, connections and API keys.

Video: coming soon.

### Step 2: Register your app [#step-2-register-your-app]

Register your platform app (Meta, Google Ads, TikTok or Shopify) in the portal, as described in [Developer apps](/docs/developer-apps). Adlyfy is **bring-your-own-app**: you supply your own platform developer-app credentials, and Adlyfy uses them to run OAuth for you.

Video: coming soon.

### Step 3: Get your API key [#step-3-get-your-api-key]

Generate an API key for your tenant. It is sent as the `x-api-key` header and identifies your integration.

<Callout type="warn">
The key is shown only once. Store it securely.
</Callout>

Video: coming soon.

## Part 2: Make your first API call [#part-2-make-your-first-api-call]

Adlyfy uses two credentials for integrations:

1. Your long-lived **API key** (`x-api-key`) identifies your tenant.
2. A short-lived **access token** (a JWT) identifies one **external user** inside your tenant. You exchange the API key for it.

Every platform call sends both.

### Step 4: Mint an access token [#step-4-mint-an-access-token]

`externalUserId` is any stable identifier your system uses for the end user, such as a plain string.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/auth/token" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "externalUserId": "user-123" }'
```

Response:

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi..."
  }
}
```

Keep the `accessToken` for API calls. Use the `refreshToken` to get a new access token when the first one expires.

### Step 5: Make an authenticated call [#step-5-make-an-authenticated-call]

Send both the API key and the access token. This lists Meta campaigns for one ad account:

```bash
curl "https://api.adlyfy.dev/api/v1/meta/campaigns?adAccountId=act_1234567890" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

Response:

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": "120000000001",
        "name": "Lead Gen - March",
        "status": "ACTIVE",
        "objective": "OUTCOME_LEADS"
      }
    ],
    "paging": {
      "before": "QVFI...",
      "after": "QVFI..."
    }
  }
}
```

## Response envelope [#response-envelope]

Every response, success or error, uses the same envelope.

Success:

```json
{
  "success": true,
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Validation failed",
    "details": ["adAccountId is required"]
  },
  "statusCode": 400,
  "path": "/api/v1/meta/campaigns",
  "timestamp": "2026-06-30T12:00:00.000Z"
}
```

Check `success` first. `error.code` is stable for code to branch on. `error.message` and `error.details` are for people.

## Interactive reference [#interactive-reference]

The [API reference](/docs/api) lists every endpoint with a playground. The gateway also serves its own Swagger UI at `https://api.adlyfy.dev/api`, and the OpenAPI JSON at `https://api.adlyfy.dev/api-json`.