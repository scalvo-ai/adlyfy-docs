# Create a draft order (/docs/api/shopify-draft-orders/shopify_createDraftOrder)

```json
{
  "paths": {
    "/api/v1/shopify/draft-orders": {
      "post": {
        "summary": "Create a draft order",
        "description": "Needs `write_draft_orders`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.draftOrderCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createDraftOrder",
        "tags": [
          "Shopify - Draft orders"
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
                    "description": "Shopify's [DraftOrderInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/DraftOrderInput)."
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "input": {
                      "email": "buyer@example.com",
                      "lineItems": [
                        {
                          "variantId": "gid://shopify/ProductVariant/1234567890",
                          "quantity": 1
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