# Add variants (/docs/api/shopify-products/shopify_createVariants)

```json
{
  "paths": {
    "/api/v1/shopify/products/{id}/variants": {
      "post": {
        "summary": "Add variants",
        "description": "Shopify's answer is in `data` (`status`, `headers`, `body`); the result is under `data.body.data.productVariantsBulkCreate`. See the [Shopify guide](/docs/shopify#errors) for errors.",
        "operationId": "shopify_createVariants",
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
                  "adAccountId",
                  "variants"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "variants": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "additionalProperties": true,
                      "description": "Shopify's [ProductVariantsBulkInput](https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ProductVariantsBulkInput)."
                    }
                  }
                }
              },
              "examples": {
                "default": {
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "variants": [
                      {
                        "optionValues": [
                          {
                            "optionName": "Title",
                            "name": "Large"
                          }
                        ],
                        "price": "45.00"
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