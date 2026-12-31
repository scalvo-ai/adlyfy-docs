# Create a lookalike audience (/docs/api/meta-audiences-targeting/MetaController_createLookAlikeAudience)

```json
{
  "paths": {
    "/api/v1/meta/audience/look-alike": {
      "post": {
        "summary": "Create a lookalike audience",
        "deprecated": false,
        "description": "Creates a Meta lookalike audience from the requested source audience or page fans.",
        "operationId": "MetaController_createLookAlikeAudience",
        "tags": [
          "Meta - Audiences & Targeting"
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
                "$ref": "#/components/schemas/CreateLookalikeAudienceDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta lookalike audience.",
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
                        "id": "238555000111",
                        "name": "US Purchasers 1%",
                        "subtype": "LOOKALIKE"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271952-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateLookalikeAudienceDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "Name of the lookalike audience to create.",
            "examples": [
              "US Purchasers 1%"
            ]
          },
          "type": {
            "type": "string",
            "description": "Source type used to seed the lookalike audience.",
            "enum": [
              "PAGE_FANS",
              "AUDIENCE"
            ]
          },
          "audienceId": {
            "type": "string",
            "description": "Seed audience ID when type is AUDIENCE.",
            "examples": [
              "238123456789"
            ]
          },
          "pageId": {
            "type": "string",
            "description": "Page ID when type is PAGE_FANS.",
            "examples": [
              "112233445566778"
            ]
          },
          "country": {
            "type": "string",
            "description": "ISO 3166-1 alpha-2 country code for the target country.",
            "examples": [
              "US"
            ]
          },
          "description": {
            "type": "string",
            "description": "Optional description to store with the audience.",
            "examples": [
              "Seeded from purchasers in the last 30 days."
            ]
          }
        },
        "required": [
          "name",
          "type",
          "country"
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