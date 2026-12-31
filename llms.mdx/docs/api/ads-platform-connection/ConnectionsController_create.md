# Generate OAuth authorization URL (/docs/api/ads-platform-connection/ConnectionsController_create)

```json
{
  "paths": {
    "/api/v1/connections": {
      "post": {
        "summary": "Generate OAuth authorization URL",
        "deprecated": false,
        "description": "Creates the provider-specific authorization URL for a new connection owned by the authenticated external user. For Shopify, also send the store as shop (on the QA API for now).",
        "operationId": "ConnectionsController_create",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "x-api-key",
            "in": "header",
            "description": "Tenant API key used to resolve the tenant before external-user authorization.",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "Authorization",
            "in": "header",
            "description": "",
            "required": false,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateConnectionDto"
              },
              "examples": {
                "meta": {
                  "summary": "Meta",
                  "value": {
                    "platform": "meta",
                    "redirect": "https://yourapp.com/connections/done"
                  }
                },
                "shopify": {
                  "summary": "Shopify",
                  "value": {
                    "platform": "shopify",
                    "shop": "your-store.myshopify.com",
                    "redirect": "https://yourapp.com/connections/done"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Provider authorization URL for the requested platform.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/AuthUrlDto"
                    }
                  ],
                  "examples": [
                    {
                      "authUrl": "https://www.facebook.com/v19.0/dialog/oauth?client_id=1234567890&redirect_uri=https%3A%2F%2Fapi.adlyfy.dev%2Fapi%2Fv1%2Fmeta%2Fredirect%2Fcallback&state=eyJ0ZW5hbnRJZCI6Ii4uLiJ9"
                    }
                  ]
                }
              }
            },
            "headers": {}
          },
          "400": {
            "description": "Bad request — malformed input or failed validation.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StandardErrorEnvelopeDto"
                }
              }
            },
            "headers": {}
          },
          "401": {
            "description": "Unauthorized — missing, invalid, or expired credentials.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StandardErrorEnvelopeDto"
                }
              }
            },
            "headers": {}
          },
          "403": {
            "description": "Forbidden — the principal is not allowed to perform this action.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StandardErrorEnvelopeDto"
                }
              }
            },
            "headers": {}
          },
          "404": {
            "description": "Not found — the requested resource does not exist or is not visible to the tenant.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StandardErrorEnvelopeDto"
                }
              }
            },
            "headers": {}
          },
          "500": {
            "description": "",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StandardErrorEnvelopeDto"
                }
              }
            },
            "headers": {}
          }
        },
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271942-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateConnectionDto": {
        "type": "object",
        "properties": {
          "platform": {
            "type": "string",
            "enum": [
              "meta",
              "google",
              "tiktok",
              "shopify"
            ]
          },
          "shop": {
            "type": "string",
            "description": "Shopify only, and required for it. The store's myshopify.com address, in lower case.",
            "examples": [
              "your-store.myshopify.com"
            ]
          },
          "returnCode": {
            "type": "boolean",
            "description": "Shopify only. With true, your redirect gets connection=code with shop and Shopify's one-time code, and nothing is connected yet. Check that this browser started the sign-in, then send both to POST /shopify/connection.",
            "examples": [
              true
            ]
          },
          "redirect": {
            "type": "string",
            "description": "Frontend URL the provider OAuth callback should redirect the browser back to once the connection flow completes.",
            "examples": [
              "https://app.adlyft.com/connections/callback"
            ]
          }
        },
        "required": [
          "platform"
        ]
      },
      "AuthUrlDto": {
        "type": "object",
        "properties": {
          "authUrl": {
            "type": "string",
            "description": "Provider authorization URL to redirect the external user to.",
            "examples": [
              "https://accounts.google.com/o/oauth2/v2/auth?..."
            ]
          }
        },
        "required": [
          "authUrl"
        ]
      },
      "StandardErrorEnvelopeDto": {
        "type": "object",
        "properties": {
          "statusCode": {
            "type": "number",
            "description": "HTTP status code of the error.",
            "examples": [
              400
            ]
          },
          "message": {
            "description": "Human-readable error message. For validation failures this is an array of messages (one per failed constraint).",
            "oneOf": [
              {
                "type": "string"
              },
              {
                "type": "array",
                "items": {
                  "type": "string"
                }
              }
            ],
            "examples": [
              "Invalid or expired token"
            ]
          },
          "error": {
            "type": "string",
            "description": "Short error label associated with the status code.",
            "examples": [
              "Bad Request"
            ]
          }
        },
        "required": [
          "statusCode",
          "message"
        ]
      }
    }
  }
}
```