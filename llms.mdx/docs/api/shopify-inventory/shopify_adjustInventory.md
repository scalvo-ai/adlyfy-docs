# Add to or take from stock (/docs/api/shopify-inventory/shopify_adjustInventory)

```json
{
  "paths": {
    "/api/v1/shopify/inventory/adjust": {
      "post": {
        "summary": "Add to or take from stock",
        "description": "Send your own `idempotencyKey` to make a repeat safe; without one, every call counts as a new change.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.inventoryAdjustQuantities`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_adjustInventory",
        "tags": [
          "Shopify - Inventory"
        ],
        "parameters": [
          {
            "name": "x-api-key",
            "in": "header",
            "description": "Your API key.",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "Authorization",
            "in": "header",
            "description": "Bearer and the access token of the external user.",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "adAccountId",
                  "input"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "input": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [InventoryAdjustQuantitiesInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/InventoryAdjustQuantitiesInput)."
                  },
                  "idempotencyKey": {
                    "type": "string"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "idempotencyKey": "restock-2027-01-05-shirt",
                    "input": {
                      "name": "available",
                      "reason": "received",
                      "changes": [
                        {
                          "inventoryItemId": "gid://shopify/InventoryItem/1234567890",
                          "locationId": "gid://shopify/Location/1234567890",
                          "delta": 5,
                          "changeFromQuantity": 25
                        }
                      ]
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Shopify's answer, whatever its status.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                }
              }
            }
          },
          "400": {
            "description": "A field is missing or wrong."
          },
          "401": {
            "description": "The API key or the access token is missing, wrong or expired."
          },
          "404": {
            "description": "This user has no store connected."
          },
          "409": {
            "description": "Another store is connected, or the store is not activated."
          },
          "424": {
            "description": "The store has to sign in again."
          }
        }
      }
    }
  }
}
```