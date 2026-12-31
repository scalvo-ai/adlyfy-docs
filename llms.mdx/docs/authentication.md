# Authentication (/docs/authentication)

Every call carries two credentials.

| Header | Value | Identifies |
| --- | --- | --- |
| `x-api-key` | Your tenant's API key | Your organization |
| `Authorization` | `Bearer <accessToken>` | One external user |

Only `POST /auth/token` works with the API key alone.

## Get a token for a user [#get-a-token-for-a-user]

Call this from your server whenever you need to act for one of your users. The first call for a new `externalUserId` creates that external user.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/auth/token" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "externalUserId": "user-123" }'
```

```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi..."
  }
}
```

The access token is short-lived. The refresh token lasts longer and is used only to get a new access token.

## Refresh the access token [#refresh-the-access-token]

When a call returns `401`, send the refresh token as the bearer token:

```bash
curl "https://api.adlyfy.dev/api/v1/auth/refresh-token" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_REFRESH_TOKEN"
```

```json
{
  "success": true,
  "data": { "accessToken": "eyJhbGciOi..." }
}
```

If the refresh also returns `401`, mint a new pair with `POST /auth/token`. Minting again for the same `externalUserId` returns the same external user, so nothing is lost.

## Keep the keys on your server [#keep-the-keys-on-your-server]

- The API key gives access to every external user in your tenant. Never ship it to a browser or a mobile app.
- Tokens are scoped to one external user. Store them with that user, or mint them on demand.