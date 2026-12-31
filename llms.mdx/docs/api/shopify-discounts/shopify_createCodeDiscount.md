# Create a discount code (/docs/api/shopify-discounts/shopify_createCodeDiscount)

```json
{
  "paths": {
    "/api/v1/shopify/discounts/codes": {
      "post": {
        "summary": "Create a discount code",
        "description": "Shopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.discountCodeBasicCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createCodeDiscount",
        "tags": [
          "Shopify - Discounts"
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
                  "basicCodeDiscount"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "basicCodeDiscount": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [DiscountCodeBasicInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/DiscountCodeBasicInput)."
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "basicCodeDiscount": {
                      "title": "Welcome 10",
                      "code": "WELCOME10",
                      "startsAt": "2027-01-01T00:00:00Z",
                      "context": {
                        "all": "ALL"
                      },
                      "customerGets": {
                        "value": {
                          "percentage": 0.1
                        },
                        "items": {
                          "all": true
                        }
                      }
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