# Shopify orders and customers (/docs/recipes/shopify-orders)

Read orders, customers and sales of an active Shopify store. Every request goes to `POST /shopify/graphql`; only `query` and `variables` change. See [Shopify](/docs/shopify) for connecting a store.

## Orders [#orders]

Needs `read_orders`. Orders older than 60 days also need `read_all_orders`.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/shopify/graphql" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "adAccountId": "your-store.myshopify.com",
  "apiVersion": "2026-10",
  "query": "query Orders($after: String) { orders(first: 50, after: $after, sortKey: CREATED_AT, query: \"created_at:>=2026-12-01\") { nodes { id name createdAt displayFinancialStatus currentTotalPriceSet { shopMoney { amount currencyCode } } lineItems(first: 5) { nodes { title quantity } } } pageInfo { hasNextPage endCursor } } }",
  "variables": { "after": null }
}
JSON
```

The same query, readable:

```graphql
query Orders($after: String) {
  orders(first: 50, after: $after, sortKey: CREATED_AT, query: "created_at:>=2026-12-01") {
    nodes {
      id
      name
      createdAt
      displayFinancialStatus
      currentTotalPriceSet { shopMoney { amount currencyCode } }
      lineItems(first: 5) { nodes { title quantity } }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

```json
{
  "success": true,
  "data": {
    "status": 200,
    "headers": { "content-type": "application/json; charset=utf-8" },
    "body": {
      "data": {
        "orders": {
          "nodes": [
            {
              "id": "gid://shopify/Order/19304064417960",
              "name": "#1001",
              "createdAt": "2026-12-29T16:12:41Z",
              "displayFinancialStatus": "PAID",
              "currentTotalPriceSet": { "shopMoney": { "amount": "885.95", "currencyCode": "CAD" } },
              "lineItems": { "nodes": [{ "title": "The Videographer Snowboard", "quantity": 1 }] }
            }
          ],
          "pageInfo": { "hasNextPage": true, "endCursor": "eyJsYXN0X2lkIjoxOTMwNDA2..." }
        }
      }
    }
  }
}
```

**Next page:** while `hasNextPage` is `true`, send the same request with `"variables": { "after": "<endCursor>" }`.

**Only what changed:** keep the time of your last run and ask for orders updated since, oldest first:

```graphql
query Changed($after: String) {
  orders(first: 50, after: $after, sortKey: UPDATED_AT, query: "updated_at:>='2026-12-29T00:00:00Z'") {
    nodes { id name updatedAt totalRefundedSet { shopMoney { amount currencyCode } } }
    pageInfo { hasNextPage endCursor }
  }
}
```

**How many:**

```graphql
{ ordersCount(query: "created_at:>=2026-12-01") { count precision } }
```

`current...` amounts are after refunds and edits; `original...` amounts are as the order was placed. `shopMoney` is in the store's currency. Shopify returns amounts as strings.

## Customers [#customers]

Needs `read_customers` and protected customer data access.

```graphql
query Customers($after: String) {
  customers(first: 50, after: $after, sortKey: UPDATED_AT, reverse: true) {
    nodes { id displayName numberOfOrders amountSpent { amount currencyCode } }
    pageInfo { hasNextPage endCursor }
  }
}
```

```json
{
  "id": "gid://shopify/Customer/31695432384680",
  "displayName": "Karine Ruby",
  "numberOfOrders": "1",
  "amountSpent": { "amount": "699.95", "currencyCode": "CAD" }
}
```

## Sales per day [#sales-per-day]

Shopify's own report numbers, in [ShopifyQL](https://shopify.dev/docs/api/shopifyql). Needs `read_reports` and protected customer data access.

```graphql
{
  shopifyqlQuery(query: "FROM sales SHOW total_sales, orders TIMESERIES day SINCE -7d UNTIL today ORDER BY day") {
    tableData { columns { name dataType } rows }
    parseErrors
  }
}
```

```json
{
  "shopifyqlQuery": {
    "tableData": {
      "columns": [
        { "name": "day", "dataType": "DAY_TIMESTAMP" },
        { "name": "total_sales", "dataType": "MONEY" },
        { "name": "orders", "dataType": "INTEGER" }
      ],
      "rows": [{ "day": "2026-12-29", "total_sales": "2215.85", "orders": "3" }]
    },
    "parseErrors": []
  }
}
```

A mistake in the report's text is not an error of the request: look at `parseErrors`.