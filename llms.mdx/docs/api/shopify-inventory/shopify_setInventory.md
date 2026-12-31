# Set stock to a number (/docs/api/shopify-inventory/shopify_setInventory)

```json
{
  "paths": {
    "/api/v1/shopify/inventory/set": {
      "post": {
        "summary": "Set stock to a number",
        "description": "Send your own `idempotencyKey` to make a repeat safe; without one, every call counts as a new change.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.inventorySetQuantities`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_setInventory",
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
                    "description": "Shopify's [InventorySetQuantitiesInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/InventorySetQuantitiesInput)."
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
                    "idempotencyKey": "count-2027-01-05-shirt",
                    "input": {
                      "name": "available",
                      "reason": "correction",
                      "quantities": [
                        {
                          "inventoryItemId": "gid://shopify/InventoryItem/1234567890",
                          "locationId": "gid://shopify/Location/1234567890",
                          "quantity": 25,
                          "changeFromQuantity": 0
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