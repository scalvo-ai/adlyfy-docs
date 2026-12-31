# Mark items as sent (/docs/api/shopify-orders/shopify_createFulfillment)

```json
{
  "paths": {
    "/api/v1/shopify/fulfillments": {
      "post": {
        "summary": "Mark items as sent",
        "description": "`fulfillment` names the fulfillment orders and, if you want, the tracking.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.fulfillmentCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createFulfillment",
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
                  "fulfillment"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "fulfillment": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [FulfillmentInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/FulfillmentInput)."
                  },
                  "message": {
                    "type": "string"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "fulfillment": {
                      "lineItemsByFulfillmentOrder": [
                        {
                          "fulfillmentOrderId": "gid://shopify/FulfillmentOrder/1234567890"
                        }
                      ],
                      "trackingInfo": {
                        "number": "1Z999",
                        "company": "UPS"
                      },
                      "notifyCustomer": false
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