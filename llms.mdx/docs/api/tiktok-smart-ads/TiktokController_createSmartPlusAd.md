# Create a TikTok Smart+ ad (/docs/api/tiktok-smart-ads/TiktokController_createSmartPlusAd)

```json
{
  "paths": {
    "/api/v1/tiktok/smart/ads/create": {
      "post": {
        "summary": "Create a TikTok Smart+ ad",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ ad. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusAd",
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusAdDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad create response payload.",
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
                        "smart_plus_ad_id": "1794682311112223334"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274375-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateTikTokSmartPlusAdDto": {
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
            "description": "Smart+ ad create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusAdBody": {
        "type": "object",
        "properties": {
          "smart_plus_ad_id": {
            "type": "string",
            "description": "Smart+ ad ID. Required for update, omitted for create.",
            "examples": [
              "1111222233334444555"
            ]
          },
          "adgroup_id": {
            "type": "string",
            "description": "Parent Smart+ ad group ID.",
            "examples": [
              "9876543210987654321"
            ]
          },
          "ad_name": {
            "type": "string",
            "description": "Ad name.",
            "examples": [
              "Smart+ Ad 1"
            ]
          },
          "identity_type": {
            "type": "string",
            "description": "Identity type used to deliver the ad.",
            "enum": [
              "CUSTOMIZED_USER",
              "AUTH_CODE",
              "TT_USER",
              "BC_AUTH_TT"
            ],
            "examples": [
              "BC_AUTH_TT"
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity ID (TikTok account / page) used to deliver the ad.",
            "examples": [
              "1122334455667788"
            ]
          },
          "ad_format": {
            "type": "string",
            "description": "Ad creative format.",
            "enum": [
              "SINGLE_IMAGE",
              "SINGLE_VIDEO",
              "CAROUSEL_ADS"
            ],
            "examples": [
              "SINGLE_VIDEO"
            ]
          },
          "video_id": {
            "type": "string",
            "description": "Uploaded video asset ID used as the ad creative.",
            "examples": [
              "v1234567890"
            ]
          },
          "image_ids": {
            "description": "Uploaded image asset IDs used by the creative.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "image-1"
              ]
            ]
          },
          "ad_text": {
            "type": "string",
            "description": "Primary ad text / caption shown with the creative.",
            "examples": [
              "Shop the spring collection now"
            ]
          },
          "call_to_action": {
            "type": "string",
            "description": "Call-to-action label.",
            "examples": [
              "SHOP_NOW"
            ]
          },
          "landing_page_url": {
            "type": "string",
            "description": "Landing page URL opened on click.",
            "examples": [
              "https://shop.example.com/spring"
            ]
          }
        },
        "required": [
          "adgroup_id",
          "ad_name",
          "identity_type",
          "identity_id"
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