# Delete a draft order (/docs/api/shopify-draft-orders/shopify_deleteDraftOrder)

```json
{
  "paths": {
    "/api/v1/shopify/draft-orders/{id}": {
      "delete": {
        "summary": "Delete a draft order",
        "description": "Shopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.draftOrderDelete`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_deleteDraftOrder",
        "tags": [
          "Shopify - Draft orders"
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
            "description": "The number at the end of the gid://shopify/DraftOrder/… id.",
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": "1234567890"
              }
            }
          },
          {
            "name": "adAccountId",
            "in": "query",
            "required": true,
            "description": "The store, such as your-store.myshopify.com.",
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": "your-store.myshopify.com"
              }
            }
          }
        ],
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