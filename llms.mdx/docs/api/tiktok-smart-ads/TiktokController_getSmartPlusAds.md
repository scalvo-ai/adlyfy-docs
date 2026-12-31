# Read TikTok Smart+ ads (/docs/api/tiktok-smart-ads/TiktokController_getSmartPlusAds)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/ads": {
      "post": {
        "summary": "Read TikTok Smart+ ads",
        "deprecated": false,
        "description": "Reads TikTok Upgraded Smart+ ads for a validated ad account owned by the authenticated external user. The `filtering` object may include `smart_plus_ad_ids` and is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_getSmartPlusAds",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusAdsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad list response payload.",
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
                            "smart_plus_ad_id": "1794682311112223334",
                            "ad_id": "1789234567890123456",
                            "ad_name": "Smart+ Ad 1",
                            "adgroup_id": "1794682309876543210",
                            "operation_status": "ENABLE",
                            "primary_status": "STATUS_DELIVERY_OK",
                            "create_time": "2026-03-01 10:10:00"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274368-run"
      }
    }
  },
  "components": {
    "schemas": {
      "ReadTikTokSmartPlusAdsDto": {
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
                "ad_id",
                "ad_name",
                "primary_status"
              ]
            ]
          },
          "filtering": {
            "type": "object",
            "additionalProperties": true,
            "description": "Forwarded verbatim to TikTok as the `filtering` query parameter. Note: the ad-level ID filter is named `smart_plus_ad_ids` per TikTok's vocabulary.",
            "examples": [
              {
                "smart_plus_ad_ids": [
                  "9876543210987654321"
                ]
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