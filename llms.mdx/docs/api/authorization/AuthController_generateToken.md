# Create New External User Token (/docs/api/authorization/AuthController_generateToken)

```json
{
  "paths": {
    "/api/v1/auth/token": {
      "post": {
        "summary": "Create New External User Token",
        "deprecated": false,
        "description": "Creates or resolves the tenant-scoped external user identified by `externalUserId` and returns JWT tokens for platform operations.",
        "operationId": "AuthController_generateToken",
        "tags": [
          "Authorization"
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
                "$ref": "#/components/schemas/TokenDto"
              },
              "examples": {}
            }
          }
        },
        "responses": {
          "200": {
            "description": "External-user access and refresh tokens.",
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
                      "$ref": "#/components/schemas/AccessTokensDto"
                    }
                  },
                  "examples": [
                    {
                      "success": true,
                      "message": "Request successful",
                      "timestamp": "2026-03-30T12:00:00.000Z",
                      "statusCode": 200,
                      "data": {
                        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.access.payload",
                        "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refresh.payload"
                      }
                    }
                  ],
                  "type": "object"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271937-run"
      }
    }
  },
  "components": {
    "schemas": {
      "TokenDto": {
        "type": "object",
        "properties": {
          "externalUserId": {
            "type": "string",
            "description": "Integrator-managed external user identifier for the tenant-scoped external user.",
            "examples": [
              "external-user-123"
            ]
          }
        },
        "required": [
          "externalUserId"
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
      "AccessTokensDto": {
        "type": "object",
        "properties": {
          "accessToken": {
            "type": "string",
            "description": "Short-lived bearer token used by external-user routes.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.access.payload"
            ]
          },
          "refreshToken": {
            "type": "string",
            "description": "Refresh token used to mint a new external-user access token.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refresh.payload"
            ]
          }
        },
        "required": [
          "accessToken",
          "refreshToken"
        ]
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