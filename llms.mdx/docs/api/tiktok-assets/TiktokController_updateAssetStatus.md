# Update TikTok asset status (/docs/api/tiktok-assets/TiktokController_updateAssetStatus)

```json
{
  "paths": {
    "/api/v1/tiktok/assets/status/update": {
      "post": {
        "summary": "Update TikTok asset status",
        "deprecated": false,
        "description": "Updates the status of one or more TikTok entities for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_updateAssetStatus",
        "tags": [
          "TikTok - Assets"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "7000000000000000001"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "TikTok entity level that should be updated.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "ad"
              ]
            }
          },
          {
            "name": "externalUserId",
            "in": "query",
            "description": "Optional external user identifier passed through to downstream TikTok operations.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "external-user-123"
              ]
            }
          },
          {
            "name": "token",
            "in": "query",
            "description": "Optional TikTok access token forwarded by the gateway after ownership validation.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "tt-access-token"
              ]
            }
          },
          {
            "name": "values",
            "in": "query",
            "description": "Entity IDs to update.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "180000000001",
                  "180000000002"
                ]
              ]
            }
          },
          {
            "name": "status",
            "in": "query",
            "description": "Target status to apply to the selected entities.",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "ENABLE",
                "DISABLE"
              ],
              "examples": [
                "ENABLE"
              ]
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
            "description": "TikTok asset status update result.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/StandardSuccessEnvelopeDto"
                    }
                  ],
                  "properties": {
                    "data": {
                      "$ref": "#/components/schemas/GenericObjectDto"
                    }
                  },
                  "examples": [
                    {
                      "success": true,
                      "message": "Request successful",
                      "timestamp": "2026-03-30T12:00:00.000Z",
                      "statusCode": 200,
                      "data": {
                        "ad_ids": [
                          "180000000001",
                          "180000000002"
                        ]
                      }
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532360-run"
      }
    }
  },
  "components": {
    "schemas": {
      "StandardSuccessEnvelopeDto": {
        "type": "object",
        "properties": {
          "success": {
            "type": "boolean",
            "examples": [
              true
            ]
          },
          "message": {
            "type": "string",
            "examples": [
              "Request successful"
            ]
          },
          "timestamp": {
            "type": "string",
            "examples": [
              "2026-03-30T12:00:00.000Z"
            ]
          },
          "statusCode": {
            "type": "number",
            "examples": [
              200
            ]
          }
        },
        "required": [
          "success",
          "message",
          "timestamp",
          "statusCode"
        ]
      },
      "GenericObjectDto": {
        "type": "object",
        "properties": {}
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