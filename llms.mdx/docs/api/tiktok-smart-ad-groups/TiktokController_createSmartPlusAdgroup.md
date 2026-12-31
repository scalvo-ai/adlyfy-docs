# Create a TikTok Smart+ ad group (/docs/api/tiktok-smart-ad-groups/TiktokController_createSmartPlusAdgroup)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/adgroups/create": {
      "post": {
        "summary": "Create a TikTok Smart+ ad group",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ ad group. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusAdgroup",
        "tags": [
          "TikTok - Smart+ Ad Groups"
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusAdgroupDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad group create response payload.",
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
                        "adgroup_id": "1794682309876543210"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274372-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateTikTokSmartPlusAdgroupDto": {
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
            "description": "Smart+ ad group create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdgroupBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusAdgroupBody": {
        "type": "object",
        "properties": {
          "adgroup_id": {
            "type": "string",
            "description": "Smart+ ad group ID. Required for update, omitted for create.",
            "examples": [
              "9876543210987654321"
            ]
          },
          "campaign_id": {
            "type": "string",
            "description": "Parent Smart+ campaign ID.",
            "examples": [
              "1234567890123456789"
            ]
          },
          "adgroup_name": {
            "type": "string",
            "description": "Ad group name.",
            "examples": [
              "Smart+ Ad Group 1"
            ]
          },
          "optimization_goal": {
            "type": "string",
            "description": "Optimization goal for delivery.",
            "enum": [
              "CONVERT",
              "VALUE",
              "CLICK",
              "INSTALL",
              "IN_APP_EVENT",
              "LEAD"
            ],
            "examples": [
              "CONVERT"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Budget allocation mode at the ad group level.",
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
            "description": "Ad group budget amount in the ad account currency.",
            "examples": [
              50
            ]
          },
          "schedule_type": {
            "type": "string",
            "description": "Delivery schedule type.",
            "enum": [
              "SCHEDULE_FROM_NOW",
              "SCHEDULE_START_END"
            ],
            "examples": [
              "SCHEDULE_FROM_NOW"
            ]
          },
          "schedule_start_time": {
            "type": "string",
            "description": "Delivery start time (account timezone). Format: YYYY-MM-DD HH:mm:ss.",
            "examples": [
              "2026-03-01 00:00:00"
            ]
          },
          "schedule_end_time": {
            "type": "string",
            "description": "Delivery end time. Required when schedule_type is SCHEDULE_START_END or budget_mode is BUDGET_MODE_TOTAL.",
            "examples": [
              "2026-03-31 23:59:59"
            ]
          },
          "location_ids": {
            "description": "Targeted geo location IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "6252001"
              ]
            ]
          },
          "pixel_id": {
            "type": "string",
            "description": "Pixel ID used for web conversion optimization.",
            "examples": [
              "1234567890"
            ]
          },
          "optimization_event": {
            "type": "string",
            "description": "Optimization event tracked for conversions.",
            "examples": [
              "ON_WEB_ORDER"
            ]
          },
          "bid_type": {
            "type": "string",
            "description": "Bidding strategy.",
            "enum": [
              "BID_TYPE_NO_BID",
              "BID_TYPE_CUSTOM"
            ],
            "examples": [
              "BID_TYPE_NO_BID"
            ]
          },
          "conversion_bid_price": {
            "type": "number",
            "description": "Target cost/bid when bid_type is BID_TYPE_CUSTOM.",
            "examples": [
              5
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity (TikTok account / page) used to deliver ads.",
            "examples": [
              "1122334455667788"
            ]
          },
          "identity_type": {
            "type": "string",
            "description": "Identity type.",
            "enum": [
              "CUSTOMIZED_USER",
              "AUTH_CODE",
              "TT_USER",
              "BC_AUTH_TT"
            ],
            "examples": [
              "BC_AUTH_TT"
            ]
          }
        },
        "required": [
          "campaign_id",
          "adgroup_name"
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