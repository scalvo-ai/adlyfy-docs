# The files of a theme (/docs/api/shopify-themes/shopify_listThemeFiles)

```json
{
  "paths": {
    "/api/v1/shopify/themes/{id}/files": {
      "get": {
        "summary": "The files of a theme",
        "description": "`filenames`, such as `layout/theme.liquid`, narrows the list. Text files come with their content. Needs `read_themes`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.theme`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_listThemeFiles",
        "tags": [
          "Shopify - Themes"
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
            "description": "The number at the end of the gid://shopify/OnlineStoreTheme/… id.",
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
            "name": "filenames",
            "in": "query",
            "description": "A file name, such as layout/theme.liquid. Repeat it for more.",
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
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