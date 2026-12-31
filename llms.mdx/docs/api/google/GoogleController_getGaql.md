# Execute a Google GAQL query (/docs/api/google/GoogleController_getGaql)

```json
{
  "paths": {
    "/api/v1/google/gaql": {
      "get": {
        "summary": "Execute a Google GAQL query",
        "deprecated": false,
        "description": "Executes a raw or structured Google Ads Query Language request for a validated ad account owned by the authenticated external user.",
        "operationId": "GoogleController_getGaql",
        "tags": [
          "Google"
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
        "responses": {
          "200": {
            "description": "GAQL result set flattened across the resolved account ids, echoing the executed query and per-account currency codes.",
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
                            "campaign": {
                              "resourceName": "customers/1234567890/campaigns/11111111",
                              "id": "11111111",
                              "name": "Search - Brand",
                              "status": "ENABLED"
                            },
                            "metrics": {
                              "impressions": "52000",
                              "clicks": "3100"
                            }
                          }
                        ],
                        "gaqlQuery": "SELECT campaign.id, campaign.name, campaign.status, metrics.impressions, metrics.clicks FROM campaign",
                        "accountIds": [
                          "1234567890"
                        ],
                        "currencyCodes": {}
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37272000-run"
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