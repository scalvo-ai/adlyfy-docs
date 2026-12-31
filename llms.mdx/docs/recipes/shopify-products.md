# Shopify products and stock (/docs/recipes/shopify-products)

Read the catalog and the stock of an active Shopify store. Send each query below to `POST /shopify/graphql`, as in [Shopify orders and customers](/docs/recipes/shopify-orders).

## Products [#products]

Needs `read_products`.

```graphql
query Products($after: String) {
  products(first: 50, after: $after, query: "status:active") {
    nodes {
      id
      title
      status
      totalInventory
      variants(first: 5) { nodes { id title sku price inventoryQuantity } }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

```json
{
  "id": "gid://shopify/Product/15802794868904",
  "title": "The Inventory Not Tracked Snowboard",
  "status": "ACTIVE",
  "totalInventory": 0,
  "variants": {
    "nodes": [
      {
        "id": "gid://shopify/ProductVariant/68382374166696",
        "title": "Default Title",
        "sku": "sku-untracked-1",
        "price": "949.95",
        "inventoryQuantity": 0
      }
    ]
  }
}
```

A product without options has one variant, called `Default Title`. Prices and stock belong to the variant.

## Stock per location [#stock-per-location]

Needs `read_products`, `read_inventory` and `read_locations`.

```graphql
query Stock($after: String) {
  productVariants(first: 50, after: $after) {
    nodes {
      displayName
      inventoryItem {
        id
        inventoryLevels(first: 5) {
          nodes {
            location { name }
            quantities(names: ["available", "on_hand"]) { name quantity }
          }
        }
      }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

```json
{
  "displayName": "The Videographer Snowboard - Default Title",
  "inventoryItem": {
    "id": "gid://shopify/InventoryItem/70370005745832",
    "inventoryLevels": {
      "nodes": [
        {
          "location": { "name": "Shop location" },
          "quantities": [{ "name": "available", "quantity": 49 }, { "name": "on_hand", "quantity": 50 }]
        }
      ]
    }
  }
}
```

`available` can still be sold; `on_hand` also includes items promised to open orders.

## Export everything [#export-everything]

For a whole catalog or years of orders, let Shopify prepare a file instead of reading page by page. An export costs no points and has no page limit; its query may name at most five lists, nested two levels deep.

**1. Start it.** Write the query with `edges { node { ... } }` and without `first`:

```graphql
mutation StartExport($query: String!) {
  bulkOperationRunQuery(query: $query) {
    bulkOperation { id status }
    userErrors { field message }
  }
}
```

```json
{
  "variables": {
    "query": "{ products { edges { node { id title variants { edges { node { id sku price } } } } } } }"
  }
}
```

**2. Ask until it is done**, every few seconds, while `status` is `CREATED` or `RUNNING`:

```graphql
query Export($id: ID!) {
  bulkOperation(id: $id) { status errorCode objectCount url }
}
```

**3. Download `url`.** It is a plain link, without Adlyfy's headers. Each line is one JSON object; children name their parent in `__parentId`:

```json
{"id":"gid://shopify/Product/15802794836136","title":"Gift Card"}
{"id":"gid://shopify/ProductVariant/68382374396072","sku":null,"price":"10.00","__parentId":"gid://shopify/Product/15802794836136"}
```