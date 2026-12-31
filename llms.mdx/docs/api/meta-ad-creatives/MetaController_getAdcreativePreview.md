# Preview a Meta ad creative (/docs/api/meta-ad-creatives/MetaController_getAdcreativePreview)

```json
{
  "paths": {
    "/api/v1/meta/adcreatives/preview": {
      "get": {
        "summary": "Preview a Meta ad creative",
        "deprecated": false,
        "description": "Generates a preview for the requested Meta ad creative. This route currently accepts a body on a GET request because that is how the runtime is implemented.",
        "operationId": "MetaController_getAdcreativePreview",
        "tags": [
          "Meta - Ad Creatives"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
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
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/PreviewAdcreativeDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Meta ad creative preview payload.",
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
                        "data": [
                          {
                            "body": "<iframe src=\"https://www.facebook.com/ads/api/preview_iframe.php?d=AQL...&t=AQK...\" width=\"320\" height=\"568\" scrolling=\"yes\" style=\"border: none;\"></iframe>"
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
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271985-run"
      }
    }
  },
  "components": {
    "schemas": {
      "PreviewAdcreativeDto": {
        "type": "object",
        "properties": {
          "adCreativeId": {
            "type": "string",
            "description": "Ad creative identifier to preview.",
            "examples": [
              "120000000200"
            ]
          },
          "adFormat": {
            "type": "string",
            "description": "Meta ad format used for the preview request.",
            "examples": [
              "DESKTOP_FEED_STANDARD"
            ]
          },
          "productItemIds": {
            "description": "Optional product item IDs for dynamic creative previews.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "SKU-001",
                "SKU-002"
              ]
            ]
          }
        },
        "required": [
          "adCreativeId",
          "adFormat"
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