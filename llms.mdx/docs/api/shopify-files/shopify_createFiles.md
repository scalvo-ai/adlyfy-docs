# Add files by URL (/docs/api/shopify-files/shopify_createFiles)

```json
{
  "paths": {
    "/api/v1/shopify/files": {
      "post": {
        "summary": "Add files by URL",
        "description": "Needs `write_files`.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.fileCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createFiles",
        "tags": [
          "Shopify - Files"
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
                  "files"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "files": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [FileCreateInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/FileCreateInput)."
                    }
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "files": [
                      {
                        "originalSource": "https://example.com/shirt.jpg",
                        "contentType": "IMAGE",
                        "alt": "Linen shirt"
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