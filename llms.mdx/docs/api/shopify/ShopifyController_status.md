# Get the connected store (/docs/api/shopify/ShopifyController_status)

```json
{
  "paths": {
    "/api/v1/shopify/connection": {
      "get": {
        "summary": "Get the connected store",
        "deprecated": false,
        "description": "The store of this external user, its scopes, and whether the merchant must sign in again (needsReconnect). Without a store it returns connected: false. The tokens are never returned.",
        "operationId": "ShopifyController_status",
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
            "description": "The store, or connected: false.",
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
                        "connected": true,
                        "connectionId": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
                        "shop": "your-store.myshopify.com",
                        "isActive": true,
                        "needsReconnect": false,
                        "released": false,
                        "scopes": [
                          "read_orders",
                          "read_products"
                        ],
                        "accessTokenExpiresAt": "2026-12-29T20:53:27.108Z",
                        "refreshTokenExpiresAt": "2027-03-29T19:53:28.108Z"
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
                      "path": "/api/v1/shopify/connection"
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