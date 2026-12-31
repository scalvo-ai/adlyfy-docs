# Concepts (/docs/concepts)

Adlyfy sits between your product and the platforms. Five objects make up everything you do with it.

```
Tenant (your organization)
 ├── API key
 ├── Developer apps (Meta, Google Ads, TikTok, Shopify)
 └── External users (your customers)
      └── Connections (one per platform)
           └── Ad accounts (discovered, then activated)
```

## Tenant [#tenant]

Your organization in Adlyfy. You create it when you sign up on the portal. It owns your API key, your developer apps and every external user. Team members you invite share it.

## API key [#api-key]

One key per tenant, sent as the `x-api-key` header on every call. It identifies your tenant. Keep it on your server: it never belongs in a browser or a mobile app.

## Developer apps [#developer-apps]

Adlyfy is bring-your-own-app. You register your own Meta, Google Ads, TikTok and Shopify developer apps, and Adlyfy runs OAuth with them. Your end users see your app's name on the platform's consent screen. See [Developer apps](/docs/developer-apps).

## External user [#external-user]

One of your customers, identified by an `externalUserId` that you choose, such as the user or account ID in your own database. Adlyfy creates the external user the first time you mint a token for that ID. Every connection and ad account belongs to one external user, so two of your customers never see each other's data.

## Connection [#connection]

The link between one external user and one platform, created when that user finishes the platform's OAuth consent. Adlyfy stores and refreshes the platform tokens. See [Connect an ad account](/docs/connect-ad-accounts).

## Ad account [#ad-account]

The ad accounts a connection can reach are discovered after consent. For Shopify the account is the store, one per connection. An account must be **activated** before Adlyfy returns its data or acts on it. Plans limit how many accounts can be active per platform. See [Errors and limits](/docs/errors).