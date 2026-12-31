# Take a store back (/docs/api/shopify/ShopifyController_release)

```json
{
  "paths": {
    "/api/v1/shopify/connection/release": {
      "post": {
        "summary": "Take a store back",
        "deprecated": false,
        "description": "Adlyfy stops using and renewing the token pair and returns it, so your own service goes on with it and the merchant does not sign in again. Can be repeated until the store is disconnected. Treat the answer as a secret.",
        "operationId": "ShopifyController_release",
        "tags": [
          "Shopify"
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
        "responses": {
          "200": {
            "description": "The current token pair.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": true,
                      "data": {
                        "shop": "your-store.myshopify.com",
                        "accessToken": "shpat_...",
                        "accessTokenExpiresAt": "2026-12-29T16:00:00.000Z",
                        "refreshToken": "shprt_...",
                        "refreshTokenExpiresAt": "2027-03-29T15:00:00.000Z",
                        "scopes": [
                          "read_orders",
                          "read_products"
                        ],
                        "needsReconnect": false
                      }
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "401": {
            "description": "The API key or the access token is missing, wrong or expired.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "UNAUTHORIZED",
                        "message": "Invalid or expired token"
                      },
                      "timestamp": "2026-12-29T21:00:37.904Z",
                      "statusCode": 401,
                      "path": "/api/v1/shopify/connection/release"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "404": {
            "description": "No Shopify store is connected for this user.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_NOT_CONNECTED",
                        "message": "No Shopify store is connected for this user.",
                        "errorSource": "ADLEFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 404,
                      "path": "/api/v1/shopify/connection/release"
                    }
                  }
                }
              }
            },
            "headers": {}
          }
        },
        "security": []
      }
    }
  }
}
```