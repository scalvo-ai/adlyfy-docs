# Change a Shopify store (/docs/recipes/shopify-changes)

Create products, set prices and stock, and make discounts in an active Shopify store. Send each request to `POST /shopify/graphql`, with the values in `variables`.

<Callout type="warn">
These requests change the merchant's live store. Ask for `userErrors` every time: when it is not empty, nothing was changed.
</Callout>

## Create a product [#create-a-product]

Needs `write_products`. `DRAFT` keeps it hidden from shoppers.

```bash
curl -X POST "https://api.adlyfy.dev/api/v1/shopify/graphql" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "adAccountId": "your-store.myshopify.com",
    "apiVersion": "2026-10",
    "query": "mutation CreateProduct($product: ProductCreateInput!) { productCreate(product: $product) { product { id title status variants(first: 1) { nodes { id inventoryItem { id } } } } userErrors { field message } } }",
    "variables": { "product": { "title": "Linen shirt", "status": "DRAFT", "tags": ["summer"] } }
  }'
```

```json
{
  "productCreate": {
    "product": {
      "id": "gid://shopify/Product/15944280047784",
      "title": "Linen shirt",
      "status": "DRAFT",
      "variants": {
        "nodes": [
          {
            "id": "gid://shopify/ProductVariant/68651039883432",
            "inventoryItem": { "id": "gid://shopify/InventoryItem/70639987523752" }
          }
        ]
      }
    },
    "userErrors": []
  }
}
```

This and the answers below are the `data.body.data` part of the response.

## Update a product [#update-a-product]

Needs `write_products`. Send only what changes.

```graphql
mutation UpdateProduct($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id title status }
    userErrors { field message }
  }
}
```

```json
{ "product": { "id": "gid://shopify/Product/15944280047784", "title": "Linen shirt, washed" } }
```

## Set a price [#set-a-price]

Needs `write_products`. Prices belong to the variant; up to 250 variants of one product in a request.

```graphql
mutation SetPrice($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants) {
    productVariants { id price compareAtPrice }
    userErrors { field message }
  }
}
```

```json
{
  "productId": "gid://shopify/Product/15944280047784",
  "variants": [
    { "id": "gid://shopify/ProductVariant/68651039883432", "price": "39.00", "compareAtPrice": "49.00" }
  ]
}
```

## Set the stock [#set-the-stock]

Needs `write_inventory`. `changeFromQuantity` is the number you last read: if the stock moved since, Shopify refuses the change instead of overwriting it. `key` is your own unique ID of this change, so sending it twice changes the stock once.

```graphql
mutation SetStock($input: InventorySetQuantitiesInput!, $key: String!) {
  inventorySetQuantities(input: $input) @idempotent(key: $key) {
    inventoryAdjustmentGroup { changes { name delta } }
    userErrors { field message code }
  }
}
```

```json
{
  "key": "stock-count-118",
  "input": {
    "name": "available",
    "reason": "correction",
    "referenceDocumentUri": "gid://your-app/StockCount/118",
    "quantities": [
      {
        "inventoryItemId": "gid://shopify/InventoryItem/70639987523752",
        "locationId": "gid://shopify/Location/90621673640",
        "quantity": 25,
        "changeFromQuantity": 0
      }
    ]
  }
}
```

```json
{
  "inventorySetQuantities": {
    "inventoryAdjustmentGroup": {
      "changes": [{ "name": "available", "delta": 25 }, { "name": "on_hand", "delta": 25 }]
    },
    "userErrors": []
  }
}
```

Get the location IDs with `{ locations(first: 50) { nodes { id name isActive } } }`.

## Create a discount code [#create-a-discount-code]

Needs `write_discounts`. `0.1` is 10%.

```graphql
mutation CreateCode($discount: DiscountCodeBasicInput!) {
  discountCodeBasicCreate(basicCodeDiscount: $discount) {
    codeDiscountNode { id }
    userErrors { field message }
  }
}
```

```json
{
  "discount": {
    "title": "Summer 10",
    "code": "SUMMER10",
    "startsAt": "2027-06-01T00:00:00Z",
    "endsAt": "2027-06-30T00:00:00Z",
    "context": { "all": "ALL" },
    "customerGets": { "value": { "percentage": 0.1 }, "items": { "all": true } }
  }
}
```

## When a change fails [#when-a-change-fails]

A refused change comes back with `userErrors`:

```json
{ "userErrors": [{ "field": ["title"], "message": "Title can't be blank" }] }
```

After a `502` with `SHOPIFY_UNREACHABLE` you cannot know whether the change was made. Read the object first, then decide whether to send it again.