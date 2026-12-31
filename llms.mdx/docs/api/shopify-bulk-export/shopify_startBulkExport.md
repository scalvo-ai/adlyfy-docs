# Export a large amount of data (/docs/api/shopify-bulk-export/shopify_startBulkExport)

```json
{
  "paths": {
    "/api/v1/shopify/bulk-operations": {
      "post": {
        "summary": "Export a large amount of data",
        "description": "`query` is a GraphQL query without page sizes. When the export is `COMPLETED`, `url` holds one JSON object per line.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.bulkOperationRunQuery`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_startBulkExport",
        "tags": [
          "Shopify - Bulk export"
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
                  },
                  "groupObjects": {
                    "type": "boolean"
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "query": "{ products { edges { node { id title } } } }"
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