# List Meta custom conversions (/docs/api/meta-pixels-conversions/MetaController_listCustomConversions)

```json
{
  "paths": {
    "/api/v1/meta/custom-conversions": {
      "get": {
        "summary": "List Meta custom conversions",
        "deprecated": false,
        "description": "Returns custom conversions visible to the requested ad account and external-user context.",
        "operationId": "MetaController_listCustomConversions",
        "tags": [
          "Meta - Pixels & Conversions"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "Ad account identifier used to scope the Meta request.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "act_1234567890"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta custom conversion fields.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "id",
                  "name",
                  "rule"
                ]
              ]
            }
          },
          {
            "name": "after",
            "in": "query",
            "description": "Pagination cursor returned by the previous Meta response.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "QVFIUlA0..."
              ]
            }
          },
          {
            "name": "limit",
            "in": "query",
            "description": "Maximum number of records to request.",
            "required": false,
            "schema": {
              "type": "number",
              "examples": [
                50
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
            "description": "Meta custom conversion list.",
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
                            "id": "640000000000001",
                            "name": "Purchase > 100",
                            "custom_event_type": "PURCHASE",
                            "default_conversion_value": 100,
                            "creation_time": "2026-02-15T14:03:00+0000"
                          }
                        ],
                        "paging": {
                          "cursors": {
                            "before": "MAZDZD",
                            "after": "MjQZD"
                          }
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
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271962-run"
      }
    }
  },
  "components": {
    "schemas": {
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