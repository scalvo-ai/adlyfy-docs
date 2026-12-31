# Charge for usage (/docs/api/shopify-app-billing/shopify_createUsageCharge)

```json
{
  "paths": {
    "/api/v1/shopify/billing/usage-records": {
      "post": {
        "summary": "Charge for usage",
        "description": "Charges the merchant with no further approval, up to the plan's capped amount. Send your own `idempotencyKey` to make a repeat safe.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.appUsageRecordCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createUsageCharge",
        "tags": [
          "Shopify - App billing"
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
                  "subscriptionLineItemId",
                  "price",
                  "description"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "subscriptionLineItemId": {
                    "type": "string"
                  },
                  "price": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [MoneyInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/MoneyInput)."
                  },
                  "description": {
                    "type": "string"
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
                    "subscriptionLineItemId": "gid://shopify/AppSubscriptionLineItem/1234567890?v=1&index=0",
                    "price": {
                      "amount": "1.00",
                      "currencyCode": "USD"
                    },
                    "description": "1,000 emails",
                    "idempotencyKey": "emails-2027-01-05"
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