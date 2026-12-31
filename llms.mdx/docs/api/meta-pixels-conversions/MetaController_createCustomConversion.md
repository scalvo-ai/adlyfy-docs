# Create a Meta custom conversion (/docs/api/meta-pixels-conversions/MetaController_createCustomConversion)

```json
{
  "paths": {
    "/api/v1/meta/custom-conversions": {
      "post": {
        "summary": "Create a Meta custom conversion",
        "deprecated": false,
        "description": "Creates a custom conversion for the requested Meta ad account.",
        "operationId": "MetaController_createCustomConversion",
        "tags": [
          "Meta - Pixels & Conversions"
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
                "$ref": "#/components/schemas/CreateCustomConversionDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta custom conversion.",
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
                        "id": "640000000000001",
                        "name": "Purchase > 100",
                        "custom_event_type": "PURCHASE"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271961-run"
      }
    }
  },
  "components": {
    "schemas": {
      "CreateCustomConversionDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "examples": [
              "Purchase > 100"
            ]
          },
          "event_source_id": {
            "type": "string",
            "examples": [
              "123456789012345"
            ]
          },
          "rule": {
            "allOf": [
              {
                "$ref": "#/components/schemas/CustomConversionRuleDto"
              }
            ],
            "examples": [
              {
                "value": {
                  "and": [
                    {
                      "event": {
                        "eq": "Purchase"
                      }
                    },
                    {
                      "value": {
                        "gt": 100
                      }
                    }
                  ]
                }
              }
            ]
          },
          "custom_event_type": {
            "type": "string",
            "enum": [
              "ADD_PAYMENT_INFO",
              "ADD_TO_CART",
              "ADD_TO_WISHLIST",
              "COMPLETE_REGISTRATION",
              "CONTACT",
              "CUSTOMIZE_PRODUCT",
              "DONATE",
              "FIND_LOCATION",
              "INITIATED_CHECKOUT",
              "LEAD",
              "LISTING_INTERACTION",
              "OTHER",
              "PURCHASE",
              "SCHEDULE",
              "SEARCH",
              "START_TRIAL",
              "SUBMIT_APPLICATION",
              "SUBSCRIBE"
            ]
          },
          "description": {
            "type": "string"
          },
          "advanced_rule": {
            "allOf": [
              {
                "$ref": "#/components/schemas/CustomConversionRuleDto"
              }
            ],
            "examples": [
              {
                "value": {
                  "and": [
                    {
                      "currency": {
                        "eq": "USD"
                      }
                    }
                  ]
                }
              }
            ]
          },
          "default_conversion_value": {
            "type": "number",
            "examples": [
              100
            ]
          }
        },
        "required": [
          "name",
          "event_source_id",
          "rule"
        ]
      },
      "CustomConversionRuleDto": {
        "type": "object",
        "properties": {
          "value": {
            "type": "object",
            "examples": [
              {
                "and": [
                  {
                    "event": {
                      "eq": "Purchase"
                    }
                  },
                  {
                    "value": {
                      "gt": 100
                    }
                  }
                ]
              }
            ],
            "properties": {}
          }
        },
        "required": [
          "value"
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