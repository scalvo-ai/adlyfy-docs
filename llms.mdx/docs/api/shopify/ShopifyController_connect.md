# Connect a store you signed in yourself (/docs/api/shopify/ShopifyController_connect)

```json
{
  "paths": {
    "/api/v1/shopify/connection": {
      "post": {
        "summary": "Connect a store you signed in yourself",
        "deprecated": false,
        "description": "For a service that runs Shopify's sign-in itself. Send either Shopify's one-time code, or the expiring token pair you hold; both must come from the Shopify app you registered in Adlyfy. The store is active at once. From then on only Adlyfy renews the pair.\n\nFor the usual sign-in, use POST /api/v1/connections with platform shopify.",
        "operationId": "ShopifyController_connect",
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
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "shop"
                ],
                "properties": {
                  "shop": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "code": {
                    "type": "string",
                    "description": "Shopify's one-time code, from its sign-in callback. Send this or token."
                  },
                  "token": {
                    "type": "object",
                    "description": "The current expiring token pair. Send this or code.",
                    "required": [
                      "accessToken",
                      "accessTokenExpiresAt",
                      "refreshToken",
                      "refreshTokenExpiresAt"
                    ],
                    "properties": {
                      "accessToken": {
                        "type": "string"
                      },
                      "accessTokenExpiresAt": {
                        "type": "string",
                        "format": "date-time"
                      },
                      "refreshToken": {
                        "type": "string"
                      },
                      "refreshTokenExpiresAt": {
                        "type": "string",
                        "format": "date-time"
                      },
                      "scope": {
                        "type": "string",
                        "description": "The granted scopes, separated by commas.",
                        "examples": [
                          "read_orders,read_products"
                        ]
                      }
                    }
                  }
                }
              },
              "examples": {
                "code": {
                  "summary": "With the one-time code",
                  "value": {
                    "shop": "your-store.myshopify.com",
                    "code": "CODE_FROM_SHOPIFY"
                  }
                },
                "token": {
                  "summary": "With the token pair",
                  "value": {
                    "shop": "your-store.myshopify.com",
                    "token": {
                      "accessToken": "shpat_...",
                      "accessTokenExpiresAt": "2026-12-29T16:00:00.000Z",
                      "refreshToken": "shprt_...",
                      "refreshTokenExpiresAt": "2027-03-29T15:00:00.000Z"
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "The store is connected and active.",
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
                        "connectionId": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
                        "shop": "your-store.myshopify.com",
                        "scopes": [
                          "read_orders",
                          "read_products"
                        ]
                      }
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "400": {
            "description": "Shopify did not accept the code or the token (SHOPIFY_GRANT_REFUSED), or a field is wrong (SHOPIFY_BAD_REQUEST, BAD_req).",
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
                        "code": "SHOPIFY_GRANT_REFUSED",
                        "message": "Shopify did not accept the sign-in. Start it again.",
                        "errorSource": "SHOPIFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 400,
                      "path": "/api/v1/shopify/connection"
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
          },
          "403": {
            "description": "Your app in Adlyfy is limited to a list of stores, and this one is not on it.",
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
                        "code": "SHOPIFY_STORE_NOT_ALLOWED",
                        "message": "This store is not on the list of stores this account's Shopify app may connect here.",
                        "errorSource": "ADLEFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 403,
                      "path": "/api/v1/shopify/connection"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "409": {
            "description": "Another external user holds this store (SHOPIFY_STORE_IN_USE), or this user holds another store (SHOPIFY_STORE_MISMATCH, with a token pair).",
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
                        "code": "SHOPIFY_STORE_IN_USE",
                        "message": "This store is already connected here for another user.",
                        "errorSource": "ADLEFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 409,
                      "path": "/api/v1/shopify/connection"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "502": {
            "description": "Shopify gave no answer. If the request was a change, it may or may not have been applied.",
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
                        "code": "SHOPIFY_UNREACHABLE",
                        "message": "Shopify gave no answer. If the request was a change, it may or may not have been applied.",
                        "errorSource": "SHOPIFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 502,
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