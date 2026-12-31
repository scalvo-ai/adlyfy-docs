# Ask the merchant to pay once (/docs/api/shopify-app-billing/shopify_createOneTimeCharge)

```json
{
  "paths": {
    "/api/v1/shopify/billing/one-time-charges": {
      "post": {
        "summary": "Ask the merchant to pay once",
        "description": "Nothing is charged until the merchant approves at `confirmationUrl`. `test: true` makes a test charge.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.appPurchaseOneTimeCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createOneTimeCharge",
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
                  "name",
                  "price",
                  "returnUrl"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "name": {
                    "type": "string"
                  },
                  "price": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [MoneyInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/MoneyInput)."
                  },
                  "returnUrl": {
                    "type": "string"
                  },
                  "test": {
                    "type": "boolean"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "name": "Setup",
                    "price": {
                      "amount": "50.00",
                      "currencyCode": "USD"
                    },
                    "returnUrl": "https://your-app.example.com/billing/done",
                    "test": true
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