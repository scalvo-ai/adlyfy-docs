# Deactivate adAccount (/docs/api/ads-platform-connection/deactivateAdAccount)

```json
{
  "paths": {
    "/api/v1/ads-accounts/deactivate": {
      "post": {
        "summary": "Deactivate adAccount",
        "deprecated": false,
        "description": "Stops an ad account from being usable. The link and the account record are preserved — re-activation restores them. Idempotent — deactivating an already-inactive account returns 200 with alreadyInactive: true.\n\nOn the Free plan, deactivating an account frees that platform's active-account slot (so you can activate a different account on the same platform).",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "x-api-key",
            "in": "header",
            "description": "",
            "required": false,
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
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "platform": {
                    "type": "string"
                  },
                  "accountId": {
                    "type": "string"
                  }
                },
                "required": [
                  "platform",
                  "accountId"
                ]
              },
              "examples": {
                "default": {
                  "value": {
                    "platform": "meta",
                    "accountId": "act_1234567890"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "data": {
                      "type": "object",
                      "properties": {
                        "accountId": {
                          "type": "string"
                        },
                        "platform": {
                          "type": "string"
                        },
                        "isActive": {
                          "type": "boolean"
                        },
                        "alreadyInactive": {
                          "type": "boolean"
                        }
                      },
                      "required": [
                        "accountId",
                        "platform",
                        "isActive",
                        "alreadyInactive"
                      ]
                    }
                  },
                  "required": [
                    "success",
                    "data"
                  ]
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": true,
                      "data": {
                        "accountId": "act_1234567890",
                        "platform": "meta",
                        "isActive": false,
                        "alreadyInactive": false
                      }
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "404": {
            "description": "",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": {
                      "type": "boolean"
                    },
                    "error": {
                      "type": "object",
                      "properties": {
                        "code": {
                          "type": "string"
                        },
                        "message": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "code",
                        "message"
                      ]
                    },
                    "timestamp": {
                      "type": "string"
                    },
                    "statusCode": {
                      "type": "integer"
                    },
                    "path": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "success",
                    "error",
                    "timestamp",
                    "statusCode",
                    "path"
                  ]
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "NOT_FOUND",
                        "message": "Ad account not found"
                      },
                      "timestamp": "2026-07-11T00:00:00.000Z",
                      "statusCode": 404,
                      "path": "/api/v1/ads-accounts/deactivate"
                    }
                  }
                }
              }
            },
            "headers": {}
          }
        },
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37829017-run",
        "operationId": "deactivateAdAccount"
      }
    }
  }
}
```