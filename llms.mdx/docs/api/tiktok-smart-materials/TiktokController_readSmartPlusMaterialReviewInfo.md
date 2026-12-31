# Read TikTok Smart+ material review information (/docs/api/tiktok-smart-materials/TiktokController_readSmartPlusMaterialReviewInfo)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/materials/review-info": {
      "post": {
        "summary": "Read TikTok Smart+ material review information",
        "deprecated": false,
        "description": "Returns creative review information for Smart+ ad materials. `ad_material_ids` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_readSmartPlusMaterialReviewInfo",
        "tags": [
          "TikTok - Smart+ Materials"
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
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/ReadTikTokSmartPlusMaterialReviewInfoDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ material review info response payload.",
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
                            "ad_material_id": "7194682300000000001",
                            "audit_status": "AUDIT_STATUS_APPROVED",
                            "reject_reasons": []
                          }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274381-run"
      }
    }
  },
  "components": {
    "schemas": {
      "ReadTikTokSmartPlusMaterialReviewInfoDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "ad_material_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "mat-1",
                "mat-2"
              ]
            ]
          },
          "lang": {
            "type": "string",
            "examples": [
              "en"
            ]
          }
        },
        "required": [
          "adAccountId",
          "ad_material_ids"
        ]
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