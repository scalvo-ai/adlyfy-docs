# Refund an order (/docs/api/shopify-orders/shopify_refundOrder)

```json
{
  "paths": {
    "/api/v1/shopify/orders/{id}/refunds": {
      "post": {
        "summary": "Refund an order",
        "description": "Cannot be undone. `input` is Shopify's RefundInput: money goes back only for the payments that `transactions` or `refundMethods` name, each with the order's id filled in. Amounts and `currency` are the buyer's: take them from `presentmentMoney` in the order's transactions. Send your own `idempotencyKey` to make a repeat safe; without one, every call is a new refund. Needs `write_orders`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.refundCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_refundOrder",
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
                    "description": "Shopify's [RefundInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/RefundInput)."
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
                    "idempotencyKey": "refund-1001-damaged",
                    "input": {
                      "note": "Damaged on arrival",
                      "refundLineItems": [
                        {
                          "lineItemId": "gid://shopify/LineItem/1234567890",
                          "quantity": 1
                        }
                      ],
                      "transactions": [
                        {
                          "parentId": "gid://shopify/OrderTransaction/1234567890",
                          "gateway": "shopify_payments",
                          "kind": "REFUND",
                          "amount": "25.00"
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