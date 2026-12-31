# Create a TikTok Smart+ campaign (/docs/api/tiktok-smart-campaigns/TiktokController_createSmartPlusCampaign)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/campaigns/create": {
      "post": {
        "summary": "Create a TikTok Smart+ campaign",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ campaign for a validated ad account owned by the authenticated external user. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusCampaign",
        "tags": [
          "TikTok - Smart+ Campaigns"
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusCampaignDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign create response payload.",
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
                        "campaign_id": "1794682301234567890"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274369-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateTikTokSmartPlusCampaignDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ campaign create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusCampaignBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusCampaignBody": {
        "type": "object",
        "properties": {
          "campaign_id": {
            "type": "string",
            "description": "Smart+ campaign ID. Required for update, omitted for create.",
            "examples": [
              "1234567890123456789"
            ]
          },
          "campaign_name": {
            "type": "string",
            "description": "Campaign name.",
            "examples": [
              "Smart+ Spring Sales"
            ]
          },
          "objective_type": {
            "type": "string",
            "description": "Advertising objective for the Smart+ campaign.",
            "enum": [
              "PRODUCT_SALES",
              "WEB_CONVERSIONS",
              "LEAD_GENERATION",
              "APP_PROMOTION",
              "TRAFFIC"
            ],
            "examples": [
              "PRODUCT_SALES"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Budget allocation mode.",
            "enum": [
              "BUDGET_MODE_DAY",
              "BUDGET_MODE_TOTAL",
              "BUDGET_MODE_INFINITE"
            ],
            "examples": [
              "BUDGET_MODE_DAY"
            ]
          },
          "budget": {
            "type": "number",
            "description": "Budget amount in the ad account currency. Required unless budget_mode is BUDGET_MODE_INFINITE.",
            "examples": [
              100
            ]
          },
          "operation_status": {
            "type": "string",
            "description": "Initial operation status.",
            "enum": [
              "ENABLE",
              "DISABLE"
            ],
            "examples": [
              "ENABLE"
            ]
          }
        },
        "required": [
          "campaign_name",
          "objective_type",
          "budget_mode"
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