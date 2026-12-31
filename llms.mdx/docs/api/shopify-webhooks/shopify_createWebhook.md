# Subscribe to a store event (/docs/api/shopify-webhooks/shopify_createWebhook)

```json
{
  "paths": {
    "/api/v1/shopify/webhooks": {
      "post": {
        "summary": "Subscribe to a store event",
        "description": "Shopify sends the events straight to your `uri`, signed with your app's secret.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.webhookSubscriptionCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createWebhook",
        "tags": [
          "Shopify - Webhooks"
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
                  "topic",
                  "webhookSubscription"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "topic": {
                    "type": "string"
                  },
                  "webhookSubscription": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [WebhookSubscriptionInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/WebhookSubscriptionInput)."
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "topic": "ORDERS_CREATE",
                    "webhookSubscription": {
                      "uri": "https://your-app.example.com/shopify",
                      "format": "JSON"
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