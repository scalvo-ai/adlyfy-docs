# Run a ShopifyQL report (/docs/api/shopify-reports/shopify_runReport)

```json
{
  "paths": {
    "/api/v1/shopify/reports": {
      "post": {
        "summary": "Run a ShopifyQL report",
        "description": "Sales, orders, sessions and more, as in the store analytics. Needs `read_reports`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.shopifyqlQuery`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_runReport",
        "tags": [
          "Shopify - Reports"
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
                  "query"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "query": {
                    "type": "string"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "query": "FROM sales SHOW total_sales, orders TIMESERIES day SINCE -7d"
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