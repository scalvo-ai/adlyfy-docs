# List customers (/docs/api/shopify-customers/shopify_listCustomers)

```json
{
  "paths": {
    "/api/v1/shopify/customers": {
      "get": {
        "summary": "List customers",
        "description": "Customer fields need Shopify's approval for protected customer data.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.customers`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_listCustomers",
        "tags": [
          "Shopify - Customers"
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
          },
          {
            "name": "first",
            "in": "query",
            "description": "Items in a page, 1 to 100.",
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 100,
              "default": 25
            }
          },
          {
            "name": "after",
            "in": "query",
            "description": "pageInfo.endCursor of the page before.",
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "query",
            "in": "query",
            "description": "Shopify's [search syntax](https://shopify.dev/docs/api/usage/search-syntax).",
            "schema": {
              "type": "string"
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