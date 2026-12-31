# Activate adAccount (/docs/api/ads-platform-connection/activateAdAccount)

```json
{
  "paths": {
    "/api/v1/ads-accounts/activate": {
      "post": {
        "summary": "Activate adAccount",
        "deprecated": false,
        "description": "Makes a discovered ad account usable for the authenticated external user. Only active accounts can broker tokens or return insights. Idempotent — re-activating an already-active account returns 200 with alreadyActive: true.\n\nPlan limits are enforced here. On the Free plan, only 1 ad account may be active per platform (Meta, Google, TikTok and Shopify each get an independent slot). For Shopify, accountId is the store, such as your-store.myshopify.com. Activating a second account on a platform that already has an active one returns 402 with error.code = \"PLAN_LIMIT\", carrying an upgrade / contact-us link in error.upgrade.url and error.contactUrl. Deactivating an account frees its platform slot.",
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
                        "alreadyActive": {
                          "type": "boolean"
                        },
                        "overage": {
                          "type": "boolean"
                        }
                      },
                      "required": [
                        "accountId",
                        "platform",
                        "isActive",
                        "alreadyActive",
                        "overage"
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
                        "isActive": true,
                        "alreadyActive": false,
                        "overage": false
                      }
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "402": {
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
                        },
                        "resource": {
                          "type": "string"
                        },
                        "plan": {
                          "type": "string"
                        },
                        "current": {
                          "type": "integer"
                        },
                        "limit": {
                          "type": "integer"
                        },
                        "platform": {
                          "type": "string"
                        },
                        "upgrade": {
                          "type": "object",
                          "properties": {
                            "action": {
                              "type": "string"
                            },
                            "label": {
                              "type": "string"
                            },
                            "url": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "action",
                            "label",
                            "url"
                          ]
                        },
                        "contactUrl": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "code",
                        "message",
                        "resource",
                        "plan",
                        "current",
                        "limit",
                        "platform",
                        "upgrade",
                        "contactUrl"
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
                        "code": "PLAN_LIMIT",
                        "message": "Your Free plan allows only 1 active ad account per platform. Contact us to unlock unlimited ad accounts.",
                        "resource": "ad_accounts",
                        "plan": "FREE",
                        "current": 1,
                        "limit": 1,
                        "platform": "meta",
                        "upgrade": {
                          "action": "CONTACT_US",
                          "label": "Contact us",
                          "url": "https://calendar.app.google/pMrJGdiMmUGDeGKj8"
                        },
                        "contactUrl": "https://calendar.app.google/pMrJGdiMmUGDeGKj8"
                      },
                      "timestamp": "2026-07-11T00:00:00.000Z",
                      "statusCode": 402,
                      "path": "/api/v1/ads-accounts/activate"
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
                      "path": "/api/v1/ads-accounts/activate"
                    }
                  }
                }
              }
            },
            "headers": {}
          }
        },
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37829014-run",
        "operationId": "activateAdAccount"
      }
    }
  }
}
```