# Write custom fields (/docs/api/shopify-metafields-and-tags/shopify_setMetafields)

```json
{
  "paths": {
    "/api/v1/shopify/metafields": {
      "post": {
        "summary": "Write custom fields",
        "description": "Shopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.metafieldsSet`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_setMetafields",
        "tags": [
          "Shopify - Metafields and tags"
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
                  "metafields"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "metafields": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [MetafieldsSetInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/MetafieldsSetInput)."
                    }
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "metafields": [
                      {
                        "ownerId": "gid://shopify/Product/1234567890",
                        "namespace": "custom",
                        "key": "fabric",
                        "type": "single_line_text_field",
                        "value": "Linen"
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