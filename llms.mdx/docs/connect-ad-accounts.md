# Connect an ad account (/docs/connect-ad-accounts)

Your users connect their own ad accounts through the platform's consent screen. Adlyfy runs the OAuth flow with your [developer app](/docs/developer-apps) and stores the tokens.

```
Your app ──POST /connections──▶ Adlyfy ──authUrl──▶ Your app
User ──opens authUrl──▶ Meta / Google / TikTok / Shopify consent
Platform ──callback──▶ Adlyfy ──redirect──▶ Your app (?connection=success)
Your app ──GET /connections──▶ ad accounts ──POST /ads-accounts/activate──▶ ready
```

## 1. Create the authorization URL [#1-create-the-authorization-url]

With the user's [access token](/docs/authentication), ask Adlyfy for the platform's consent URL. `redirect` is the page in your app the user lands on when the flow ends.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/connections" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "platform": "meta", "redirect": "https://yourapp.com/connections/done" }'
```

```json
{ "authUrl": "https://www.facebook.com/v19.0/dialog/oauth?client_id=...&state=..." }
```

`platform` is `meta`, `google`, `tiktok` or `shopify`. For Shopify also send the store as `shop`; see [Shopify](/docs/shopify).

## 2. Send the user to the consent screen [#2-send-the-user-to-the-consent-screen]

Open `authUrl` in the user's browser. They sign in to the platform and approve your app.

## 3. Handle the return [#3-handle-the-return]

Adlyfy finishes the token exchange and sends the browser to your `redirect` URL with the result:

| Query | Meaning |
| --- | --- |
| `?connection=success` | The connection is saved |
| `?connection=failed&reason=...` | The exchange failed; `reason` says why |
| `&error=...` | The user denied consent or the platform returned an error |

## 4. List the ad accounts [#4-list-the-ad-accounts]

```bash
curl "https://api.adlyfy.dev/api/v1/connections" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
      "platform": "meta",
      "adsAccounts": [
        { "adsAccount": { "accountId": "act_1234567890", "accountName": "Main Ad Account" } }
      ]
    }
  ]
}
```

For Google Ads, `GET /google/list-accessible-accounts` also shows each account's level (manager or client).

## 5. Activate an account [#5-activate-an-account]

Show the list to the user and activate the one they pick. Only active accounts return data.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/ads-accounts/activate" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "platform": "meta", "accountId": "act_1234567890" }'
```

```json
{
  "success": true,
  "data": { "accountId": "act_1234567890", "platform": "meta", "isActive": true, "alreadyActive": false, "overage": false }
}
```

Activating an active account again is safe and returns `alreadyActive: true`. A plan limit returns `402`; see [Errors and limits](/docs/errors).

## Check, deactivate or remove [#check-deactivate-or-remove]

| Call | Use |
| --- | --- |
| `GET /connections/status` | Whether each linked account still has a working connection |
| `POST /ads-accounts/deactivate` | Stop using an account and free its plan slot |
| `DELETE /connections/{connectionId}` | Revoke a connection |

When the status shows `connected: false`, the user revoked access or the platform token expired: run the flow again from step 1.