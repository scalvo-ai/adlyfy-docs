# Change a product (/docs/api/shopify-products/shopify_updateProduct)

```json
{
  "paths": {
    "/api/v1/shopify/products/{id}": {
      "patch": {
        "summary": "Change a product",
        "description": "`collectionsToJoin` and `collectionsToLeave`, lists of collection gids, put it into collections or take it out.\n\nShopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.productUpdate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_updateProduct",
        "tags": [
          "Shopify - Products"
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
                  "adAccountId"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "product": {
                    "type": "object",
                    "additionalProperties": true,
                    "description": "Shopify's [ProductUpdateInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ProductUpdateInput)."
                  },
                  "media": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [CreateMediaInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/CreateMediaInput)."
                    }
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "product": {
                      "title": "Linen shirt, washed",
                      "tags": [
                        "summer"
                      ]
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