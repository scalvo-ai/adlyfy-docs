# Ask the merchant to subscribe (/docs/api/shopify-app-billing/shopify_createAppSubscription)

```json
{
  "paths": {
    "/api/v1/shopify/billing/subscriptions": {
      "post": {
        "summary": "Ask the merchant to subscribe",
        "description": "Nothing is charged until the merchant approves at `confirmationUrl`. `test: true` makes a test charge.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.appSubscriptionCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createAppSubscription",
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
                  "lineItems",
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
                  "lineItems": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [AppSubscriptionLineItemInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/AppSubscriptionLineItemInput)."
                    }
                  },
                  "returnUrl": {
                    "type": "string"
                  },
                  "test": {
                    "type": "boolean"
                  },
                  "trialDays": {
                    "type": "integer"
                  },
                  "replacementBehavior": {
                    "type": "string"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "name": "Pro",
                    "returnUrl": "https://your-app.example.com/billing/done",
                    "test": true,
                    "lineItems": [
                      {
                        "plan": {
                          "appRecurringPricingDetails": {
                            "price": {
                              "amount": "29.00",
                              "currencyCode": "USD"
                            },
                            "interval": "EVERY_30_DAYS"
                          }
                        }
                      }
                    ]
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