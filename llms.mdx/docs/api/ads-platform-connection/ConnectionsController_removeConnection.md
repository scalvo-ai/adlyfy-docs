# Remove a connection by ads account ID (/docs/api/ads-platform-connection/ConnectionsController_removeConnection)

```json
{
  "paths": {
    "/api/v1/connections/{adsaccountid}/remove-connection": {
      "delete": {
        "summary": "Remove a connection by ads account ID",
        "deprecated": false,
        "description": "Disconnects the provider connection associated with the specified ad account for the authenticated external user.",
        "operationId": "ConnectionsController_removeConnection",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "adsaccountid",
            "in": "path",
            "description": "Ad account ID",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "description": "Connection removal result.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "examples": [
                    {
                      "message": "Ads account act_1234567890 deleted successfully.",
                      "tenantId": "t1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
                      "adsAccountId": "act_1234567890",
                      "platform": "meta",
                      "deletedConnections": 1,
                      "deletedAdsAccount": true
                    }
                  ],
                  "properties": {}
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271945-run"
      }
    }
  },
  "components": {
    "schemas": {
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