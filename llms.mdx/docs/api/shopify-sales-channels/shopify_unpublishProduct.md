# Take a product off sales channels (/docs/api/shopify-sales-channels/shopify_unpublishProduct)

```json
{
  "paths": {
    "/api/v1/shopify/products/{id}/unpublish": {
      "post": {
        "summary": "Take a product off sales channels",
        "description": "Shopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.publishableUnpublish`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_unpublishProduct",
        "tags": [
          "Shopify - Sales channels"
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
            "description": "The number at the end of the gid://shopify/Product/… id.",
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": "1234567890"
              }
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
                  "input"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "input": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [PublicationInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/PublicationInput)."
                    }
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "input": [
                      {
                        "publicationId": "gid://shopify/Publication/1234567890"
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