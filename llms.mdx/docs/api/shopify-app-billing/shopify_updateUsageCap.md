# Change the cap on usage charges (/docs/api/shopify-app-billing/shopify_updateUsageCap)

```json
{
  "paths": {
    "/api/v1/shopify/billing/usage-cap": {
      "post": {
        "summary": "Change the cap on usage charges",
        "description": "The merchant approves the new cap at `confirmationUrl`. `id` is the whole gid of the usage line item.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.appSubscriptionLineItemUpdate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_updateUsageCap",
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
                  "id",
                  "cappedAmount"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "id": {
                    "type": "string"
                  },
                  "cappedAmount": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [MoneyInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/MoneyInput)."
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "id": "gid://shopify/AppSubscriptionLineItem/1234567890?v=1&index=0",
                    "cappedAmount": {
                      "amount": "500.00",
                      "currencyCode": "USD"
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