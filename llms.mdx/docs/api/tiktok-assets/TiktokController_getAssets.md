# Read TikTok assets (/docs/api/tiktok-assets/TiktokController_getAssets)

```json
{
  "paths": {
    "/api/v1/tiktok/assets": {
      "get": {
        "summary": "Read TikTok assets",
        "deprecated": false,
        "description": "Reads TikTok entities for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_getAssets",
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
            "name": "level",
            "in": "query",
            "description": "Entity level to read from TikTok.",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "ad",
                "adgroup",
                "campaign",
                "ADVERTISER"
              ]
            }
          },
          {
            "name": "filter",
            "in": "query",
            "description": "Optional filter applied to the TikTok read request, narrowing results by field and value.",
            "required": false,
            "schema": {
              "$ref": "#/components/schemas/Object"
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Field list to request from TikTok.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "campaign_id",
                  "campaign_name",
                  "operation_status"
                ]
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
            "description": "TikTok assets response payload.",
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
                        "list": [
                          {
                            "advertiser_id": "7000000000000000000",
                            "campaign_id": "1800000000000000000",
                            "campaign_name": "Smart+ Spring",
                            "operation_status": "ENABLE",
                            "objective_type": "LEAD_GENERATION",
                            "budget": 100,
                            "budget_mode": "BUDGET_MODE_DAY",
                            "create_time": "2026-03-01 10:00:00"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
                        }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37272001-run"
      }
    }
  },
  "components": {
    "schemas": {
      "Object": {
        "type": "object",
        "properties": {}
      },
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