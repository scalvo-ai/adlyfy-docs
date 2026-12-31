# Read Google insights (/docs/api/google/GoogleController_getInsights)

```json
{
  "paths": {
    "/api/v1/google/insights": {
      "get": {
        "summary": "Read Google insights",
        "deprecated": false,
        "description": "Runs the Google insights query for a validated ad account owned by the authenticated external user.",
        "operationId": "GoogleController_getInsights",
        "tags": [
          "Google"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "Google Ads Account ID",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "123456789"
              ]
            }
          },
          {
            "name": "pgTokenId",
            "in": "query",
            "description": "Resolved Google connection token ID used internally after ad account validation.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "2df79914-9939-42cc-8bf6-9eb2f0b813ad"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "List of fields to include in the response",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "clicks",
                  "impressions"
                ]
              ]
            }
          },
          {
            "name": "segments",
            "in": "query",
            "description": "List of segment fields",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "device = 'DESKTOP'"
                ]
              ]
            }
          },
          {
            "name": "startDate",
            "in": "query",
            "description": "Start date in ISO format",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "2023-12-02T18:00:44.111+00:00"
              ]
            }
          },
          {
            "name": "endDate",
            "in": "query",
            "description": "End date in ISO format",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "2025-12-02T18:00:44.111+00:00"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "Data level (e.g., ad, campaign, adGroup)",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "campaign"
              ]
            }
          },
          {
            "name": "filtering",
            "in": "query",
            "description": "Filtering as a JSON string",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "{\"id\":\"example\"}"
              ]
            }
          },
          {
            "name": "segmentFields",
            "in": "query",
            "description": "select segment fields to return ",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          {
            "name": "Aggregation",
            "in": "query",
            "description": "Aggregation level used by the Google reporting backend.",
            "required": false,
            "schema": {
              "type": "number",
              "examples": [
                7
              ]
            }
          },
          {
            "name": "raw_query",
            "in": "query",
            "description": "Raw GAQL query to execute instead of the structured query fields.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "SELECT campaign.id, metrics.clicks FROM campaign"
              ]
            }
          },
          {
            "name": "order_by",
            "in": "query",
            "description": "Ordering clause applied by the Google reporting backend.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "metrics.clicks DESC"
              ]
            }
          },
          {
            "name": "USD",
            "in": "query",
            "description": "When true, convert micros-based currency values into standard units.",
            "required": false,
            "schema": {
              "type": "boolean",
              "examples": [
                true
              ]
            }
          },
          {
            "name": "convertMicros",
            "in": "query",
            "description": "Cross-platform alias for Google micros-based currency conversion.",
            "required": false,
            "schema": {
              "type": "boolean",
              "examples": [
                true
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
            "description": "Google insights rows. Returns the Google Ads searchStream results for the requested level; metric values stay in micros unless `convertMicros`/`USD` is set.",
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
                      "data": [
                        {
                          "campaign": {
                            "resourceName": "customers/1234567890/campaigns/11111111",
                            "id": "11111111",
                            "name": "Search - Brand"
                          },
                          "metrics": {
                            "impressions": "52000",
                            "clicks": "3100",
                            "costMicros": "420000000"
                          }
                        }
                      ]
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271998-run"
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