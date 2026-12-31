# Read Meta insights (/docs/api/meta-insights/MetaController_getInsights)

```json
{
  "paths": {
    "/api/v1/meta/insights": {
      "get": {
        "summary": "Read Meta insights",
        "deprecated": false,
        "description": "Runs the Meta insights query for the requested ad account and external-user context.",
        "operationId": "MetaController_getInsights",
        "tags": [
          "Meta - Insights"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "Ad account identifier used to scope the Meta insights query.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "act_1234567890"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "Granularity level used by Meta insights.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "campaign"
              ]
            },
            "examples": {
              "default": {
                "value": "ad"
              }
            }
          },
          {
            "name": "breakdown",
            "in": "query",
            "description": "Breakdowns to apply to the insights query.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "age",
                  "gender"
                ]
              ]
            },
            "examples": {
              "default": {
                "value": [
                  "age"
                ]
              }
            }
          },
          {
            "name": "campaignId",
            "in": "query",
            "description": "Campaign IDs to filter the insights query.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "120000000001"
                ]
              ]
            }
          },
          {
            "name": "adsetId",
            "in": "query",
            "description": "Ad set IDs to filter the insights query.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "120000000010"
                ]
              ]
            }
          },
          {
            "name": "adId",
            "in": "query",
            "description": "Ad IDs to filter the insights query.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "120000000100"
                ]
              ]
            },
            "examples": {
              "default": {
                "value": [
                  "120244821519950383"
                ]
              }
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Field list to request from Meta insights.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "spend",
                  "impressions",
                  "clicks"
                ]
              ]
            }
          },
          {
            "name": "startDate",
            "in": "query",
            "description": "Inclusive start date for the insights window.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "2026-03-01"
              ]
            },
            "examples": {
              "default": {
                "value": "2026-05-01"
              }
            }
          },
          {
            "name": "endDate",
            "in": "query",
            "description": "Inclusive end date for the insights window.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "2026-03-30"
              ]
            },
            "examples": {
              "default": {
                "value": "2026-05-30"
              }
            }
          },
          {
            "name": "datePreset",
            "in": "query",
            "description": "Meta date preset to use instead of explicit dates.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "last_30d"
              ]
            }
          },
          {
            "name": "filtering",
            "in": "query",
            "description": "Serialized Meta filtering payload.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "[{\"field\":\"campaign.id\",\"operator\":\"IN\",\"value\":[\"120000000001\"]}]"
              ]
            }
          },
          {
            "name": "timeIncrement",
            "in": "query",
            "description": "Time increment accepted by Meta insights.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "1"
              ]
            }
          },
          {
            "name": "USD",
            "in": "query",
            "description": "Enable Meta currency unit conversion on supported fields.",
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
            "description": "Cross-platform alias for Meta currency unit conversion on supported fields.",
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
            }
          },
          {
            "name": "Authorization",
            "in": "header",
            "description": "",
            "required": false,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Meta insights response payload.",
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
                            "date_start": "2026-03-01",
                            "date_stop": "2026-03-30",
                            "campaign_id": "120000000001",
                            "campaign_name": "Lead Gen - March",
                            "spend": "1234.56",
                            "impressions": "98000",
                            "clicks": "4200",
                            "ctr": "4.29",
                            "cpc": "0.29",
                            "reach": "74000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271995-run"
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