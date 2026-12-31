# Check connection status (/docs/api/ads-platform-connection/ConnectionsController_isConnected)

```json
{
  "paths": {
    "/api/v1/connections/status": {
      "get": {
        "summary": "Check connection status",
        "deprecated": false,
        "description": "Returns whether the authenticated external user currently has a usable provider connection for each linked ad account.",
        "operationId": "ConnectionsController_isConnected",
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
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Connection status for the current external user and linked ad accounts.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/ConnectionStatusDto"
                    }
                  ],
                  "examples": [
                    {
                      "connected": [
                        {
                          "platform": "meta",
                          "connected": true,
                          "ads_accooun_id": "act_1234567890",
                          "account_name": "Main Ad Account",
                          "external_user_id": "external-user-123"
                        }
                      ]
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
          }
        },
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271944-run"
      }
    }
  },
  "components": {
    "schemas": {
      "ConnectionStatusDto": {
        "type": "object",
        "properties": {
          "connected": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ConnectionStatusItemDto"
            }
          }
        },
        "required": [
          "connected"
        ]
      },
      "ConnectionStatusItemDto": {
        "type": "object",
        "properties": {
          "platform": {
            "type": "string",
            "examples": [
              "meta"
            ]
          },
          "connected": {
            "type": "boolean",
            "examples": [
              true
            ]
          },
          "ads_accooun_id": {
            "type": "string",
            "description": "Ad account identifier exposed by the current runtime payload.",
            "examples": [
              "act_1234567890"
            ]
          },
          "account_name": {
            "type": "string",
            "examples": [
              "Main Ad Account"
            ]
          },
          "external_user_id": {
            "type": "string",
            "description": "External user identifier attached to the resolved ad account.",
            "examples": [
              "external-user-123"
            ]
          }
        },
        "required": [
          "platform",
          "connected",
          "ads_accooun_id",
          "account_name",
          "external_user_id"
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