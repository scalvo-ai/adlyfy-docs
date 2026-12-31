# Shopify (/docs/shopify)

Connect a merchant's store with your own Shopify app, then read and change it through one endpoint. Adlyfy keeps the store's tokens and renews them: Shopify's access tokens last an hour.

In Adlyfy a store is an ad account: its `accountId` is the store's address, such as `your-store.myshopify.com`. You list, activate and deactivate it like the accounts of the other platforms.

```
Your app ──POST /connections──▶ Adlyfy ──authUrl──▶ Your app
Merchant ──opens authUrl──▶ Shopify: approves your app
Shopify ──callback──▶ Adlyfy ──redirect──▶ Your app (?connection=success)
Your app ──POST /ads-accounts/activate──▶ ready
Your app ──POST /shopify/graphql──▶ orders, products, customers, stock
```

## 1. Register your Shopify app [#1-register-your-shopify-app]

Do this once. [Developer apps](/docs/developer-apps#shopify) has the steps: create the app in Shopify's Dev Dashboard, add Adlyfy's redirect URL, then save its client ID and secret in the Adlyfy portal.

## 2. Get the sign-in link [#2-get-the-sign-in-link]

With the user's [access token](/docs/authentication), send the store's address. `redirect` is the page in your app the merchant lands on at the end.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/connections" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "shopify",
    "shop": "your-store.myshopify.com",
    "redirect": "https://yourapp.com/connections/done"
  }'
```

```json
{ "authUrl": "https://your-store.myshopify.com/admin/oauth/authorize?client_id=...&redirect_uri=...&state=..." }
```

`shop` is the `.myshopify.com` address in lower case, not the store's own domain. Merchants find it in their Shopify admin under **Settings**, **Domains**.

<Callout type="warn">
Open `authUrl` only for the signed-in user you made it for. When the store already has your app, Shopify asks nothing and connects at once, so whoever opens the link connects their store to that user. If someone could pass the link on, [finish the sign-in yourself](#finish-the-sign-in-yourself).
</Callout>

## 3. Handle the return [#3-handle-the-return]

The merchant approves your app, and the browser comes back to your `redirect` URL with the result:

| Query | Meaning |
| --- | --- |
| `?connection=success` | The store is connected |
| `?connection=failed&reason=...` | The store is not connected; `reason` says why |
| `?connection=code&shop=...&code=...` | Only with `returnCode`: nothing is connected yet, see [below](#finish-the-sign-in-yourself) |

| `reason` | What to do |
| --- | --- |
| `shopify_store_in_use` | Another of your users holds this store. Disconnect it there first |
| `shopify_store_mismatch` | The browser came back with another store than `shop`. Send the store's main `.myshopify.com` address |
| `shopify_grant_refused` | Shopify refused the sign-in: the link was used twice, or the client secret in Adlyfy is wrong |
| `shopify_bad_request` | The answer was not signed by your app: check the client secret in Adlyfy |
| `shopify_store_not_allowed` | Your app in Adlyfy is limited to a list of stores, and this one is not on it |
| `shopify_unreachable` | Shopify did not answer. Start again |

### Finish the sign-in yourself [#finish-the-sign-in-yourself]

Add `"returnCode": true` to the request of step 2 when you want to be sure that the browser that comes back is the one that started. Adlyfy then checks Shopify's answer, connects nothing, and gives your `redirect` URL the store and Shopify's one-time code.

1. Before you open `authUrl`, put a random value in a cookie of the user's browser and in your `redirect` URL, such as `https://yourapp.com/connections/done?state=RANDOM`.
2. When the browser comes back, compare the two. If they differ, stop: someone else started this sign-in.
3. Send the store and the code from your server. The store is connected and active at once, so skip step 4.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/shopify/connection" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "shop": "your-store.myshopify.com", "code": "CODE" }'
```

The code works once and only for a short time. Keep it out of your logs.

## 4. Activate the store [#4-activate-the-store]

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/ads-accounts/activate" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "platform": "shopify", "accountId": "your-store.myshopify.com" }'
```

An active store counts in your plan like any other active account. One external user holds one store: connecting another store replaces the first, and a store belongs to one external user at a time.

## Installs that start at Shopify [#installs-that-start-at-shopify]

A Shopify app has one **App URL**. Shopify opens it after an install in the App Store, and each time a merchant clicks your app in their admin, whichever of your environments they came from. Point it at your product directly, or let Adlyfy take it and send each merchant to the right place.

1. In the Adlyfy portal, open your Shopify app, press **Replace Credentials** and set **Install link**: the page of your product that takes over.
2. Copy the **App URL** shown on the same page into a new version of your app in the Dev Dashboard, and release it.

Adlyfy checks Shopify's signature and passes the merchant on to your install link with Shopify's query unchanged (`shop`, `hmac`, `host`, `timestamp`). Nothing is connected yet: check `hmac` with your client secret, sign the merchant in to your product, then go on with [step 2](#2-get-the-sign-in-link).

### Send a merchant back to another address [#send-a-merchant-back-to-another-address]

To bring a merchant back to a test environment, or to any page other than the install link, send them to Shopify through Adlyfy with a signed note:

```js
const payload = Buffer.from(JSON.stringify({
  to: "https://staging.yourapp.com/shopify/start",  // where the merchant comes back
  next: "https://apps.shopify.com/your-app",        // the Shopify page to open now
  exp: Math.floor(Date.now() / 1000) + 15 * 60,     // Unix seconds
})).toString("base64url")
const signature = createHmac("sha256", SHOPIFY_CLIENT_SECRET).update(payload).digest("base64url")

redirect(`${APP_URL}/start?note=${payload}.${signature}`)
```

`APP_URL` is the one from the portal. Adlyfy keeps the note in the merchant's browser until Shopify opens the app, uses it once, and then sends them to `to` instead of the install link. `to` is an `https` address without a query; `http://localhost` works too. `next` is a page of Shopify: on `apps.shopify.com`, `admin.shopify.com` or a store's own `myshopify.com`.

## 5. Call Shopify [#5-call-shopify]

Two ways, on the same connection:

- **[Ready-made routes](#ready-made-routes)** for the everyday work: orders, customers, products, stock, discounts and more. No GraphQL to write.
- **`POST /shopify/graphql`** for anything else: one request to Shopify's [Admin GraphQL API](https://shopify.dev/docs/api/admin-graphql), which reaches everything your app has permission for.

### One GraphQL request [#one-graphql-request]

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/shopify/graphql" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "adAccountId": "your-store.myshopify.com",
    "apiVersion": "2026-10",
    "query": "{ shop { name currencyCode ianaTimezone } }"
  }'
```

```json
{
  "success": true,
  "data": {
    "status": 200,
    "headers": { "content-type": "application/json; charset=utf-8", "x-request-id": "fc95b110-..." },
    "body": {
      "data": { "shop": { "name": "Your Store", "currencyCode": "USD", "ianaTimezone": "America/New_York" } },
      "extensions": {
        "cost": {
          "requestedQueryCost": 1,
          "actualQueryCost": 1,
          "throttleStatus": { "maximumAvailable": 2000, "currentlyAvailable": 1999, "restoreRate": 100 }
        }
      }
    }
  }
}
```

| Field | Use |
| --- | --- |
| `adAccountId` | The connected, active store |
| `apiVersion` | Shopify's API version, such as `2026-10` |
| `query` | One GraphQL query or mutation |
| `variables` | Its variables, optional |

`data` is Shopify's own answer: its `status`, a few `headers` and its JSON as `body`. Numbers above 9,007,199,254,740,991 lose digits on the way: for a metafield that holds one, read `value` (text) instead of `jsonValue`.

Ready-made requests: [orders and customers](/docs/recipes/shopify-orders), [products and stock](/docs/recipes/shopify-products), [change a store](/docs/recipes/shopify-changes).

## Ready-made routes [#ready-made-routes]

Each route runs one fixed GraphQL request on the connected, active store (API version 2026-10) and answers like the GraphQL route: Shopify's `status`, `headers` and `body` in `data`. The [API reference](/docs/api) has every route's fields and an example body.

```bash
curl "https://api.adlyfy.dev/api/v1/shopify/orders?adAccountId=your-store.myshopify.com&first=50&query=financial_status:paid" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

- `GET` and `DELETE` name the store in the query string, `POST` and `PATCH` in the body.
- A list takes `first` (1 to 100, default 25), `after` (the `pageInfo.endCursor` of the page before) and `query` (Shopify's [search syntax](https://shopify.dev/docs/api/usage/search-syntax)).
- A stock change takes the `locationId` that holds the item: `GET /shopify/inventory-items/{id}` lists it.
- `{id}` is the number at the end of Shopify's id: `123` for `gid://shopify/Product/123`. Ids inside a body are the whole `gid://` text.
- A body carries the values of Shopify's own input types, so Shopify's reference applies to them. A field the route does not take is refused with `400`, never dropped.
- A change Shopify refuses comes back as success with `userErrors`; a missing permission as `body.errors` with `ACCESS_DENIED`. See [Errors](#errors).
- `POST /shopify/orders/{id}/refunds` and `/capture` move money and cannot be undone. Cancelling an order refunds nothing, but voids a payment that was authorised and not yet captured; completing a draft order marks the order as paid unless the draft has payment terms.
- The App billing routes are your app charging the store. The merchant approves a subscription or a one-time charge first; a usage charge needs no further approval.
- To put a product into a collection or take it out, send `collectionsToJoin` or `collectionsToLeave` to `PATCH /shopify/products/{id}`.

### Shop [#shop]

| Request | What it does |
|---|---|
| `GET /shopify/shop` | The store |

### Orders [#orders]

| Request | What it does |
|---|---|
| `GET /shopify/orders` | List orders |
| `GET /shopify/orders/count` | Count orders |
| `GET /shopify/orders/{id}` | One order with its lines, fulfillments and refunds |
| `PATCH /shopify/orders/{id}` | Change an order |
| `POST /shopify/orders/{id}/cancel` | Cancel an order |
| `POST /shopify/orders/{id}/close` | Archive an order |
| `POST /shopify/orders/{id}/open` | Take an order out of the archive |
| `GET /shopify/orders/{id}/fulfillment-orders` | What of an order is still to be sent, and from where |
| `POST /shopify/fulfillments` | Mark items as sent |
| `GET /shopify/abandoned-checkouts` | List abandoned checkouts |
| `GET /shopify/orders/{id}/transactions` | The payments of an order |
| `POST /shopify/orders/{id}/refunds` | Refund an order |
| `POST /shopify/orders/{id}/capture` | Capture an authorised payment |

### Draft orders [#draft-orders]

| Request | What it does |
|---|---|
| `GET /shopify/draft-orders` | List draft orders |
| `GET /shopify/draft-orders/{id}` | One draft order |
| `POST /shopify/draft-orders` | Create a draft order |
| `POST /shopify/draft-orders/{id}/complete` | Turn a draft order into an order |
| `DELETE /shopify/draft-orders/{id}` | Delete a draft order |

### Customers [#customers]

| Request | What it does |
|---|---|
| `GET /shopify/customers` | List customers |
| `GET /shopify/customers/count` | Count customers |
| `GET /shopify/customers/{id}` | One customer |
| `POST /shopify/customers` | Create a customer |
| `PATCH /shopify/customers/{id}` | Change a customer |
| `GET /shopify/segments` | List customer segments |

### Products [#products]

| Request | What it does |
|---|---|
| `GET /shopify/products` | List products |
| `GET /shopify/products/count` | Count products |
| `GET /shopify/products/{id}` | One product with its variants |
| `POST /shopify/products` | Create a product |
| `PATCH /shopify/products/{id}` | Change a product |
| `DELETE /shopify/products/{id}` | Delete a product |
| `POST /shopify/products/{id}/variants` | Add variants |
| `PATCH /shopify/products/{id}/variants` | Change variants: prices and stock settings |
| `POST /shopify/products/{id}/variants/delete` | Delete variants |
| `GET /shopify/variants` | List variants across all products |

### Collections [#collections]

| Request | What it does |
|---|---|
| `GET /shopify/collections` | List collections |
| `GET /shopify/collections/{id}` | One collection with its products |
| `POST /shopify/collections` | Create a collection |
| `PATCH /shopify/collections/{id}` | Change a collection |
| `DELETE /shopify/collections/{id}` | Delete a collection |

### Inventory [#inventory]

| Request | What it does |
|---|---|
| `GET /shopify/locations` | List locations |
| `GET /shopify/inventory-items` | List inventory items |
| `GET /shopify/inventory-items/{id}` | Stock of one item per location |
| `POST /shopify/inventory/set` | Set stock to a number |
| `POST /shopify/inventory/adjust` | Add to or take from stock |

### Discounts [#discounts]

| Request | What it does |
|---|---|
| `GET /shopify/discounts` | List code and automatic discounts |
| `POST /shopify/discounts/codes` | Create a discount code |
| `PATCH /shopify/discounts/codes/{id}` | Change a discount code |
| `POST /shopify/discounts/codes/{id}/activate` | Turn a discount code on |
| `POST /shopify/discounts/codes/{id}/deactivate` | Turn a discount code off |
| `DELETE /shopify/discounts/codes/{id}` | Delete a discount code |
| `POST /shopify/discounts/automatic` | Create an automatic discount |
| `DELETE /shopify/discounts/automatic/{id}` | Delete an automatic discount |

### Sales channels [#sales-channels]

| Request | What it does |
|---|---|
| `GET /shopify/publications` | List sales channels |
| `POST /shopify/products/{id}/publish` | Put a product on sales channels |
| `POST /shopify/products/{id}/unpublish` | Take a product off sales channels |

### Metafields and tags [#metafields-and-tags]

| Request | What it does |
|---|---|
| `POST /shopify/metafields` | Write custom fields |
| `POST /shopify/metafields/delete` | Delete custom fields |
| `POST /shopify/tags/add` | Add tags to a product, order, customer or draft order |
| `POST /shopify/tags/remove` | Remove tags |

### Files [#files]

| Request | What it does |
|---|---|
| `GET /shopify/files` | List files |
| `POST /shopify/files` | Add files by URL |
| `POST /shopify/files/delete` | Delete files |

### Themes [#themes]

| Request | What it does |
|---|---|
| `GET /shopify/themes` | List themes |
| `GET /shopify/themes/{id}/files` | The files of a theme |

### App billing [#app-billing]

| Request | What it does |
|---|---|
| `GET /shopify/billing` | The app's charges to this store |
| `POST /shopify/billing/subscriptions` | Ask the merchant to subscribe |
| `POST /shopify/billing/subscriptions/{id}/cancel` | Cancel the app's subscription |
| `POST /shopify/billing/one-time-charges` | Ask the merchant to pay once |
| `POST /shopify/billing/usage-records` | Charge for usage |
| `POST /shopify/billing/usage-cap` | Change the cap on usage charges |

### Reports [#reports]

| Request | What it does |
|---|---|
| `POST /shopify/reports` | Run a ShopifyQL report |

### Webhooks [#webhooks]

| Request | What it does |
|---|---|
| `GET /shopify/webhooks` | List the app's webhook subscriptions in the store |
| `POST /shopify/webhooks` | Subscribe to a store event |
| `PATCH /shopify/webhooks/{id}` | Change a webhook subscription |
| `DELETE /shopify/webhooks/{id}` | Remove a webhook subscription |

### Bulk export [#bulk-export]

| Request | What it does |
|---|---|
| `POST /shopify/bulk-operations` | Export a large amount of data |
| `GET /shopify/bulk-operations/{id}` | State and result of an export |
| `POST /shopify/bulk-operations/{id}/cancel` | Stop a running export |

## What you can read and change [#what-you-can-read-and-change]

Your app's scopes decide. You choose them in the Dev Dashboard; a merchant approves them when they connect.

| Data | Read | Change | Scope |
| --- | --- | --- | --- |
| Store details | `shop` | | none |
| Products, variants, collections | `products`, `productVariants`, `collections` | `productCreate`, `productUpdate`, `productVariantsBulkUpdate`, `collectionUpdate` | `read_products`, `write_products` |
| Stock | `inventoryItems`, `locations` | `inventorySetQuantities`, `inventoryAdjustQuantities` | `read_inventory`, `read_locations`, `write_inventory` |
| Orders and refunds | `orders`, `order`, `ordersCount` | `orderUpdate`, `orderCancel`, `refundCreate` | `read_orders`, `write_orders` |
| Abandoned checkouts | `abandonedCheckouts` | | `read_orders` |
| Customers | `customers`, `customer` | `customerCreate`, `customerUpdate` | `read_customers`, `write_customers` |
| Discounts | `discountNodes` | `discountCodeBasicCreate`, `discountAutomaticBasicCreate` | `read_discounts`, `write_discounts` |
| Draft orders | `draftOrders` | `draftOrderCreate`, `draftOrderComplete` | `read_draft_orders`, `write_draft_orders` |
| Shipping of an order | `order { fulfillmentOrders }` | `fulfillmentCreate` | `read_merchant_managed_fulfillment_orders`, `write_merchant_managed_fulfillment_orders` |
| Sales reports (ShopifyQL) | `shopifyqlQuery` | | `read_reports` |
| Files | `files` | `fileCreate` | `read_files`, `write_files` |
| Sales channels | `publications` | `publishablePublish` | `read_publications`, `write_publications` |
| Large exports | `bulkOperation` | `bulkOperationRunQuery` | the scope of what you export |
| Webhooks | `webhookSubscriptions` | `webhookSubscriptionCreate` | the scope of the topic |

Two permissions need Shopify's approval on top of the scope:

- **Orders older than 60 days** need `read_all_orders`.
- **Customer data** (customers, orders, sales reports) needs protected customer data access, which you request in the Dev Dashboard. Without it Shopify answers `This app is not approved to access the Customer object.`

The full list is in Shopify's [Admin GraphQL reference](https://shopify.dev/docs/api/admin-graphql).

## Errors [#errors]

Check three places, in this order.

**1. Adlyfy refused the request, or Shopify did not answer.** `success` is `false`, in the usual [envelope](/docs/errors):

| Status | `error.code` | What to do |
| --- | --- | --- |
| 400 | `BAD_req` | A field is wrong; `details` says which |
| 402 | `PLAN_LIMIT` | The plan limit is reached |
| 404 | `SHOPIFY_NOT_CONNECTED` | This user has no store: connect one |
| 409 | `SHOPIFY_STORE_NOT_ACTIVE` | Activate the store |
| 409 | `SHOPIFY_STORE_MISMATCH` | This user is connected to another store |
| 424 | `SHOPIFY_TOKEN_INVALID` | The merchant removed your app or its access ended: connect again |
| 502 | `SHOPIFY_UNREACHABLE` | No answer from Shopify. A change may or may not have been applied: read before you repeat it |
| 503 | `SHOPIFY_TOKEN_UNAVAILABLE` | Nothing was sent. Try again shortly |

**2. Shopify refused the request.** `success` is `true`; `data.status` is not `200`, or `data.body.errors` is filled:

```json
{
  "success": true,
  "data": {
    "status": 200,
    "body": {
      "errors": [
        {
          "message": "Access denied for draftOrders field. Required access: `read_draft_orders` access scope...",
          "path": ["draftOrders"],
          "extensions": { "code": "ACCESS_DENIED" }
        }
      ],
      "data": null
    }
  }
}
```

**3. Shopify refused a change.** The mutation's own `userErrors` is filled, and nothing was changed:

```json
{ "productUpdate": { "userErrors": [{ "field": ["title"], "message": "Title can't be blank" }] } }
```

Always ask for `userErrors { field message }` in a mutation.

## Rate limits [#rate-limits]

Shopify gives each store a budget of points for your app. A request costs points by what it asks for, and the budget refills every second:

| Store's plan | Points per second | Budget |
| --- | --- | --- |
| Standard | 100 | 2,000 |
| Advanced | 200 | 4,000 |
| Shopify Plus | 1,000 | 20,000 |

Every answer shows what is left in `extensions.cost.throttleStatus`. When it is used up, Shopify answers with the error code `THROTTLED` and does nothing: wait a second and send the request again. Adlyfy sends each request once and never repeats it for you.

One request may cost at most 1,000 points and return at most 250 items per list. For whole catalogs or years of orders, use a [large export](/docs/recipes/shopify-products#export-everything).

## API versions [#api-versions]

Shopify releases a version every three months (`2026-07`, `2026-10`) and keeps each for a year. A request that names a retired version is answered with the oldest one still supported, so fields can disappear: move to a newer version in time.

## Stores you already signed in [#stores-you-already-signed-in]

If your service runs Shopify's sign-in itself, hand the store over without asking the merchant again. Send the one-time `code` from Shopify's callback:

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/shopify/connection" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "shop": "your-store.myshopify.com", "code": "CODE_FROM_SHOPIFY" }'
```

Or the expiring token pair you hold:

```json
{
  "shop": "your-store.myshopify.com",
  "token": {
    "accessToken": "shpat_...",
    "accessTokenExpiresAt": "2026-12-29T16:00:00.000Z",
    "refreshToken": "shprt_...",
    "refreshTokenExpiresAt": "2027-03-29T15:00:00.000Z"
  }
}
```

```json
{
  "success": true,
  "data": {
    "connectionId": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
    "shop": "your-store.myshopify.com",
    "scopes": ["read_orders", "read_products"]
  }
}
```

The store is active at once; step 4 is not needed. The code or pair must come from the same Shopify app you registered in Adlyfy.

<Callout type="warn">
From then on only Adlyfy renews the pair. Shopify keeps one live pair per store and app: if your service renews it too, one of the two loses access.
</Callout>

## Check, disconnect or take back [#check-disconnect-or-take-back]

| Call | Use |
| --- | --- |
| `GET /shopify/connection` | The user's store, its scopes, and whether the merchant must sign in again |
| `DELETE /shopify/connection` | Disconnect the store and delete its tokens. Your app stays installed in the store |
| `POST /shopify/connection/release` | Take the store back: Adlyfy stops renewing and returns the token pair, so you go on without a new sign-in |

```json
{
  "success": true,
  "data": {
    "connected": true,
    "connectionId": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
    "shop": "your-store.myshopify.com",
    "isActive": true,
    "needsReconnect": false,
    "released": false,
    "scopes": ["read_orders", "read_products"],
    "accessTokenExpiresAt": "2026-12-29T20:53:27.108Z",
    "refreshTokenExpiresAt": "2027-03-29T19:53:28.108Z"
  }
}
```

When `needsReconnect` is `true`, the merchant removed your app or its access ended: run the flow again from step 2.

## Webhooks [#webhooks-1]

Adlyfy does not receive Shopify's webhooks. Subscribe your own address, in the Dev Dashboard or for one store with `webhookSubscriptionCreate`:

```json
{
  "adAccountId": "your-store.myshopify.com",
  "apiVersion": "2026-10",
  "query": "mutation Subscribe($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { field message } } }",
  "variables": {
    "topic": "ORDERS_CREATE",
    "input": { "uri": "https://yourapp.com/webhooks/shopify", "format": "JSON" }
  }
}
```

Shopify signs them with your app's client secret, so your service can check them itself.

When Shopify tells you that a merchant removed your app (`app/uninstalled`) or wants the store's data deleted (`shop/redact`), call `DELETE /shopify/connection` for that user. Adlyfy then deletes what it holds for the store.

## Replace the client secret [#replace-the-client-secret]

1. In the Dev Dashboard, generate a new secret. The old one keeps working.
2. In the Adlyfy portal, open your Shopify app, choose **Replace Credentials** and save the new secret. Merchants stay connected.
3. Wait eight days, so that every store's token is renewed with the new secret. A store you use is renewed within the hour, an unused one within a week.
4. Revoke the old secret in the Dev Dashboard.

<Callout type="warn">
Revoking the old secret earlier disconnects the stores that were not renewed yet. Saving another **client ID** disconnects every store: each merchant must connect again.
</Callout>