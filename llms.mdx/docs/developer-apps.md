# Developer apps (/docs/developer-apps)

Before your users can connect an ad account, register your own developer app for each platform you use. Add each app in the Adlyfy portal under its platform.

<Callout type="info">
Your app works for accounts you and your testers manage as soon as it is created. Platform review is needed only before other businesses use it.
</Callout>

## Redirect URIs [#redirect-uris]

Each platform sends the user back to Adlyfy after consent. Add the matching URI to your app's allowed redirect URIs:

| Platform | Redirect URI |
| --- | --- |
| Meta | `https://api.adlyfy.dev/api/v1/meta/redirect/callback` |
| Google Ads | `https://api.adlyfy.dev/api/v1/google/redirect/callback` |
| TikTok | `https://api.adlyfy.dev/api/v1/tiktok/redirect/callback` |
| Shopify | `https://api.adlyfy.dev/api/v1/shopify/redirect/callback` |

The portal shows the same URI when you add an app.

## Meta [#meta]

1. Create an app of type **Business** in [Meta for Developers](https://developers.facebook.com/apps).
2. Add the **Marketing API** and **Facebook Login for Business** products.
3. In Facebook Login for Business settings, add the Meta redirect URI to **Valid OAuth Redirect URIs**.
4. In the portal, enter:

| Field | Where to find it | Required |
| --- | --- | --- |
| App ID | App settings, Basic | Yes |
| App secret | App settings, Basic | Yes |
| Configuration ID | Facebook Login for Business, Configurations | No |

Adlyfy asks for `ads_management`, `ads_read` and `pages_show_list`.

## Google Ads [#google-ads]

1. In [Google Cloud Console](https://console.cloud.google.com), create an OAuth client of type **Web application** and add the Google redirect URI.
2. Enable the **Google Ads API** for the project.
3. Get a developer token from the API Center of your Google Ads manager account. A new token has test access; apply for Basic access to reach live accounts.
4. In the portal, enter:

| Field | Where to find it | Required |
| --- | --- | --- |
| Client ID | Cloud Console, Credentials | Yes |
| Client secret | Cloud Console, Credentials | Yes |
| Developer token | Google Ads, API Center | Yes |

Adlyfy asks for the `adwords` scope plus the user's basic profile and email.

## TikTok [#tiktok]

1. Create a developer app in the [TikTok API for Business](https://business-api.tiktok.com/portal) portal.
2. Set the app's **Advertiser redirect URL** to the TikTok redirect URI.
3. Select the permission scopes your product needs, such as Ad Account Management, Ads Management and Reporting.
4. In the portal, enter:

| Field | Where to find it | Required |
| --- | --- | --- |
| App ID | App details | Yes |
| App secret | App details | Yes |

## Shopify [#shopify]

1. In Shopify's [Dev Dashboard](https://dev.shopify.com/dashboard), create an app, or open the one you have.
2. Create a version of the app and set:
   - **Scopes**: what your product reads and changes, such as `read_products,read_orders`. See [what each scope opens](/docs/shopify#what-you-can-read-and-change).
   - **App URL**: the page of your product that opens when a merchant installs your app or clicks it in Shopify. With more than one environment, let [Adlyfy take it](/docs/shopify#installs-that-start-at-shopify).
   - **Allowed redirection URL(s)**: the Shopify redirect URI.
   - **Use legacy install flow**: off.
3. Click **Release**.
4. For customer or order data, open the app's **Settings**, **Access requests**, and ask for protected customer data.
5. In the portal, enter:

| Field | Where to find it | Required |
| --- | --- | --- |
| Client ID | Settings, Credentials | Yes |
| Client secret | Settings, Credentials | Yes |
| Install link | Your own page for [installs that start at Shopify](/docs/shopify#installs-that-start-at-shopify) | No |

Adlyfy asks for the scopes of the app's released version. When you release a version with more scopes, merchants approve them the next time they open your app or connect.

To try it, connect a development store of your own. Next: [connect a store](/docs/shopify#2-get-the-sign-in-link).