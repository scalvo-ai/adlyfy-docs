# Cancel an order (/docs/api/shopify-orders/shopify_cancelOrder)

```json
{
  "paths": {
    "/api/v1/shopify/orders/{id}/cancel": {
      "post": {
        "summary": "Cancel an order",
        "description": "Cannot be undone. This route refunds nothing, but Shopify voids a payment that was authorised and not yet captured. To refund with the cancellation, send `orderCancel` with `refundMethod` through `/shopify/graphql`. Needs `write_orders`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.orderCancel`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_cancelOrder",
        "tags": [
          "Shopify - Orders"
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
          },
          {
            "name": "id",
            "in": "path",
            "required": true,
            "description": "The number at the end of the gid://shopify/Order/… id.",
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": "1234567890"
              }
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
                  "reason",
                  "restock"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "reason": {
                    "type": "string"
                  },
                  "restock": {
                    "type": "boolean"
                  },
                  "notifyCustomer": {
                    "type": "boolean"
                  },
                  "staffNote": {
                    "type": "string"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "reason": "CUSTOMER",
                    "restock": true,
                    "notifyCustomer": false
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