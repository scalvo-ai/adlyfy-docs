# Disconnect the store (/docs/api/shopify/ShopifyController_disconnect)

```json
{
  "paths": {
    "/api/v1/shopify/connection": {
      "delete": {
        "summary": "Disconnect the store",
        "deprecated": false,
        "description": "Deletes the tokens and everything else Adlyfy holds for the store. The app stays installed in the store. Safe to call again.",
        "operationId": "ShopifyController_disconnect",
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
            "description": "disconnected is false when there was no store.",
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
                        "disconnected": true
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