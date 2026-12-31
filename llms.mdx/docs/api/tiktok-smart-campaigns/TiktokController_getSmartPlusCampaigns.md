# Read TikTok Smart+ campaigns (/docs/api/tiktok-smart-campaigns/TiktokController_getSmartPlusCampaigns)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/campaigns": {
      "post": {
        "summary": "Read TikTok Smart+ campaigns",
        "deprecated": false,
        "description": "Reads TikTok Upgraded Smart+ campaigns across all Smart+ product families for a validated ad account owned by the authenticated external user. Filters supplied in the `filtering` object are forwarded verbatim to TikTok.",
        "operationId": "TiktokController_getSmartPlusCampaigns",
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusCampaignsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign list response payload.",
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
                            "campaign_id": "1794682301234567890",
                            "campaign_name": "Smart+ Spring Sales",
                            "objective_type": "PRODUCT_SALES",
                            "budget_mode": "BUDGET_MODE_DAY",
                            "budget": 100,
                            "operation_status": "ENABLE",
                            "primary_status": "STATUS_DELIVERY_OK",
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274366-run"
      }
    }
  },
  "components": {
    "schemas": {
      "ReadTikTokSmartPlusCampaignsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "fields": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "campaign_id",
                "campaign_name",
                "primary_status"
              ]
            ]
          },
          "filtering": {
            "type": "object",
            "additionalProperties": true,
            "description": "Forwarded verbatim to TikTok as the `filtering` query parameter. Supports any TikTok-documented filter fields (e.g. `campaign_ids`, `objective_type`, `primary_status`).",
            "examples": [
              {
                "primary_status": "STATUS_ENABLE"
              }
            ],
            "properties": {}
          },
          "page": {
            "type": "number",
            "minimum": 1,
            "examples": [
              1
            ]
          },
          "page_size": {
            "type": "number",
            "minimum": 1,
            "maximum": 1000,
            "examples": [
              100
            ]
          }
        },
        "required": [
          "adAccountId"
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