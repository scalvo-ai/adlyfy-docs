# Read Meta ad account insights through the connection surface (/docs/api/ads-platform-connection/ConnectionsController_getInsights)

```json
{
  "openapi": "3.2.0",
  "tags": [
    {
      "name": "Ads Platform Connection",
      "x-displayName": "Ads Platform Connection"
    },
    {
      "name": "Authorization",
      "x-displayName": "Authorization"
    },
    {
      "name": "Google",
      "x-displayName": "Google"
    },
    {
      "name": "Meta - Ad Accounts & Business",
      "x-displayName": "Meta - Ad Accounts & Business"
    },
    {
      "name": "Meta - Ad Creatives",
      "x-displayName": "Meta - Ad Creatives"
    },
    {
      "name": "Meta - Ad Sets",
      "x-displayName": "Meta - Ad Sets"
    },
    {
      "name": "Meta - Ads",
      "x-displayName": "Meta - Ads"
    },
    {
      "name": "Meta - Audiences & Targeting",
      "x-displayName": "Meta - Audiences & Targeting"
    },
    {
      "name": "Meta - Campaigns",
      "x-displayName": "Meta - Campaigns"
    },
    {
      "name": "Meta - Insights",
      "x-displayName": "Meta - Insights"
    },
    {
      "name": "Meta - Lead Forms",
      "x-displayName": "Meta - Lead Forms"
    },
    {
      "name": "Meta - Pixels & Conversions",
      "x-displayName": "Meta - Pixels & Conversions"
    },
    {
      "name": "TikTok - Account & Import",
      "x-displayName": "TikTok - Account & Import"
    },
    {
      "name": "TikTok - Assets",
      "x-displayName": "TikTok - Assets"
    },
    {
      "name": "TikTok - Insights",
      "x-displayName": "TikTok - Insights"
    },
    {
      "name": "TikTok - Pixels",
      "x-displayName": "TikTok - Pixels"
    },
    {
      "name": "TikTok - Smart+ Ad Groups",
      "x-displayName": "TikTok - Smart+ Ad Groups"
    },
    {
      "name": "TikTok - Smart+ Ads",
      "x-displayName": "TikTok - Smart+ Ads"
    },
    {
      "name": "TikTok - Smart+ Campaigns",
      "x-displayName": "TikTok - Smart+ Campaigns"
    },
    {
      "name": "TikTok - Smart+ Materials",
      "x-displayName": "TikTok - Smart+ Materials"
    }
  ],
  "info": {
    "title": "Adlyfy API",
    "version": "1.0.0",
    "description": ""
  },
  "servers": [
    {
      "url": "https://api.adlyfy.dev",
      "description": "PROD"
    }
  ],
  "paths": {
    "/api/v1/ads-accounts/activate": {
      "post": {
        "summary": "Activate adAccount",
        "deprecated": false,
        "description": "Makes a discovered ad account usable for the authenticated external user. Only active accounts can broker tokens or return insights. Idempotent — re-activating an already-active account returns 200 with alreadyActive: true.\n\nPlan limits are enforced here. On the Free plan, only 1 ad account may be active per platform (Meta, Google and TikTok each get an independent slot). Activating a second account on a platform that already has an active one returns 402 with error.code = \"PLAN_LIMIT\", carrying an upgrade / contact-us link in error.upgrade.url and error.contactUrl. Deactivating an account frees its platform slot.",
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
    },
    "/api/v1/connections/status": {
      "get": {
        "summary": "Check connection status",
        "deprecated": false,
        "description": "Returns whether the authenticated external user currently has a usable provider connection for each linked ad account.",
        "operationId": "ConnectionsController_isConnected",
        "tags": [
          "Ads Platform Connection"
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
            "description": "Connection status for the current external user and linked ad accounts.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/ConnectionStatusDto"
                    }
                  ],
                  "examples": [
                    {
                      "connected": [
                        {
                          "platform": "meta",
                          "connected": true,
                          "ads_accooun_id": "act_1234567890",
                          "account_name": "Main Ad Account",
                          "external_user_id": "external-user-123"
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
        "security": [],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271944-run"
      }
    },
    "/api/v1/meta/campaign/lead": {
      "post": {
        "summary": "Create a lead campaign",
        "deprecated": false,
        "description": "Creates a Meta lead generation campaign.",
        "operationId": "MetaController_createLeadCampaign",
        "tags": [
          "Meta - Campaigns"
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
                "type": "object",
                "additionalProperties": true,
                "properties": {}
              },
              "examples": {
                "default": {
                  "value": {
                    "name": "Lead Gen - March",
                    "objective": "OUTCOME_LEADS",
                    "status": "PAUSED",
                    "special_ad_categories": [],
                    "daily_budget": 5000
                  },
                  "summary": "default"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta lead campaign.",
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
                        "id": "120000000002",
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271969-run"
      }
    },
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
    },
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
      },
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
    },
    "/api/v1/meta/lead-form": {
      "post": {
        "summary": "Create a Meta lead form",
        "deprecated": false,
        "description": "Creates a lead form for the requested Meta ad account.",
        "operationId": "MetaController_createLeadForm",
        "tags": [
          "Meta - Lead Forms"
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta lead form creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta lead form.",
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
                        "id": "600000000000001",
                        "name": "Spring Lead Form",
                        "status": "ACTIVE",
                        "locale": "EN_US"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271967-run"
      },
      "get": {
        "summary": "List Meta lead forms",
        "deprecated": false,
        "description": "Returns lead forms for the requested Meta page.",
        "operationId": "MetaController_getLeadForms",
        "tags": [
          "Meta - Lead Forms"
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
            "name": "pageId",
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
        "responses": {
          "200": {
            "description": "Meta lead form list.",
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
                            "id": "600000000000001",
                            "name": "Spring Lead Form",
                            "status": "ACTIVE",
                            "locale": "EN_US",
                            "leads_count": 1372,
                            "created_time": "2026-02-20T09:10:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271968-run"
      }
    },
    "/api/v1/meta/pixels": {
      "post": {
        "summary": "Create a Meta pixel",
        "deprecated": false,
        "description": "Creates a Meta pixel for the requested ad account.",
        "operationId": "MetaController_createPixel",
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta pixel creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta pixel.",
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
                        "id": "700000000000001",
                        "name": "Acme Website Pixel"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271959-run"
      },
      "get": {
        "summary": "List Meta pixels",
        "deprecated": false,
        "description": "Returns pixels linked to the requested Meta ad account.",
        "operationId": "MetaController_getPixels",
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
        "responses": {
          "200": {
            "description": "Meta pixel list.",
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
                            "id": "700000000000001",
                            "name": "Acme Website Pixel",
                            "last_fired_time": "2026-03-30T11:42:10+0000",
                            "is_created_by_business": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271960-run"
      }
    },
    "/api/v1/meta/campaign/sales": {
      "post": {
        "summary": "Create a sales campaign",
        "deprecated": false,
        "description": "Creates a Meta sales campaign.",
        "operationId": "MetaController_createSalesCampaign",
        "tags": [
          "Meta - Campaigns"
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta sales campaign creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta sales campaign.",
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
                        "id": "120000000006",
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271973-run"
      }
    },
    "/api/v1/tiktok/smart/ads/create": {
      "post": {
        "summary": "Create a TikTok Smart+ ad",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ ad. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusAd",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusAdDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad create response payload.",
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
                        "smart_plus_ad_id": "1794682311112223334"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274375-run"
      }
    },
    "/api/v1/tiktok/smart/adgroups/create": {
      "post": {
        "summary": "Create a TikTok Smart+ ad group",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ ad group. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusAdgroup",
        "tags": [
          "TikTok - Smart+ Ad Groups"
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusAdgroupDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad group create response payload.",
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
                        "adgroup_id": "1794682309876543210"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274372-run"
      }
    },
    "/api/v1/tiktok/smart/campaigns/create": {
      "post": {
        "summary": "Create a TikTok Smart+ campaign",
        "deprecated": false,
        "description": "Creates an Upgraded Smart+ campaign for a validated ad account owned by the authenticated external user. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_createSmartPlusCampaign",
        "tags": [
          "TikTok - Smart+ Campaigns"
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
                "$ref": "#/components/schemas/CreateTikTokSmartPlusCampaignDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign create response payload.",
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
                        "campaign_id": "1794682301234567890"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274369-run"
      }
    },
    "/api/v1/meta/campaign/traffic": {
      "post": {
        "summary": "Create a traffic campaign",
        "deprecated": false,
        "description": "Creates a Meta traffic campaign.",
        "operationId": "MetaController_createTrafficCampaign",
        "tags": [
          "Meta - Campaigns"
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta traffic campaign creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta traffic campaign.",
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
                        "id": "120000000004",
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271971-run"
      }
    },
    "/api/v1/meta/campaign/awareness": {
      "post": {
        "summary": "Create an awareness campaign",
        "deprecated": false,
        "description": "Creates a Meta awareness campaign.",
        "operationId": "MetaController_createAwarenessCampaign",
        "tags": [
          "Meta - Campaigns"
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta awareness campaign creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta awareness campaign.",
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
                        "id": "120000000003",
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271970-run"
      }
    },
    "/api/v1/meta/campaign/engagement": {
      "post": {
        "summary": "Create an engagement campaign",
        "deprecated": false,
        "description": "Creates a Meta engagement campaign.",
        "operationId": "MetaController_createEngagementCampaign",
        "tags": [
          "Meta - Campaigns"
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
                "type": "object",
                "additionalProperties": true,
                "description": "Provider-specific payload forwarded to the Meta engagement campaign creation endpoint.",
                "properties": {}
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Created Meta engagement campaign.",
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
                        "id": "120000000005",
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271972-run"
      }
    },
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
    },
    "/api/v1/tiktok/assets/ads": {
      "post": {
        "summary": "Create TikTok assets",
        "deprecated": false,
        "description": "Creates TikTok campaigns, ad groups, or ads for a validated ad account owned by the authenticated external user. Request item shape depends on level, and additional conditional validation rules are enforced server-side.",
        "operationId": "TiktokController_createAd",
        "tags": [
          "TikTok - Assets"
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
                "allOf": [
                  {
                    "$ref": "#/components/schemas/CreateAssetsDto"
                  },
                  {
                    "type": "object",
                    "properties": {
                      "body": {
                        "type": "array",
                        "items": {
                          "oneOf": [
                            {
                              "$ref": "#/components/schemas/CreateCampaignDto"
                            },
                            {
                              "$ref": "#/components/schemas/CreateAdGroupDto"
                            },
                            {
                              "$ref": "#/components/schemas/CreateAdDto"
                            }
                          ]
                        }
                      }
                    }
                  }
                ]
              },
              "examples": {
                "campaign": {
                  "value": {
                    "adAccountId": "1234567890123456789",
                    "level": "campaign",
                    "body": [
                      {
                        "campaign_name": "Summer Launch",
                        "objective_type": "TRAFFIC",
                        "budget_mode": "BUDGET_MODE_DAY",
                        "budget": 100
                      }
                    ]
                  },
                  "summary": "Create campaign"
                },
                "adgroup": {
                  "value": {
                    "adAccountId": "1234567890123456789",
                    "level": "adgroup",
                    "levelId": "7428391029384756",
                    "body": [
                      {
                        "adgroup_name": "Retargeting Ad Group",
                        "budget_mode": "BUDGET_MODE_DAY",
                        "budget": 50,
                        "schedule_type": "SCHEDULE_FROM_NOW",
                        "schedule_start_time": "2026-05-20 12:00:00",
                        "optimization_goal": "CLICK",
                        "billing_event": "CPC",
                        "pacing": "PACING_MODE_SMOOTH"
                      }
                    ]
                  },
                  "summary": "Create ad group"
                },
                "ad": {
                  "value": {
                    "adAccountId": "1234567890123456789",
                    "level": "ad",
                    "levelId": "9988776655443322",
                    "body": [
                      {
                        "ad_name": "Spark Video Ad",
                        "identity_type": "BC_AUTH_TT",
                        "identity_id": "1122334455667788",
                        "identity_authorized_bc_id": "2233445566778899",
                        "ad_format": "SINGLE_VIDEO",
                        "ad_text": "Shop now",
                        "video_id": "v1234567890",
                        "image_ids": [
                          "img123"
                        ],
                        "call_to_action": "SHOP_NOW",
                        "landing_page_url": "https://example.com"
                      }
                    ]
                  },
                  "summary": "Create ad"
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok asset creation result.",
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
                        "ad_ids": [
                          "1789234567890123456"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532361-run"
      }
    },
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
    },
    "/api/v1/meta/audience/estimate": {
      "get": {
        "summary": "Estimate audience size",
        "deprecated": false,
        "description": "Executes the current audience size estimation flow using the supplied targeting payload. This route currently accepts a body on a GET request because that is how the runtime is implemented.",
        "operationId": "MetaController_estimateAudienceSize",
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
                "$ref": "#/components/schemas/EstimateAudienceDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Meta audience estimate result.",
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
                            "estimate_ready": true,
                            "estimate_mau_lower_bound": 8200000,
                            "estimate_mau_upper_bound": 9700000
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271958-run"
      }
    },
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
    },
    "/api/v1/connections": {
      "post": {
        "summary": "Generate OAuth authorization URL",
        "deprecated": false,
        "description": "Creates the provider-specific authorization URL for a new connection owned by the authenticated external user.",
        "operationId": "ConnectionsController_create",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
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
        "requestBody": {
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/CreateConnectionDto"
              },
              "examples": {
                "default": {
                  "value": {
                    "platform": "meta",
                    "redirect": "https://scalvo.ai"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Provider authorization URL for the requested platform.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/AuthUrlDto"
                    }
                  ],
                  "examples": [
                    {
                      "authUrl": "https://www.facebook.com/v19.0/dialog/oauth?client_id=1234567890&redirect_uri=https%3A%2F%2Fapi.adlyfy.dev%2Fapi%2Fv1%2Fmeta%2Fredirect%2Fcallback&state=eyJ0ZW5hbnRJZCI6Ii4uLiJ9"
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
          },
          "500": {
            "description": "",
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271942-run"
      },
      "get": {
        "summary": "Get all external-user connections",
        "deprecated": false,
        "description": "",
        "operationId": "ConnectionsController_getAllConnections",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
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
            "description": "Current connection list for the authenticated external user.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "examples": [
                    {
                      "success": true,
                      "count": 1,
                      "data": [
                        {
                          "id": "c1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
                          "platform": "meta",
                          "adsAccounts": [
                            {
                              "adsAccount": {
                                "id": "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5061",
                                "accountName": "Main Ad Account",
                                "accountId": "act_1234567890"
                              }
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  "properties": {}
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271943-run"
      }
    },
    "/api/v1/meta/ad-accounts/details": {
      "get": {
        "summary": "Get Meta ad account details",
        "deprecated": false,
        "description": "Returns detailed metadata for the requested Meta ad account.",
        "operationId": "MetaController_getAdAccountDetails",
        "tags": [
          "Meta - Ad Accounts & Business"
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
        "responses": {
          "200": {
            "description": "Meta ad account details.",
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
                        "id": "act_1234567890",
                        "account_id": "1234567890",
                        "name": "Acme Main Ad Account",
                        "currency": "USD",
                        "account_status": 1,
                        "timezone_name": "America/New_York",
                        "amount_spent": "154200",
                        "balance": "0",
                        "spend_cap": "500000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271954-run"
      }
    },
    "/api/v1/meta/adcreatives/{adcreativeId}": {
      "get": {
        "summary": "Get Meta ad creative details",
        "deprecated": false,
        "description": "Returns details for the requested Meta ad creative.",
        "operationId": "MetaController_getAdcreativeById",
        "tags": [
          "Meta - Ad Creatives"
        ],
        "parameters": [
          {
            "name": "adcreativeId",
            "in": "path",
            "description": "Meta ad creative identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "description": "Optional comma-separated or repeated list of Meta ad creative fields.",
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
                  "object_story_spec"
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
            "description": "Meta ad creative details.",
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
                        "id": "120000000200",
                        "name": "March Lead Creative",
                        "object_type": "SHARE",
                        "thumbnail_url": "https://scontent.xx.fbcdn.net/v/t45.thumb.jpg",
                        "object_story_spec": {
                          "page_id": "112233445566778",
                          "link_data": {
                            "message": "Get your free quote",
                            "link": "https://acme.example/quote"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271986-run"
      }
    },
    "/api/v1/meta/ads/{adId}": {
      "get": {
        "summary": "Get Meta ad details",
        "deprecated": false,
        "description": "Returns details for the requested Meta ad.",
        "operationId": "MetaController_getAdById",
        "tags": [
          "Meta - Ads"
        ],
        "parameters": [
          {
            "name": "adId",
            "in": "path",
            "description": "Meta ad identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "name": "campaignId",
            "in": "query",
            "description": "Optional campaign ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000001"
              ]
            }
          },
          {
            "name": "adsetId",
            "in": "query",
            "description": "Optional ad set ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000010"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad fields.",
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
                  "status"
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
            "description": "Meta ad details.",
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
                        "id": "120000000100",
                        "name": "March - US - Ad 1",
                        "status": "ACTIVE",
                        "adset_id": "120000000010",
                        "campaign_id": "120000000001",
                        "creative": {
                          "id": "120000000200"
                        },
                        "created_time": "2026-03-01T10:05:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271983-run"
      }
    },
    "/api/v1/meta/adsets/{adsetId}": {
      "get": {
        "summary": "Get Meta ad set details",
        "deprecated": false,
        "description": "Returns details for the requested Meta ad set.",
        "operationId": "MetaController_getAdsetById",
        "tags": [
          "Meta - Ad Sets"
        ],
        "parameters": [
          {
            "name": "adsetId",
            "in": "path",
            "description": "Meta ad set identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "name": "campaignId",
            "in": "query",
            "description": "Optional campaign ID used to filter ad sets.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000001"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad set fields.",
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
                  "status"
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
            "description": "Meta ad set details.",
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
                        "id": "120000000010",
                        "name": "March - US - 25-45",
                        "status": "ACTIVE",
                        "effective_status": "ACTIVE",
                        "campaign_id": "120000000001",
                        "optimization_goal": "LEAD_GENERATION",
                        "billing_event": "IMPRESSIONS",
                        "daily_budget": "5000",
                        "targeting": {
                          "geo_locations": {
                            "countries": [
                              "US"
                            ]
                          },
                          "age_min": 25,
                          "age_max": 45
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271979-run"
      }
    },
    "/api/v1/meta/businesses/{businessId}": {
      "get": {
        "summary": "Get Meta business details",
        "deprecated": false,
        "description": "Returns detailed metadata for the requested Meta business.",
        "operationId": "MetaController_getBusinessDetails",
        "tags": [
          "Meta - Ad Accounts & Business"
        ],
        "parameters": [
          {
            "name": "businessId",
            "in": "path",
            "description": "Meta business identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Meta business details.",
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
                        "id": "981234567890123",
                        "name": "Acme Inc.",
                        "verification_status": "verified",
                        "created_time": "2025-11-12T09:22:00+0000",
                        "primary_page": "112233445566778"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271956-run"
      }
    },
    "/api/v1/meta/campaigns/single/{campaignId}": {
      "get": {
        "summary": "Get Meta campaign details",
        "deprecated": false,
        "description": "Returns details for the requested Meta campaign.",
        "operationId": "MetaController_getCampaignById",
        "tags": [
          "Meta - Campaigns"
        ],
        "parameters": [
          {
            "name": "campaignId",
            "in": "path",
            "description": "Meta campaign identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "description": "Optional comma-separated or repeated list of Meta campaign fields.",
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
                  "status"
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
            "description": "Meta campaign details.",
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
                        "id": "120000000001",
                        "name": "Lead Gen - March",
                        "objective": "OUTCOME_LEADS",
                        "status": "ACTIVE",
                        "effective_status": "ACTIVE",
                        "daily_budget": "5000",
                        "created_time": "2026-03-01T10:00:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271976-run"
      }
    },
    "/api/v1/meta/custom-conversions/{customConversionId}": {
      "get": {
        "summary": "Get Meta custom conversion details",
        "deprecated": false,
        "description": "Returns details for the requested Meta custom conversion.",
        "operationId": "MetaController_getCustomConversionById",
        "tags": [
          "Meta - Pixels & Conversions"
        ],
        "parameters": [
          {
            "name": "customConversionId",
            "in": "path",
            "description": "Meta custom conversion identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
          {
            "name": "adAccountId",
            "in": "query",
            "description": "Optional ad account identifier used when the downstream service validates gateway context.",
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
            "description": "Pagination cursor passthrough when needed by the provider.",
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
            "description": "Meta custom conversion details.",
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
                        "custom_event_type": "PURCHASE",
                        "default_conversion_value": 100,
                        "rule": "{\"and\":[{\"event\":{\"eq\":\"Purchase\"}},{\"value\":{\"gt\":100}}]}",
                        "creation_time": "2026-02-15T14:03:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271963-run"
      }
    },
    "/api/v1/meta/pixels/{pixelId}/dataset-quality": {
      "get": {
        "summary": "Get Meta dataset quality",
        "deprecated": false,
        "description": "Returns dataset quality information for the requested Meta pixel.",
        "operationId": "MetaController_getDataSetQuality",
        "tags": [
          "Meta - Pixels & Conversions"
        ],
        "parameters": [
          {
            "name": "pixelId",
            "in": "path",
            "description": "Meta pixel identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Meta dataset quality details.",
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
                            "event_name": "Purchase",
                            "event_match_quality": "GREAT",
                            "matched_events": 15230,
                            "total_events": 16800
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271966-run"
      }
    },
    "/api/v1/meta/pixels/{pixelId}": {
      "get": {
        "summary": "Get Meta pixel details",
        "deprecated": false,
        "description": "Returns metadata for the requested Meta pixel.",
        "operationId": "MetaController_getPixelById",
        "tags": [
          "Meta - Pixels & Conversions"
        ],
        "parameters": [
          {
            "name": "pixelId",
            "in": "path",
            "description": "Meta pixel identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Meta pixel details.",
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
                        "id": "700000000000001",
                        "name": "Acme Website Pixel",
                        "last_fired_time": "2026-03-30T11:42:10+0000",
                        "is_created_by_business": true,
                        "creation_time": "2025-12-01T08:00:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271964-run"
      }
    },
    "/api/v1/meta/pixels/{pixelId}/stats": {
      "get": {
        "summary": "Get Meta pixel stats",
        "deprecated": false,
        "description": "Returns event and aggregation statistics for the requested Meta pixel.",
        "operationId": "MetaController_getPixelStats",
        "tags": [
          "Meta - Pixels & Conversions"
        ],
        "parameters": [
          {
            "name": "pixelId",
            "in": "path",
            "description": "Meta pixel identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "name": "aggregation",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "startTime",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "endTime",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "event",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "eventSource",
            "in": "query",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "isAggregated",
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
        "responses": {
          "200": {
            "description": "Meta pixel statistics.",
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
                            "timestamp": "2026-03-01T00:00:00+0000",
                            "count": 4200,
                            "event": "Purchase"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271965-run"
      }
    },
    "/api/v1/google/import": {
      "get": {
        "summary": "Import a Google ad account",
        "deprecated": false,
        "description": "Validates ownership of the Google ad account and triggers the import flow for the authenticated external user.",
        "operationId": "GoogleController_import",
        "tags": [
          "Google"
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
        "responses": {
          "200": {
            "description": "Google import trigger result.",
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
                        "jobId": "128"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271997-run"
      }
    },
    "/api/v1/tiktok/import": {
      "post": {
        "summary": "Import a TikTok ad account",
        "deprecated": false,
        "description": "Validates ownership of the TikTok ad account and triggers the import flow for the authenticated external user.",
        "operationId": "TiktokController_import",
        "tags": [
          "TikTok - Account & Import"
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
            "description": "TikTok import trigger result.",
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
                        "JobId": "import-7524374241765212177-20260711"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532357-run"
      }
    },
    "/api/v1/meta/import": {
      "get": {
        "summary": "Import Meta ad account data",
        "deprecated": false,
        "description": "Triggers the Meta import flow for the requested ad account after validating external-user ownership.",
        "operationId": "MetaController_importAdAccountData",
        "tags": [
          "Meta - Ad Accounts & Business"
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
        "responses": {
          "200": {
            "description": "Meta import trigger result.",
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
                        "success": true,
                        "adAccountId": "act_1234567890",
                        "status": "IMPORT_STARTED"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271948-run"
      }
    },
    "/api/v1/google/list-accessible-accounts": {
      "get": {
        "summary": "List accessible Google ad accounts",
        "deprecated": false,
        "description": "Returns the Google ad accounts accessible through the authenticated external user connection.",
        "operationId": "GoogleController_getAdAccounts",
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
            "description": "Accessible Google ad accounts.",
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
                          "id": "9876543210",
                          "name": "Acme MCC",
                          "level": "manager",
                          "customerIdDisplay": "987-654-3210"
                        },
                        {
                          "id": "1234567890",
                          "name": "Acme Retail",
                          "level": "client",
                          "customerIdDisplay": "123-456-7890"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271996-run"
      }
    },
    "/api/v1/meta/adsets/{adsetId}/ads": {
      "get": {
        "summary": "List ads for a Meta ad set",
        "deprecated": false,
        "description": "Returns ads that belong to the requested Meta ad set.",
        "operationId": "MetaController_getAdsForAdset",
        "tags": [
          "Meta - Ad Sets"
        ],
        "parameters": [
          {
            "name": "adsetId",
            "in": "path",
            "description": "Meta ad set identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "name": "adId",
            "in": "query",
            "description": "Optional list of ad IDs to fetch.",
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
            }
          },
          {
            "name": "campaignId",
            "in": "query",
            "description": "Optional campaign ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000001"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad fields.",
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
                  "status"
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
            "description": "Ads under the requested Meta ad set.",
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
                            "id": "120000000100",
                            "name": "March - US - Ad 1",
                            "status": "ACTIVE",
                            "adset_id": "120000000010",
                            "campaign_id": "120000000001",
                            "creative": {
                              "id": "120000000200"
                            }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271980-run"
      }
    },
    "/api/v1/meta/campaigns/{campaignId}/ads": {
      "get": {
        "summary": "List ads for a Meta campaign",
        "deprecated": false,
        "description": "Returns ads that belong to the requested Meta campaign.",
        "operationId": "MetaController_getAdsForCampaign",
        "tags": [
          "Meta - Campaigns"
        ],
        "parameters": [
          {
            "name": "campaignId",
            "in": "path",
            "description": "Meta campaign identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
            "name": "adId",
            "in": "query",
            "description": "Optional list of ad IDs to fetch.",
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
            }
          },
          {
            "name": "adsetId",
            "in": "query",
            "description": "Optional ad set ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000010"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad fields.",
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
                  "status"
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
            "description": "Ads under the requested Meta campaign.",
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
                            "id": "120000000100",
                            "name": "Lead Gen - March - Ad 1",
                            "status": "ACTIVE",
                            "adset_id": "120000000010",
                            "campaign_id": "120000000001",
                            "creative": {
                              "id": "120000000200"
                            },
                            "created_time": "2026-03-01T10:05:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271977-run"
      }
    },
    "/api/v1/meta/businesses/{businessId}/ad-accounts": {
      "get": {
        "summary": "List business-owned ad accounts",
        "deprecated": false,
        "description": "Returns the ad accounts owned by the requested Meta business.",
        "operationId": "MetaController_listBusinessAdAccounts",
        "tags": [
          "Meta - Ad Accounts & Business"
        ],
        "parameters": [
          {
            "name": "businessId",
            "in": "path",
            "description": "Meta business identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Business-owned Meta ad accounts.",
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
                            "id": "act_1234567890",
                            "account_id": "1234567890",
                            "name": "Acme Main Ad Account",
                            "currency": "USD",
                            "account_status": 1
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271957-run"
      }
    },
    "/api/v1/meta/businesses/{businessId}/product-catalogs": {
      "get": {
        "summary": "List business product catalogs",
        "deprecated": false,
        "description": "Returns product catalogs owned by the requested Meta business.",
        "operationId": "MetaController_listBusinessProductCatalogs",
        "tags": [
          "Meta - Ad Accounts & Business"
        ],
        "parameters": [
          {
            "name": "businessId",
            "in": "path",
            "description": "Meta business identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Business-owned Meta product catalogs.",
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
                            "id": "790000000000001",
                            "name": "Acme Product Catalog",
                            "product_count": 1248,
                            "vertical": "commerce"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532313-run"
      }
    },
    "/api/v1/meta/customAudience": {
      "get": {
        "summary": "List custom audiences",
        "deprecated": false,
        "description": "Returns custom Meta audiences for the requested ad account.",
        "operationId": "MetaController_getCustomAudience",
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
        "responses": {
          "200": {
            "description": "Custom audience list.",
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
                            "id": "238987654321",
                            "name": "Website Visitors - 30d",
                            "subtype": "WEBSITE",
                            "approximate_count_lower_bound": 42000,
                            "approximate_count_upper_bound": 44000,
                            "operation_status": {
                              "code": 200,
                              "description": "Normal"
                            }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271951-run"
      }
    },
    "/api/v1/meta/ad-accounts": {
      "get": {
        "summary": "List Meta ad accounts",
        "deprecated": false,
        "description": "Returns the Meta ad accounts available to the current connection context.",
        "operationId": "MetaController_listAdAccounts",
        "tags": [
          "Meta - Ad Accounts & Business"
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
        "responses": {
          "200": {
            "description": "Meta ad account list.",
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
                            "id": "act_1234567890",
                            "account_id": "1234567890",
                            "name": "Acme Main Ad Account",
                            "currency": "USD",
                            "account_status": 1,
                            "timezone_name": "America/New_York",
                            "amount_spent": "154200"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271953-run"
      }
    },
    "/api/v1/meta/adcreatives": {
      "get": {
        "summary": "List Meta ad creatives",
        "deprecated": false,
        "description": "Returns ad creatives visible to the requested ad account and external-user context.",
        "operationId": "MetaController_listAdCreatives",
        "tags": [
          "Meta - Ad Creatives"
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
            "name": "adcreativeId",
            "in": "query",
            "description": "Optional list of ad creative IDs to fetch.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "120000000200"
                ]
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad creative fields.",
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
                  "object_story_spec"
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
            "description": "Meta ad creative list.",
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
                            "id": "120000000200",
                            "name": "March Lead Creative",
                            "object_type": "SHARE",
                            "thumbnail_url": "https://scontent.xx.fbcdn.net/v/t45.thumb.jpg",
                            "object_story_spec": {
                              "page_id": "112233445566778",
                              "link_data": {
                                "message": "Get your free quote",
                                "link": "https://acme.example/quote"
                              }
                            }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271984-run"
      }
    },
    "/api/v1/meta/adsets": {
      "get": {
        "summary": "List Meta ad sets",
        "deprecated": false,
        "description": "Returns ad sets visible to the requested ad account and external-user context.",
        "operationId": "MetaController_listAdsets",
        "tags": [
          "Meta - Ad Sets"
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
            "name": "adsetId",
            "in": "query",
            "description": "Optional ad set ID to fetch.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000010"
              ]
            }
          },
          {
            "name": "campaignId",
            "in": "query",
            "description": "Optional campaign ID used to filter ad sets.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000001"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad set fields.",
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
                  "status"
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
            "description": "Meta ad set list.",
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
                            "id": "120000000010",
                            "name": "March - US - 25-45",
                            "status": "ACTIVE",
                            "effective_status": "ACTIVE",
                            "campaign_id": "120000000001",
                            "optimization_goal": "LEAD_GENERATION",
                            "billing_event": "IMPRESSIONS",
                            "daily_budget": "5000",
                            "created_time": "2026-03-01T10:02:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271978-run"
      }
    },
    "/api/v1/meta/ads": {
      "get": {
        "summary": "List Meta ads",
        "deprecated": false,
        "description": "Returns ads visible to the requested ad account and external-user context.",
        "operationId": "MetaController_listAds",
        "tags": [
          "Meta - Ads"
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
            "name": "adId",
            "in": "query",
            "description": "Optional list of ad IDs to fetch.",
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
            }
          },
          {
            "name": "campaignId",
            "in": "query",
            "description": "Optional campaign ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000001"
              ]
            }
          },
          {
            "name": "adsetId",
            "in": "query",
            "description": "Optional ad set ID used to filter ads.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "120000000010"
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta ad fields.",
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
                  "status"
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
            "description": "Meta ads list.",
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
                            "id": "120000000100",
                            "name": "March - US - Ad 1",
                            "status": "ACTIVE",
                            "adset_id": "120000000010",
                            "campaign_id": "120000000001",
                            "creative": {
                              "id": "120000000200"
                            },
                            "created_time": "2026-03-01T10:05:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271981-run"
      }
    },
    "/api/v1/meta/businesses": {
      "get": {
        "summary": "List Meta businesses",
        "deprecated": false,
        "description": "Returns Meta businesses visible to the current connection context.",
        "operationId": "MetaController_listBusinesses",
        "tags": [
          "Meta - Ad Accounts & Business"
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
        "responses": {
          "200": {
            "description": "Meta business list.",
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
                            "id": "981234567890123",
                            "name": "Acme Inc.",
                            "verification_status": "verified",
                            "created_time": "2025-11-12T09:22:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271955-run"
      }
    },
    "/api/v1/meta/campaigns": {
      "get": {
        "summary": "List Meta campaigns",
        "deprecated": false,
        "description": "Returns campaigns visible to the requested ad account and external-user context.",
        "operationId": "MetaController_listCampaigns",
        "tags": [
          "Meta - Campaigns"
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
            "name": "campaignId",
            "in": "query",
            "description": "Optional list of campaign IDs to fetch.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "120000000001",
                  "120000000002"
                ]
              ]
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Optional comma-separated or repeated list of Meta campaign fields.",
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
                  "status"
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
            "description": "Meta campaign list.",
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
                            "id": "120000000001",
                            "name": "Lead Gen - March",
                            "objective": "OUTCOME_LEADS",
                            "status": "ACTIVE",
                            "effective_status": "ACTIVE",
                            "daily_budget": "5000",
                            "created_time": "2026-03-01T10:00:00+0000"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271975-run"
      }
    },
    "/api/v1/meta/pages": {
      "get": {
        "summary": "List Meta pages for an ad account",
        "deprecated": false,
        "description": "Returns pages accessible from the requested Meta ad account.",
        "operationId": "MetaController_getAdAccountPagess",
        "tags": [
          "Meta - Ad Accounts & Business"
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
        "responses": {
          "200": {
            "description": "Meta page list.",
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
                            "id": "112233445566778",
                            "name": "Acme Storefront",
                            "category": "Retail Company",
                            "tasks": [
                              "ADVERTISE",
                              "ANALYZE",
                              "MANAGE"
                            ]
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271949-run"
      }
    },
    "/api/v1/meta/savedAudience": {
      "get": {
        "summary": "List saved audiences",
        "deprecated": false,
        "description": "Returns saved Meta audiences for the requested ad account.",
        "operationId": "MetaController_getSavedAudience",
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
        "responses": {
          "200": {
            "description": "Saved audience list.",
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
                            "id": "238123456789",
                            "name": "US Broad - Interests",
                            "approximate_count_lower_bound": 8200000,
                            "approximate_count_upper_bound": 9700000,
                            "targeting": {
                              "geo_locations": {
                                "countries": [
                                  "US"
                                ]
                              }
                            }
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271950-run"
      }
    },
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
    },
    "/api/v1/google/assets": {
      "get": {
        "summary": "Read Google assets",
        "deprecated": false,
        "description": "Reads Google entities and reporting assets for a validated ad account owned by the authenticated external user.",
        "operationId": "GoogleController_getAssets",
        "tags": [
          "Google"
        ],
        "parameters": [
          {
            "name": "page",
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
        "responses": {
          "200": {
            "description": "Paginated Google entities for the requested level (e.g. campaign, adGroup, ad).",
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
                            "id": "11111111",
                            "name": "Search - Brand",
                            "status": "ENABLED",
                            "advertisingChannelType": "SEARCH"
                          }
                        ],
                        "pagination": {
                          "total": 1,
                          "page": 1,
                          "limit": 100,
                          "totalPages": 1,
                          "hasNextPage": false,
                          "hasPrevPage": false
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271999-run"
      }
    },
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
    },
    "/api/v1/connections/{id}/insights": {
      "get": {
        "summary": "Read Meta ad account insights through the connection surface",
        "deprecated": false,
        "description": "Fetches Meta insights for a linked ad account by using the connection resolved for the authenticated external user.",
        "operationId": "ConnectionsController_getInsights",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
          {
            "name": "start_date",
            "in": "query",
            "description": "Start date for the insights window.",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "end_date",
            "in": "query",
            "description": "End date for the insights window.",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "metrics",
            "in": "query",
            "description": "Comma-separated list of Meta insight metrics.",
            "required": false,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "breakdown",
            "in": "query",
            "description": "Optional Meta insights breakdown value.",
            "required": false,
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
        "responses": {
          "200": {
            "description": "Insights payload for the requested linked ad account.",
            "content": {
              "application/json": {
                "schema": {
                  "allOf": [
                    {
                      "$ref": "#/components/schemas/GenericObjectDto"
                    }
                  ],
                  "examples": [
                    {
                      "data": [
                        {
                          "date_start": "2026-06-01",
                          "date_stop": "2026-06-30",
                          "impressions": "12345",
                          "clicks": "678",
                          "spend": "123.45"
                        }
                      ],
                      "paging": {
                        "cursors": {
                          "before": "MAZDZD",
                          "after": "MjQZD"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271947-run"
      }
    },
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
    },
    "/api/v1/tiktok/assets": {
      "get": {
        "summary": "Read TikTok assets",
        "deprecated": false,
        "description": "Reads TikTok entities for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_getAssets",
        "tags": [
          "TikTok - Assets"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "7000000000000000001"
              ]
            }
          },
          {
            "name": "externalUserId",
            "in": "query",
            "description": "Optional external user identifier passed through to downstream TikTok operations.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "external-user-123"
              ]
            }
          },
          {
            "name": "token",
            "in": "query",
            "description": "Optional TikTok access token forwarded by the gateway after ownership validation.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "tt-access-token"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "Entity level to read from TikTok.",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "ad",
                "adgroup",
                "campaign",
                "ADVERTISER"
              ]
            }
          },
          {
            "name": "filter",
            "in": "query",
            "description": "Optional filter applied to the TikTok read request, narrowing results by field and value.",
            "required": false,
            "schema": {
              "$ref": "#/components/schemas/Object"
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Field list to request from TikTok.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "campaign_id",
                  "campaign_name",
                  "operation_status"
                ]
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
            "description": "TikTok assets response payload.",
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
                        "list": [
                          {
                            "advertiser_id": "7000000000000000000",
                            "campaign_id": "1800000000000000000",
                            "campaign_name": "Smart+ Spring",
                            "operation_status": "ENABLE",
                            "objective_type": "LEAD_GENERATION",
                            "budget": 100,
                            "budget_mode": "BUDGET_MODE_DAY",
                            "create_time": "2026-03-01 10:00:00"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37272001-run"
      }
    },
    "/api/v1/tiktok/insights": {
      "get": {
        "summary": "Read TikTok insights",
        "deprecated": false,
        "description": "Reads TikTok reporting insights for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_getInsights",
        "tags": [
          "TikTok - Insights"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "7000000000000000001"
              ]
            }
          },
          {
            "name": "externalUserId",
            "in": "query",
            "description": "Optional external user identifier passed through to downstream TikTok operations.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "external-user-123"
              ]
            }
          },
          {
            "name": "token",
            "in": "query",
            "description": "Optional TikTok access token forwarded by the gateway after ownership validation.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "tt-access-token"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "Entity level to read from TikTok.",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "ad",
                "adgroup",
                "campaign",
                "ADVERTISER"
              ]
            }
          },
          {
            "name": "filter",
            "in": "query",
            "description": "Optional filter applied to the TikTok read request, narrowing results by field and value.",
            "required": false,
            "schema": {
              "$ref": "#/components/schemas/Object"
            }
          },
          {
            "name": "fields",
            "in": "query",
            "description": "Field list to request from TikTok.",
            "required": false,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "campaign_id",
                  "campaign_name",
                  "operation_status"
                ]
              ]
            }
          },
          {
            "name": "start_date",
            "in": "query",
            "description": "Start date of the reporting window (inclusive), formatted as YYYY-MM-DD.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "2025-01-24"
              ]
            }
          },
          {
            "name": "end_date",
            "in": "query",
            "description": "End date of the reporting window (inclusive), formatted as YYYY-MM-DD.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "2025-12-24"
              ]
            }
          },
          {
            "name": "metrics",
            "in": "query",
            "description": "Metrics to retrieve from the TikTok reporting API.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          {
            "name": "dimensions",
            "in": "query",
            "description": "Dimensions for grouping data. Must follow TikTok grouping rules.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "string",
                "enum": [
                  "advertiser_id",
                  "campaign_id",
                  "adgroup_id",
                  "ad_id",
                  "stat_time_day",
                  "stat_time_hour",
                  "country_code",
                  "ad_type",
                  "custom_event_type",
                  "image_id",
                  "video_material_id",
                  "event_source_id",
                  "page_id",
                  "component_name",
                  "room_id",
                  "post_id",
                  "search_terms",
                  "search_keyword",
                  "match_type",
                  "skan_postback_sequence"
                ]
              },
              "examples": [
                [
                  "ad_id",
                  "stat_time_day"
                ]
              ]
            }
          },
          {
            "name": "report_type",
            "in": "query",
            "description": "Optional report type accepted by the TikTok reporting API.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "BASIC"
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
            "description": "TikTok insights response payload.",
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
                        "list": [
                          {
                            "dimensions": {
                              "stat_time_day": "2026-03-01"
                            },
                            "metrics": {
                              "spend": "250.00",
                              "impressions": "40000",
                              "clicks": "1200",
                              "conversion": "35",
                              "cpc": "0.21",
                              "ctr": "3.00"
                            }
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532359-run"
      }
    },
    "/api/v1/tiktok/pixels/events": {
      "post": {
        "summary": "Read TikTok pixel event statistics",
        "deprecated": false,
        "description": "Reads TikTok pixel event statistics for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_getPixelEvents",
        "tags": [
          "TikTok - Pixels"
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
                "$ref": "#/components/schemas/ReadTikTokPixelEventsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok pixel event stats response payload.",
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
                        "pixels": [
                          {
                            "pixel_id": "7193226612345678901",
                            "events": [
                              {
                                "type": "CompletePayment",
                                "statistics": {
                                  "count": "512",
                                  "value": "10240.00"
                                }
                              }
                            ]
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37272003-run"
      }
    },
    "/api/v1/tiktok/pixels": {
      "post": {
        "summary": "Read TikTok pixels",
        "deprecated": false,
        "description": "Reads TikTok pixels for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_getPixels",
        "tags": [
          "TikTok - Pixels"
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
                "$ref": "#/components/schemas/ReadTikTokPixelsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok pixels response payload.",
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
                        "pixels": [
                          {
                            "pixel_id": "7193226612345678901",
                            "pixel_code": "ABCDEFGHIJKLMNOP",
                            "name": "Website Pixel",
                            "pixel_category": "ONSITE",
                            "advertiser_id": "7524374241765212177"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37272002-run"
      }
    },
    "/api/v1/tiktok/smart/adgroups": {
      "post": {
        "summary": "Read TikTok Smart+ ad groups",
        "deprecated": false,
        "description": "Reads TikTok Upgraded Smart+ ad groups for a validated ad account owned by the authenticated external user. Filters supplied in the `filtering` object are forwarded verbatim to TikTok.",
        "operationId": "TiktokController_getSmartPlusAdgroups",
        "tags": [
          "TikTok - Smart+ Ad Groups"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusAdgroupsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad group list response payload.",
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
                        "list": [
                          {
                            "adgroup_id": "1794682309876543210",
                            "adgroup_name": "Smart+ Ad Group 1",
                            "campaign_id": "1794682301234567890",
                            "optimization_goal": "CONVERT",
                            "budget_mode": "BUDGET_MODE_DAY",
                            "budget": 50,
                            "operation_status": "ENABLE",
                            "primary_status": "STATUS_DELIVERY_OK",
                            "create_time": "2026-03-01 10:05:00"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274367-run"
      }
    },
    "/api/v1/tiktok/smart/ads/review-info": {
      "post": {
        "summary": "Read TikTok Smart+ ad review information",
        "deprecated": false,
        "description": "Returns creative review information for Smart+ ads. `smart_plus_ad_ids` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_readSmartPlusAdReviewInfo",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusAdReviewInfoDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad review info response payload.",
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
                        "list": [
                          {
                            "smart_plus_ad_id": "1794682311112223334",
                            "audit_status": "AUDIT_STATUS_APPROVED",
                            "reject_reasons": []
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274380-run"
      }
    },
    "/api/v1/tiktok/smart/ads": {
      "post": {
        "summary": "Read TikTok Smart+ ads",
        "deprecated": false,
        "description": "Reads TikTok Upgraded Smart+ ads for a validated ad account owned by the authenticated external user. The `filtering` object may include `smart_plus_ad_ids` and is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_getSmartPlusAds",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusAdsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad list response payload.",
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
                        "list": [
                          {
                            "smart_plus_ad_id": "1794682311112223334",
                            "ad_id": "1789234567890123456",
                            "ad_name": "Smart+ Ad 1",
                            "adgroup_id": "1794682309876543210",
                            "operation_status": "ENABLE",
                            "primary_status": "STATUS_DELIVERY_OK",
                            "create_time": "2026-03-01 10:10:00"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274368-run"
      }
    },
    "/api/v1/tiktok/smart/campaigns": {
      "post": {
        "summary": "Read TikTok Smart+ campaigns",
        "deprecated": false,
        "description": "Reads TikTok Upgraded Smart+ campaigns across all Smart+ product families for a validated ad account owned by the authenticated external user. Filters supplied in the `filtering` object are forwarded verbatim to TikTok.",
        "operationId": "TiktokController_getSmartPlusCampaigns",
        "tags": [
          "TikTok - Smart+ Campaigns"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusCampaignsDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign list response payload.",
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
                        "list": [
                          {
                            "campaign_id": "1794682301234567890",
                            "campaign_name": "Smart+ Spring Sales",
                            "objective_type": "PRODUCT_SALES",
                            "budget_mode": "BUDGET_MODE_DAY",
                            "budget": 100,
                            "operation_status": "ENABLE",
                            "primary_status": "STATUS_DELIVERY_OK",
                            "create_time": "2026-03-01 10:00:00"
                          }
                        ],
                        "page_info": {
                          "page": 1,
                          "page_size": 10,
                          "total_number": 1,
                          "total_page": 1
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274366-run"
      }
    },
    "/api/v1/tiktok/smart/materials/review-info": {
      "post": {
        "summary": "Read TikTok Smart+ material review information",
        "deprecated": false,
        "description": "Returns creative review information for Smart+ ad materials. `ad_material_ids` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_readSmartPlusMaterialReviewInfo",
        "tags": [
          "TikTok - Smart+ Materials"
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
                "$ref": "#/components/schemas/ReadTikTokSmartPlusMaterialReviewInfoDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ material review info response payload.",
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
                        "list": [
                          {
                            "ad_material_id": "7194682300000000001",
                            "audit_status": "AUDIT_STATUS_APPROVED",
                            "reject_reasons": []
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274381-run"
      }
    },
    "/api/v1/auth/refresh-token": {
      "get": {
        "summary": "Refresh External User Token",
        "deprecated": false,
        "description": "Validates the current bearer token and returns a new short-lived external-user access token.",
        "operationId": "AuthController_refreshToken",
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
        "responses": {
          "200": {
            "description": "Refreshed external-user access token.",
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
                      "$ref": "#/components/schemas/AccessTokenDto"
                    }
                  },
                  "examples": [
                    {
                      "success": true,
                      "message": "Request successful",
                      "timestamp": "2026-03-30T12:00:00.000Z",
                      "statusCode": 200,
                      "data": {
                        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.access.payload"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271938-run"
      }
    },
    "/api/v1/connections/{adsaccountid}/remove-connection": {
      "delete": {
        "summary": "Remove a connection by ads account ID",
        "deprecated": false,
        "description": "Disconnects the provider connection associated with the specified ad account for the authenticated external user.",
        "operationId": "ConnectionsController_removeConnection",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "adsaccountid",
            "in": "path",
            "description": "Ad account ID",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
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
            "description": "Connection removal result.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "examples": [
                    {
                      "message": "Ads account act_1234567890 deleted successfully.",
                      "tenantId": "t1a2b3c4-d5e6-4f70-8a90-1b2c3d4e5f60",
                      "adsAccountId": "act_1234567890",
                      "platform": "meta",
                      "deletedConnections": 1,
                      "deletedAdsAccount": true
                    }
                  ],
                  "properties": {}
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271945-run"
      }
    },
    "/api/v1/connections/{connectionId}": {
      "delete": {
        "summary": "Revoke a connection by connection ID",
        "deprecated": false,
        "description": "Revokes the specified connection record directly by its connection identifier.",
        "operationId": "ConnectionsController_cascadeDelete",
        "tags": [
          "Ads Platform Connection"
        ],
        "parameters": [
          {
            "name": "connectionId",
            "in": "path",
            "description": "",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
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
            "description": "Connection revocation result.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "examples": [
                    {
                      "message": "Connection revoked successfully",
                      "deleted": {
                        "connection_ads_accounts": 2,
                        "ads_accounts": 1,
                        "connection": 1
                      }
                    }
                  ],
                  "properties": {}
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271946-run"
      }
    },
    "/api/v1/meta/targeting/search": {
      "post": {
        "summary": "Search Meta targeting options",
        "deprecated": false,
        "description": "Searches targeting entities supported by the Meta Marketing API.",
        "operationId": "MetaController_searchTargeting",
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
                "$ref": "#/components/schemas/TargetingSearchDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Targeting search results.",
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
                            "id": "6003139266461",
                            "name": "Digital marketing",
                            "type": "interests",
                            "audience_size_lower_bound": 210000000,
                            "audience_size_upper_bound": 247000000,
                            "path": [
                              "Business and industry",
                              "Marketing"
                            ],
                            "topic": "Business and industry"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271974-run"
      }
    },
    "/api/v1/tiktok/smart/ads/appeal": {
      "post": {
        "summary": "Submit an appeal for a TikTok Smart+ ad",
        "deprecated": false,
        "description": "Submits an appeal for a rejected Smart+ ad. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_appealSmartPlusAd",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/AppealTikTokSmartPlusAdDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad appeal response payload.",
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
                        "smart_plus_ad_ids": [
                          "1794682311112223334"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274379-run"
      }
    },
    "/api/v1/tiktok/smart/ads/update": {
      "post": {
        "summary": "Update a TikTok Smart+ ad",
        "deprecated": false,
        "description": "Updates an Upgraded Smart+ ad. The `body` must include the `smart_plus_ad_id` of the ad to update.",
        "operationId": "TiktokController_updateSmartPlusAd",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusAdDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad update response payload.",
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
                        "smart_plus_ad_id": "1794682311112223334"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274376-run"
      }
    },
    "/api/v1/tiktok/smart/adgroups/update": {
      "post": {
        "summary": "Update a TikTok Smart+ ad group",
        "deprecated": false,
        "description": "Updates an Upgraded Smart+ ad group. The `body` must include the `adgroup_id` of the ad group to update.",
        "operationId": "TiktokController_updateSmartPlusAdgroup",
        "tags": [
          "TikTok - Smart+ Ad Groups"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusAdgroupDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad group update response payload.",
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
                        "adgroup_id": "1794682309876543210"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274373-run"
      }
    },
    "/api/v1/tiktok/smart/campaigns/update": {
      "post": {
        "summary": "Update a TikTok Smart+ campaign",
        "deprecated": false,
        "description": "Updates an Upgraded Smart+ campaign. The `body` must include the `campaign_id` of the campaign to update.",
        "operationId": "TiktokController_updateSmartPlusCampaign",
        "tags": [
          "TikTok - Smart+ Campaigns"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusCampaignDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign update response payload.",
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
                        "campaign_id": "1794682301234567890"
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274370-run"
      }
    },
    "/api/v1/meta/adsets/{adsetId}/status": {
      "patch": {
        "summary": "Update Meta ad set status",
        "deprecated": false,
        "description": "Updates the delivery status of the requested Meta ad set.",
        "operationId": "MetaController_updateAdsetStatus",
        "tags": [
          "Meta - Ad Sets"
        ],
        "parameters": [
          {
            "name": "adsetId",
            "in": "path",
            "description": "Meta ad set identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
                "$ref": "#/components/schemas/MetaStatusUpdateDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Meta ad set status update result.",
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
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271988-run"
      }
    },
    "/api/v1/meta/ads/{adId}/status": {
      "patch": {
        "summary": "Update Meta ad status",
        "deprecated": false,
        "description": "Updates the delivery status of the requested Meta ad.",
        "operationId": "MetaController_updateAdStatus",
        "tags": [
          "Meta - Ads"
        ],
        "parameters": [
          {
            "name": "adId",
            "in": "path",
            "description": "Meta ad identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
                "$ref": "#/components/schemas/MetaStatusUpdateDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Meta ad status update result.",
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
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271989-run"
      }
    },
    "/api/v1/meta/campaigns/{campaignId}/status": {
      "patch": {
        "summary": "Update Meta campaign status",
        "deprecated": false,
        "description": "Updates the delivery status of the requested Meta campaign.",
        "operationId": "MetaController_updatateCampaignStatus",
        "tags": [
          "Meta - Campaigns"
        ],
        "parameters": [
          {
            "name": "campaignId",
            "in": "path",
            "description": "Meta campaign identifier.",
            "required": true,
            "schema": {
              "type": "string"
            },
            "examples": {
              "default": {
                "value": ""
              }
            }
          },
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
        "responses": {
          "200": {
            "description": "Meta campaign status update result.",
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
                        "success": true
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
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37271987-run"
      }
    },
    "/api/v1/tiktok/assets/status/update": {
      "post": {
        "summary": "Update TikTok asset status",
        "deprecated": false,
        "description": "Updates the status of one or more TikTok entities for a validated ad account owned by the authenticated external user.",
        "operationId": "TiktokController_updateAssetStatus",
        "tags": [
          "TikTok - Assets"
        ],
        "parameters": [
          {
            "name": "adAccountId",
            "in": "query",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "7000000000000000001"
              ]
            }
          },
          {
            "name": "level",
            "in": "query",
            "description": "TikTok entity level that should be updated.",
            "required": true,
            "schema": {
              "type": "string",
              "examples": [
                "ad"
              ]
            }
          },
          {
            "name": "externalUserId",
            "in": "query",
            "description": "Optional external user identifier passed through to downstream TikTok operations.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "external-user-123"
              ]
            }
          },
          {
            "name": "token",
            "in": "query",
            "description": "Optional TikTok access token forwarded by the gateway after ownership validation.",
            "required": false,
            "schema": {
              "type": "string",
              "examples": [
                "tt-access-token"
              ]
            }
          },
          {
            "name": "values",
            "in": "query",
            "description": "Entity IDs to update.",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              },
              "examples": [
                [
                  "180000000001",
                  "180000000002"
                ]
              ]
            }
          },
          {
            "name": "status",
            "in": "query",
            "description": "Target status to apply to the selected entities.",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "ENABLE",
                "DISABLE"
              ],
              "examples": [
                "ENABLE"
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
            "description": "TikTok asset status update result.",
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
                        "ad_ids": [
                          "180000000001",
                          "180000000002"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-34532360-run"
      }
    },
    "/api/v1/tiktok/smart/adgroups/status": {
      "post": {
        "summary": "Update TikTok Smart+ ad group status",
        "deprecated": false,
        "description": "Changes the status of one or more Smart+ ad groups.",
        "operationId": "TiktokController_updateSmartPlusAdgroupStatus",
        "tags": [
          "TikTok - Smart+ Ad Groups"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusAdgroupStatusDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad group status update response payload.",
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
                        "adgroup_ids": [
                          "1794682309876543210"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274374-run"
      }
    },
    "/api/v1/tiktok/smart/ads/material-status": {
      "post": {
        "summary": "Update TikTok Smart+ ad material status",
        "deprecated": false,
        "description": "Updates the status of creative materials attached to a Smart+ ad. The `body` is forwarded verbatim to TikTok.",
        "operationId": "TiktokController_updateSmartPlusAdMaterialStatus",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusAdMaterialStatusDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad material status update response payload.",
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
                        "ad_material_ids": [
                          "7194682300000000001"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274378-run"
      }
    },
    "/api/v1/tiktok/smart/ads/status": {
      "post": {
        "summary": "Update TikTok Smart+ ad status",
        "deprecated": false,
        "description": "Changes the status of one or more Smart+ ads. The ad-level ID field is named `smart_plus_ad_ids` per TikTok's vocabulary.",
        "operationId": "TiktokController_updateSmartPlusAdStatus",
        "tags": [
          "TikTok - Smart+ Ads"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusAdStatusDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ ad status update response payload.",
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
                        "smart_plus_ad_ids": [
                          "1794682311112223334"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274377-run"
      }
    },
    "/api/v1/tiktok/smart/campaigns/status": {
      "post": {
        "summary": "Update TikTok Smart+ campaign status",
        "deprecated": false,
        "description": "Changes the status (e.g. ENABLE / DISABLE / DELETE) of one or more Smart+ campaigns.",
        "operationId": "TiktokController_updateSmartPlusCampaignStatus",
        "tags": [
          "TikTok - Smart+ Campaigns"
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
                "$ref": "#/components/schemas/UpdateTikTokSmartPlusCampaignStatusDto"
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "TikTok Smart+ campaign status update response payload.",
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
                        "campaign_ids": [
                          "1794682301234567890"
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
        "security": [
          {
            "JWT-auth1": []
          }
        ],
        "x-run-in-apidog": "https://app.apidog.com/web/project/1087356/apis/api-37274371-run"
      }
    }
  },
  "components": {
    "schemas": {
      "AcceptInvitationDto": {
        "type": "object",
        "properties": {
          "token": {
            "type": "string",
            "description": "Invitation token received from the tenant invitation email.",
            "examples": [
              "invite_token_123"
            ]
          },
          "name": {
            "type": "string",
            "description": "Display name to assign when a new tenant user is created during invitation acceptance.",
            "examples": [
              "Jane Member"
            ]
          },
          "password": {
            "type": "string",
            "description": "Password to set when accepting an invitation without an existing account.",
            "examples": [
              "MemberPassword123!"
            ]
          }
        },
        "required": [
          "token"
        ]
      },
      "AccessTokenDto": {
        "type": "object",
        "properties": {
          "accessToken": {
            "type": "string",
            "description": "Short-lived bearer token used by external-user routes.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.access.payload"
            ]
          }
        },
        "required": [
          "accessToken"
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
      "AppealTikTokSmartPlusAdDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "type": "object",
            "additionalProperties": true,
            "description": "Smart+ ad appeal payload forwarded verbatim to TikTok."
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "AuthTokenDto": {
        "type": "object",
        "properties": {
          "authToken": {
            "type": "string",
            "description": "Short-lived bearer token used for authenticated API requests.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.auth.payload"
            ]
          }
        },
        "required": [
          "authToken"
        ]
      },
      "AuthTokensDto": {
        "type": "object",
        "properties": {
          "authToken": {
            "type": "string",
            "description": "Short-lived bearer token used for authenticated API requests.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.auth.payload"
            ]
          },
          "refreshToken": {
            "type": "string",
            "description": "Refresh token used to request a new auth token.",
            "examples": [
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refresh.payload"
            ]
          }
        },
        "required": [
          "authToken",
          "refreshToken"
        ]
      },
      "AuthUrlDto": {
        "type": "object",
        "properties": {
          "authUrl": {
            "type": "string",
            "description": "Provider authorization URL to redirect the external user to.",
            "examples": [
              "https://accounts.google.com/o/oauth2/v2/auth?..."
            ]
          }
        },
        "required": [
          "authUrl"
        ]
      },
      "ChangePasswordDto": {
        "type": "object",
        "properties": {
          "oldPassword": {
            "type": "string",
            "description": "Current password for the signed-in tenant user.",
            "examples": [
              "OldPassword123!"
            ]
          },
          "newPassword": {
            "type": "string",
            "description": "New password to store for the tenant user.",
            "examples": [
              "NewStrongPassword123!"
            ]
          },
          "reEnteredPassword": {
            "type": "string",
            "description": "Confirmation of the new password value.",
            "examples": [
              "NewStrongPassword123!"
            ]
          }
        },
        "required": [
          "oldPassword",
          "newPassword",
          "reEnteredPassword"
        ]
      },
      "ConnectionStatusDto": {
        "type": "object",
        "properties": {
          "connected": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ConnectionStatusItemDto"
            }
          }
        },
        "required": [
          "connected"
        ]
      },
      "ConnectionStatusItemDto": {
        "type": "object",
        "properties": {
          "platform": {
            "type": "string",
            "examples": [
              "meta"
            ]
          },
          "connected": {
            "type": "boolean",
            "examples": [
              true
            ]
          },
          "ads_accooun_id": {
            "type": "string",
            "description": "Ad account identifier exposed by the current runtime payload.",
            "examples": [
              "act_1234567890"
            ]
          },
          "account_name": {
            "type": "string",
            "examples": [
              "Main Ad Account"
            ]
          },
          "external_user_id": {
            "type": "string",
            "description": "External user identifier attached to the resolved ad account.",
            "examples": [
              "external-user-123"
            ]
          }
        },
        "required": [
          "platform",
          "connected",
          "ads_accooun_id",
          "account_name",
          "external_user_id"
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
      "CreateTikTokSmartPlusAdDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ ad create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusAdBody": {
        "type": "object",
        "properties": {
          "smart_plus_ad_id": {
            "type": "string",
            "description": "Smart+ ad ID. Required for update, omitted for create.",
            "examples": [
              "1111222233334444555"
            ]
          },
          "adgroup_id": {
            "type": "string",
            "description": "Parent Smart+ ad group ID.",
            "examples": [
              "9876543210987654321"
            ]
          },
          "ad_name": {
            "type": "string",
            "description": "Ad name.",
            "examples": [
              "Smart+ Ad 1"
            ]
          },
          "identity_type": {
            "type": "string",
            "description": "Identity type used to deliver the ad.",
            "enum": [
              "CUSTOMIZED_USER",
              "AUTH_CODE",
              "TT_USER",
              "BC_AUTH_TT"
            ],
            "examples": [
              "BC_AUTH_TT"
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity ID (TikTok account / page) used to deliver the ad.",
            "examples": [
              "1122334455667788"
            ]
          },
          "ad_format": {
            "type": "string",
            "description": "Ad creative format.",
            "enum": [
              "SINGLE_IMAGE",
              "SINGLE_VIDEO",
              "CAROUSEL_ADS"
            ],
            "examples": [
              "SINGLE_VIDEO"
            ]
          },
          "video_id": {
            "type": "string",
            "description": "Uploaded video asset ID used as the ad creative.",
            "examples": [
              "v1234567890"
            ]
          },
          "image_ids": {
            "description": "Uploaded image asset IDs used by the creative.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "image-1"
              ]
            ]
          },
          "ad_text": {
            "type": "string",
            "description": "Primary ad text / caption shown with the creative.",
            "examples": [
              "Shop the spring collection now"
            ]
          },
          "call_to_action": {
            "type": "string",
            "description": "Call-to-action label.",
            "examples": [
              "SHOP_NOW"
            ]
          },
          "landing_page_url": {
            "type": "string",
            "description": "Landing page URL opened on click.",
            "examples": [
              "https://shop.example.com/spring"
            ]
          }
        },
        "required": [
          "adgroup_id",
          "ad_name",
          "identity_type",
          "identity_id"
        ]
      },
      "CreateTikTokSmartPlusAdgroupDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ ad group create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdgroupBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusAdgroupBody": {
        "type": "object",
        "properties": {
          "adgroup_id": {
            "type": "string",
            "description": "Smart+ ad group ID. Required for update, omitted for create.",
            "examples": [
              "9876543210987654321"
            ]
          },
          "campaign_id": {
            "type": "string",
            "description": "Parent Smart+ campaign ID.",
            "examples": [
              "1234567890123456789"
            ]
          },
          "adgroup_name": {
            "type": "string",
            "description": "Ad group name.",
            "examples": [
              "Smart+ Ad Group 1"
            ]
          },
          "optimization_goal": {
            "type": "string",
            "description": "Optimization goal for delivery.",
            "enum": [
              "CONVERT",
              "VALUE",
              "CLICK",
              "INSTALL",
              "IN_APP_EVENT",
              "LEAD"
            ],
            "examples": [
              "CONVERT"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Budget allocation mode at the ad group level.",
            "enum": [
              "BUDGET_MODE_DAY",
              "BUDGET_MODE_TOTAL",
              "BUDGET_MODE_INFINITE"
            ],
            "examples": [
              "BUDGET_MODE_DAY"
            ]
          },
          "budget": {
            "type": "number",
            "description": "Ad group budget amount in the ad account currency.",
            "examples": [
              50
            ]
          },
          "schedule_type": {
            "type": "string",
            "description": "Delivery schedule type.",
            "enum": [
              "SCHEDULE_FROM_NOW",
              "SCHEDULE_START_END"
            ],
            "examples": [
              "SCHEDULE_FROM_NOW"
            ]
          },
          "schedule_start_time": {
            "type": "string",
            "description": "Delivery start time (account timezone). Format: YYYY-MM-DD HH:mm:ss.",
            "examples": [
              "2026-03-01 00:00:00"
            ]
          },
          "schedule_end_time": {
            "type": "string",
            "description": "Delivery end time. Required when schedule_type is SCHEDULE_START_END or budget_mode is BUDGET_MODE_TOTAL.",
            "examples": [
              "2026-03-31 23:59:59"
            ]
          },
          "location_ids": {
            "description": "Targeted geo location IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "6252001"
              ]
            ]
          },
          "pixel_id": {
            "type": "string",
            "description": "Pixel ID used for web conversion optimization.",
            "examples": [
              "1234567890"
            ]
          },
          "optimization_event": {
            "type": "string",
            "description": "Optimization event tracked for conversions.",
            "examples": [
              "ON_WEB_ORDER"
            ]
          },
          "bid_type": {
            "type": "string",
            "description": "Bidding strategy.",
            "enum": [
              "BID_TYPE_NO_BID",
              "BID_TYPE_CUSTOM"
            ],
            "examples": [
              "BID_TYPE_NO_BID"
            ]
          },
          "conversion_bid_price": {
            "type": "number",
            "description": "Target cost/bid when bid_type is BID_TYPE_CUSTOM.",
            "examples": [
              5
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity (TikTok account / page) used to deliver ads.",
            "examples": [
              "1122334455667788"
            ]
          },
          "identity_type": {
            "type": "string",
            "description": "Identity type.",
            "enum": [
              "CUSTOMIZED_USER",
              "AUTH_CODE",
              "TT_USER",
              "BC_AUTH_TT"
            ],
            "examples": [
              "BC_AUTH_TT"
            ]
          }
        },
        "required": [
          "campaign_id",
          "adgroup_name"
        ]
      },
      "CreateTikTokSmartPlusCampaignDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ campaign create payload forwarded verbatim to TikTok. Documented fields are a best-effort model; additional TikTok-documented fields are also accepted.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusCampaignBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "SmartPlusCampaignBody": {
        "type": "object",
        "properties": {
          "campaign_id": {
            "type": "string",
            "description": "Smart+ campaign ID. Required for update, omitted for create.",
            "examples": [
              "1234567890123456789"
            ]
          },
          "campaign_name": {
            "type": "string",
            "description": "Campaign name.",
            "examples": [
              "Smart+ Spring Sales"
            ]
          },
          "objective_type": {
            "type": "string",
            "description": "Advertising objective for the Smart+ campaign.",
            "enum": [
              "PRODUCT_SALES",
              "WEB_CONVERSIONS",
              "LEAD_GENERATION",
              "APP_PROMOTION",
              "TRAFFIC"
            ],
            "examples": [
              "PRODUCT_SALES"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Budget allocation mode.",
            "enum": [
              "BUDGET_MODE_DAY",
              "BUDGET_MODE_TOTAL",
              "BUDGET_MODE_INFINITE"
            ],
            "examples": [
              "BUDGET_MODE_DAY"
            ]
          },
          "budget": {
            "type": "number",
            "description": "Budget amount in the ad account currency. Required unless budget_mode is BUDGET_MODE_INFINITE.",
            "examples": [
              100
            ]
          },
          "operation_status": {
            "type": "string",
            "description": "Initial operation status.",
            "enum": [
              "ENABLE",
              "DISABLE"
            ],
            "examples": [
              "ENABLE"
            ]
          }
        },
        "required": [
          "campaign_name",
          "objective_type",
          "budget_mode"
        ]
      },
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
      "CreateAdDto": {
        "type": "object",
        "properties": {
          "ad_name": {
            "type": "string",
            "description": "Ad name. Must be unique within the ad group.",
            "examples": [
              "Spark Video Ad"
            ]
          },
          "identity_type": {
            "type": "string",
            "enum": [
              "CUSTOMIZED_USER",
              "AUTH_CODE",
              "TT_USER",
              "BC_AUTH_TT"
            ],
            "description": "Identity type used to deliver the ad (CUSTOMIZED_USER, AUTH_CODE, TT_USER, BC_AUTH_TT).",
            "examples": [
              "BC_AUTH_TT"
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity ID (TikTok account / page) used to deliver the ad.",
            "examples": [
              "1122334455667788"
            ]
          },
          "identity_authorized_bc_id": {
            "type": "object",
            "description": "Business Center ID authorized to use the identity.",
            "examples": [
              "2233445566778899"
            ],
            "properties": {}
          },
          "ad_format": {
            "type": "string",
            "enum": [
              "SINGLE_IMAGE",
              "SINGLE_VIDEO",
              "LIVE_CONTENT",
              "CAROUSEL_ADS",
              "CATALOG_CAROUSEL"
            ],
            "description": "Ad creative format (SINGLE_IMAGE, SINGLE_VIDEO, LIVE_CONTENT, CAROUSEL_ADS, CATALOG_CAROUSEL).",
            "examples": [
              "SINGLE_VIDEO"
            ]
          },
          "ad_text": {
            "type": "object",
            "description": "Primary ad text / caption shown with the creative.",
            "examples": [
              "Shop now"
            ],
            "properties": {}
          },
          "ad_texts": {
            "description": "List of ad text variations (max 5) for dynamic creative testing.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "Shop now",
                "Limited time offer"
              ]
            ]
          },
          "video_id": {
            "type": "object",
            "description": "Uploaded video asset ID used as the ad creative.",
            "examples": [
              "v1234567890"
            ],
            "properties": {}
          },
          "tiktok_item_id": {
            "type": "object",
            "description": "TikTok post (Spark Ad) item ID to promote as the ad.",
            "examples": [
              "7234567890123459000"
            ],
            "properties": {}
          },
          "image_ids": {
            "description": "Uploaded image asset IDs used as the ad creative.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "img123"
              ]
            ]
          },
          "call_to_action_id": {
            "type": "object",
            "description": "Call-to-action ID for dynamic / smart CTA selection.",
            "examples": [
              "28000000000000000"
            ],
            "properties": {}
          },
          "call_to_action": {
            "type": "string",
            "description": "Call-to-action button label (e.g. SHOP_NOW, LEARN_MORE, SIGN_UP).",
            "examples": [
              "SHOP_NOW"
            ]
          },
          "landing_page_url": {
            "type": "object",
            "description": "Landing page URL the ad directs users to.",
            "examples": [
              "https://example.com"
            ],
            "properties": {}
          },
          "page_id": {
            "type": "object",
            "description": "TikTok Instant Page (page) ID used as the destination.",
            "examples": [
              "29000000000000000"
            ],
            "properties": {}
          },
          "display_name": {
            "type": "object",
            "description": "Brand display name shown on the ad.",
            "examples": [
              "Example Store"
            ],
            "properties": {}
          },
          "avatar_icon_web_uri": {
            "type": "object",
            "description": "Web URI of the avatar/brand icon image shown on the ad.",
            "examples": [
              "https://p16.tiktokcdn.com/avatar.jpeg"
            ],
            "properties": {}
          },
          "tracking_app_id": {
            "type": "object",
            "description": "App ID used for app event tracking on this ad.",
            "examples": [
              "7234567890123456789"
            ],
            "properties": {}
          },
          "tracking_pixel_id": {
            "type": "object",
            "description": "Pixel ID(s) used for web event tracking on this ad.",
            "examples": [
              "7234567890123456000"
            ],
            "properties": {}
          },
          "tracking_offline_event_set_ids": {
            "description": "Offline event set IDs used for offline conversion tracking.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "30000000000000000"
              ]
            ]
          },
          "tracking_message_event_set_id": {
            "type": "object",
            "description": "Message event set ID used for messaging conversion tracking.",
            "examples": [
              "26000000000000000"
            ],
            "properties": {}
          },
          "impression_tracking_url": {
            "type": "object",
            "description": "Third-party impression tracking URL fired when the ad is shown.",
            "examples": [
              "https://track.example.com/impression"
            ],
            "properties": {}
          },
          "click_tracking_url": {
            "type": "object",
            "description": "Third-party click tracking URL fired when the ad is clicked.",
            "examples": [
              "https://track.example.com/click"
            ],
            "properties": {}
          },
          "video_view_tracking_url": {
            "type": "object",
            "description": "Third-party video view tracking URL.",
            "examples": [
              "https://track.example.com/view"
            ],
            "properties": {}
          },
          "operation_status": {
            "type": "object",
            "description": "Initial ad status after creation.",
            "examples": [
              "ENABLE"
            ],
            "properties": {}
          },
          "app_name": {
            "type": "object",
            "description": "Promoted app display name shown on the ad.",
            "examples": [
              "Example App"
            ],
            "properties": {}
          },
          "creative_authorized": {
            "type": "object",
            "description": "Whether the advertiser has authorized the creative for use in other contexts.",
            "examples": [
              false
            ],
            "properties": {}
          },
          "deeplink": {
            "type": "object",
            "description": "Deeplink URL opened in the app when users click the ad.",
            "examples": [
              "exampleapp://product/123"
            ],
            "properties": {}
          },
          "deeplink_type": {
            "type": "string",
            "enum": [
              "NORMAL",
              "DEFERRED_DEEPLINK"
            ],
            "description": "Deeplink type (NORMAL or DEFERRED_DEEPLINK).",
            "examples": [
              "NORMAL"
            ]
          },
          "deeplink_format_type": {
            "type": "string",
            "enum": [
              "UNIVERSAL_OR_APP_LINK",
              "SCHEME_LINK"
            ],
            "description": "Deeplink format type (UNIVERSAL_OR_APP_LINK or SCHEME_LINK).",
            "examples": [
              "SCHEME_LINK"
            ]
          },
          "deeplink_utm_params": {
            "description": "UTM parameters appended to the deeplink (max 14).",
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/UtmParamDto"
            },
            "examples": [
              [
                {
                  "key": "utm_source",
                  "value": "tiktok"
                }
              ]
            ]
          },
          "fallback_type": {
            "type": "string",
            "enum": [
              "APP_INSTALL",
              "WEBSITE",
              "UNSET"
            ],
            "description": "Fallback behavior when the deeplink cannot open (APP_INSTALL, WEBSITE, UNSET).",
            "examples": [
              "WEBSITE"
            ]
          },
          "shopping_ads_fallback_type": {
            "type": "string",
            "enum": [
              "DEFAULT",
              "CUSTOM",
              "SHOPPING_ADS"
            ],
            "description": "Shopping ads fallback type (DEFAULT, CUSTOM, SHOPPING_ADS).",
            "examples": [
              "DEFAULT"
            ]
          },
          "shopping_ads_deeplink_type": {
            "type": "string",
            "enum": [
              "NONE",
              "CUSTOM",
              "SHOPPING_ADS"
            ],
            "description": "Shopping ads deeplink type (NONE, CUSTOM, SHOPPING_ADS).",
            "examples": [
              "NONE"
            ]
          },
          "utm_params": {
            "description": "UTM parameters appended to the landing page URL (max 14).",
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/UtmParamDto"
            },
            "examples": [
              [
                {
                  "key": "utm_source",
                  "value": "tiktok"
                }
              ]
            ]
          },
          "brand_safety_postbid_partner": {
            "type": "string",
            "enum": [
              "DOUBLE_VERIFY",
              "IAS",
              "ZEFR"
            ],
            "description": "Post-bid brand safety verification partner (DOUBLE_VERIFY, IAS, ZEFR).",
            "examples": [
              "IAS"
            ]
          },
          "brand_safety_vast_url": {
            "type": "object",
            "description": "VAST URL used for post-bid brand safety measurement.",
            "examples": [
              "https://verify.example.com/brand-safety.xml"
            ],
            "properties": {}
          },
          "viewability_postbid_partner": {
            "type": "string",
            "enum": [
              "MOAT",
              "DOUBLE_VERIFY",
              "IAS",
              "ZEFR"
            ],
            "description": "Post-bid viewability verification partner (MOAT, DOUBLE_VERIFY, IAS, ZEFR).",
            "examples": [
              "MOAT"
            ]
          },
          "viewability_vast_url": {
            "type": "object",
            "description": "VAST URL used for post-bid viewability measurement.",
            "examples": [
              "https://verify.example.com/viewability.xml"
            ],
            "properties": {}
          },
          "card_id": {
            "type": "object",
            "description": "Interactive add-on / card ID attached to the ad.",
            "examples": [
              "31000000000000000"
            ],
            "properties": {}
          },
          "catalog_id": {
            "type": "object",
            "description": "Product catalog ID for catalog/shopping ads.",
            "examples": [
              "7234567890123457000"
            ],
            "properties": {}
          },
          "product_specific_type": {
            "type": "string",
            "enum": [
              "ALL",
              "PRODUCT_SET",
              "CUSTOMIZED_PRODUCTS"
            ],
            "description": "How products are selected from the catalog (ALL, PRODUCT_SET, CUSTOMIZED_PRODUCTS).",
            "examples": [
              "ALL"
            ]
          },
          "item_group_ids": {
            "description": "Catalog item group IDs to promote (max 50).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "itemgroup_001"
              ]
            ]
          },
          "product_set_id": {
            "type": "object",
            "description": "Product set ID to promote when product_specific_type is PRODUCT_SET.",
            "examples": [
              "32000000000000000"
            ],
            "properties": {}
          },
          "sku_ids": {
            "description": "Specific catalog SKU IDs to promote (max 20).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "sku_001"
              ]
            ]
          },
          "vehicle_ids": {
            "description": "Specific vehicle catalog IDs to promote for automotive ads (max 20).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "vehicle_001"
              ]
            ]
          },
          "showcase_products": {
            "type": "array",
            "description": "Showcase product objects to feature in the ad (max 20).",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "shopping_ads_video_package_id": {
            "type": "object",
            "description": "Shopping ads video package ID used as the creative source.",
            "examples": [
              "33000000000000000"
            ],
            "properties": {}
          },
          "vertical_video_strategy": {
            "type": "string",
            "enum": [
              "UNSET",
              "SINGLE_VIDEO",
              "CATALOG_VIDEOS",
              "CATALOG_UPLOADED_VIDEOS",
              "LIVE_STREAM"
            ],
            "description": "Vertical video strategy (UNSET, SINGLE_VIDEO, CATALOG_VIDEOS, CATALOG_UPLOADED_VIDEOS, LIVE_STREAM).",
            "examples": [
              "SINGLE_VIDEO"
            ]
          },
          "dynamic_format": {
            "type": "string",
            "enum": [
              "UNSET",
              "DYNAMIC_CREATIVE"
            ],
            "description": "Dynamic creative format (UNSET or DYNAMIC_CREATIVE).",
            "examples": [
              "UNSET"
            ]
          },
          "carousel_image_index": {
            "type": "number",
            "description": "Index (0-9) of the carousel image to use as the primary frame.",
            "minimum": 0,
            "maximum": 9,
            "examples": [
              0
            ]
          },
          "end_card_cta": {
            "type": "string",
            "enum": [
              "SEARCH_INVENTORY",
              "LEARN_MORE",
              "SHOP_NOW",
              "SIGN_UP",
              "CONTACT_US",
              "BOOK_NOW",
              "READ_MORE",
              "VIEW_MORE",
              "ORDER_NOW"
            ],
            "description": "Call-to-action shown on the video end card (e.g. SHOP_NOW, LEARN_MORE, SIGN_UP).",
            "examples": [
              "SHOP_NOW"
            ]
          },
          "product_display_field_list": {
            "type": "array",
            "description": "Catalog product fields to display on the creative (max 2), e.g. PRICE, MODEL, YEAR.",
            "items": {
              "type": "string",
              "enum": [
                "DEALER_NAME",
                "MAKE",
                "MODEL",
                "YEAR",
                "MILEAGE",
                "PRICE",
                "SALE_PRICE",
                "EXTERIOR_COLOR",
                "TRIM",
                "ADDRESS_CITY",
                "VEHICLE_STATE"
              ]
            },
            "examples": [
              [
                "PRICE",
                "MODEL"
              ]
            ]
          },
          "auto_disclaimer_types": {
            "type": "array",
            "description": "Automatic disclaimer types to apply (max 1): EMISSION or DISCOUNT.",
            "items": {
              "type": "string",
              "enum": [
                "EMISSION",
                "DISCOUNT"
              ]
            },
            "examples": [
              [
                "DISCOUNT"
              ]
            ]
          },
          "music_id": {
            "type": "object",
            "description": "Music / audio track ID used in the ad.",
            "examples": [
              "34000000000000000"
            ],
            "properties": {}
          },
          "promotional_music_disabled": {
            "type": "object",
            "description": "Whether promotional/commercial music is disabled for the ad.",
            "examples": [
              false
            ],
            "properties": {}
          },
          "item_duet_status": {
            "type": "string",
            "enum": [
              "ENABLE",
              "DISABLE"
            ],
            "description": "Whether Duet is enabled or disabled for the promoted post.",
            "examples": [
              "ENABLE"
            ]
          },
          "item_stitch_status": {
            "type": "string",
            "enum": [
              "ENABLE",
              "DISABLE"
            ],
            "description": "Whether Stitch is enabled or disabled for the promoted post.",
            "examples": [
              "ENABLE"
            ]
          },
          "dark_post_status": {
            "type": "string",
            "enum": [
              "ON",
              "OFF"
            ],
            "description": "Dark post status (ON keeps the ad off the public profile feed, OFF publishes it).",
            "examples": [
              "ON"
            ]
          },
          "creative_auto_enhancement_strategy_list": {
            "type": "array",
            "description": "Creative auto-enhancement strategies to enable (VIDEO_QUALITY, MUSIC_REFRESH, IMAGE_QUALITY, IMAGE_RESIZE).",
            "items": {
              "type": "string",
              "enum": [
                "VIDEO_QUALITY",
                "MUSIC_REFRESH",
                "IMAGE_QUALITY",
                "IMAGE_RESIZE"
              ]
            },
            "examples": [
              [
                "VIDEO_QUALITY"
              ]
            ]
          },
          "aigc_disclosure_type": {
            "type": "string",
            "enum": [
              "SELF_DISCLOSURE",
              "NOT_DECLARED"
            ],
            "description": "AI-generated content disclosure type (SELF_DISCLOSURE or NOT_DECLARED).",
            "examples": [
              "NOT_DECLARED"
            ]
          },
          "disclaimer_type": {
            "type": "string",
            "enum": [
              "TEXT_LINK",
              "TEXT_ONLY"
            ],
            "description": "Disclaimer type (TEXT_LINK or TEXT_ONLY).",
            "examples": [
              "TEXT_ONLY"
            ]
          },
          "disclaimer_text": {
            "description": "Plain-text disclaimer attached to the ad.",
            "allOf": [
              {
                "$ref": "#/components/schemas/DisclaimerTextDto"
              }
            ]
          },
          "disclaimer_clickable_texts": {
            "description": "Clickable disclaimer text links attached to the ad (1-3 items).",
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/DisclaimerClickableTextDto"
            },
            "examples": [
              [
                {
                  "text": "Learn more",
                  "url": "https://example.com/disclaimer"
                }
              ]
            ]
          },
          "phone_region_code": {
            "type": "object",
            "description": "Region code for the contact phone number (ISO country code).",
            "examples": [
              "US"
            ],
            "properties": {}
          },
          "phone_region_calling_code": {
            "type": "object",
            "description": "Calling code for the contact phone number.",
            "examples": [
              "+1"
            ],
            "properties": {}
          },
          "phone_number": {
            "type": "object",
            "description": "Contact phone number for call / messaging ads.",
            "examples": [
              "2025550147"
            ],
            "properties": {}
          },
          "auto_message_id": {
            "type": "object",
            "description": "Auto-message template ID used for messaging ads.",
            "examples": [
              "35000000000000000"
            ],
            "properties": {}
          },
          "creative_type": {
            "type": "object",
            "description": "Creative type classification of the ad.",
            "examples": [
              "VIDEO"
            ],
            "properties": {}
          },
          "playable_url": {
            "type": "object",
            "description": "URL of the playable (interactive) ad creative.",
            "examples": [
              "https://example.com/playable.html"
            ],
            "properties": {}
          },
          "schedule_id": {
            "type": "object",
            "description": "Scheduled delivery configuration ID for the ad.",
            "examples": [
              "36000000000000000"
            ],
            "properties": {}
          },
          "cpp_url": {
            "type": "object",
            "description": "Custom product page (CPP) URL for iOS app ads.",
            "examples": [
              "https://apps.apple.com/app/id000000000?ppid=00000000-0000-0000-0000-000000000000"
            ],
            "properties": {}
          },
          "tiktok_page_category": {
            "type": "string",
            "enum": [
              "PROFILE_PAGE",
              "OTHER_TIKTOK_PAGE",
              "TIKTOK_INSTANT_PAGE"
            ],
            "description": "TikTok page category used as the destination (PROFILE_PAGE, OTHER_TIKTOK_PAGE, TIKTOK_INSTANT_PAGE).",
            "examples": [
              "TIKTOK_INSTANT_PAGE"
            ]
          },
          "dynamic_destination": {
            "type": "string",
            "enum": [
              "DLP",
              "UNSET"
            ],
            "description": "Dynamic destination for catalog ads (DLP or UNSET).",
            "examples": [
              "UNSET"
            ]
          },
          "instant_product_page_used": {
            "type": "object",
            "description": "Whether an instant product page is used as the destination.",
            "examples": [
              false
            ],
            "properties": {}
          },
          "page_image_index": {
            "type": "number",
            "description": "Index (0-9) of the page image to use as the primary frame.",
            "minimum": 0,
            "maximum": 9,
            "examples": [
              0
            ]
          }
        },
        "required": [
          "ad_name",
          "identity_type",
          "identity_id",
          "ad_format"
        ]
      },
      "DisclaimerClickableTextDto": {
        "type": "object",
        "properties": {
          "text": {
            "type": "string",
            "description": "Display text for the clickable disclaimer link.",
            "examples": [
              "Learn more"
            ]
          },
          "url": {
            "type": "string",
            "description": "Destination URL opened when the disclaimer text is clicked.",
            "examples": [
              "https://example.com/disclaimer"
            ]
          }
        },
        "required": [
          "text",
          "url"
        ]
      },
      "DisclaimerTextDto": {
        "type": "object",
        "properties": {
          "text": {
            "type": "string",
            "description": "Plain disclaimer text shown with the ad creative.",
            "examples": [
              "Terms and conditions apply."
            ]
          }
        },
        "required": [
          "text"
        ]
      },
      "UtmParamDto": {
        "type": "object",
        "properties": {
          "key": {
            "type": "string",
            "description": "UTM parameter key appended to the tracking URL.",
            "examples": [
              "utm_source"
            ]
          },
          "value": {
            "type": "string",
            "description": "UTM parameter value appended to the tracking URL.",
            "examples": [
              "tiktok"
            ]
          }
        },
        "required": [
          "key",
          "value"
        ]
      },
      "CreateAdGroupDto": {
        "type": "object",
        "properties": {
          "adgroup_name": {
            "type": "string",
            "description": "Ad group name. Must be unique within the campaign.",
            "examples": [
              "Retargeting Ad Group"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Ad group budget mode. BUDGET_MODE_DAY for daily budget, BUDGET_MODE_TOTAL for lifetime, BUDGET_MODE_INFINITE for no cap.",
            "examples": [
              "BUDGET_MODE_DAY"
            ]
          },
          "budget": {
            "type": "object",
            "description": "Ad group budget amount in the account currency. Interpretation depends on budget_mode.",
            "examples": [
              50
            ],
            "properties": {}
          },
          "schedule_type": {
            "type": "string",
            "description": "Scheduling mode. SCHEDULE_FROM_NOW runs from start time indefinitely; SCHEDULE_START_END uses an explicit end time.",
            "examples": [
              "SCHEDULE_FROM_NOW"
            ]
          },
          "schedule_start_time": {
            "type": "string",
            "description": "Delivery start time in the advertiser timezone, formatted \"YYYY-MM-DD HH:mm:ss\".",
            "examples": [
              "2026-05-20 12:00:00"
            ]
          },
          "optimization_goal": {
            "type": "string",
            "description": "Delivery/optimization goal (e.g. CLICK, CONVERT, INSTALL, REACH, VALUE, LEAD).",
            "examples": [
              "CLICK"
            ]
          },
          "billing_event": {
            "type": "string",
            "description": "Billing event that determines how spend is charged (e.g. CPC, CPM, OCPM).",
            "examples": [
              "CPC"
            ]
          },
          "pacing": {
            "type": "string",
            "description": "Budget pacing mode. PACING_MODE_SMOOTH spreads spend evenly; PACING_MODE_FAST spends as fast as possible.",
            "examples": [
              "PACING_MODE_SMOOTH"
            ]
          },
          "schedule_end_time": {
            "type": "string",
            "description": "Delivery end time in the advertiser timezone, formatted \"YYYY-MM-DD HH:mm:ss\". Required when schedule_type is SCHEDULE_START_END.",
            "examples": [
              "2026-06-20 12:00:00"
            ]
          },
          "operation_status": {
            "type": "string",
            "description": "Initial ad group status after creation.",
            "examples": [
              "ENABLE"
            ]
          },
          "placement_type": {
            "type": "string",
            "description": "Placement selection mode. PLACEMENT_TYPE_AUTOMATIC lets TikTok choose; PLACEMENT_TYPE_NORMAL uses the placements list.",
            "examples": [
              "PLACEMENT_TYPE_AUTOMATIC"
            ]
          },
          "placements": {
            "description": "Explicit placements when placement_type is normal (e.g. PLACEMENT_TIKTOK, PLACEMENT_PANGLE, PLACEMENT_GLOBAL_APP_BUNDLE).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "PLACEMENT_TIKTOK"
              ]
            ]
          },
          "tiktok_subplacements": {
            "description": "TikTok sub-placements such as TikTok Search feed.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "IN_FEED"
              ]
            ]
          },
          "search_result_enabled": {
            "type": "boolean",
            "description": "Whether ads may be shown in TikTok search results.",
            "examples": [
              true
            ]
          },
          "promotion_type": {
            "type": "string",
            "description": "Promotion type / conversion location (e.g. WEBSITE, APP_ANDROID, APP_IOS, LEAD_GEN, PRODUCT_SALES).",
            "examples": [
              "WEBSITE"
            ]
          },
          "promotion_target_type": {
            "type": "string",
            "description": "Promotion target type for the selected promotion.",
            "examples": [
              "EXTERNAL_WEBSITE"
            ]
          },
          "promotion_website_type": {
            "type": "string",
            "description": "Website promotion sub-type (e.g. INSTANT_PAGE, EXTERNAL_WEBSITE).",
            "examples": [
              "EXTERNAL_WEBSITE"
            ]
          },
          "app_id": {
            "type": "string",
            "description": "Promoted app ID, required for app promotion ad groups.",
            "examples": [
              "7234567890123456789"
            ]
          },
          "app_config": {
            "type": "array",
            "description": "App configuration objects for app promotion ad groups.",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "pixel_id": {
            "type": "string",
            "description": "TikTok Pixel ID used for website conversion tracking.",
            "examples": [
              "7234567890123456000"
            ]
          },
          "optimization_event": {
            "type": "string",
            "description": "Optimization conversion event (e.g. ON_WEB_ORDER, FORM, BUTTON).",
            "examples": [
              "ON_WEB_ORDER"
            ]
          },
          "custom_conversion_id": {
            "type": "string",
            "description": "Custom conversion ID used as the optimization event.",
            "examples": [
              "7234567890123456111"
            ]
          },
          "secondary_optimization_event": {
            "type": "string",
            "description": "Secondary optimization event for deep funnel optimization.",
            "examples": [
              "ON_WEB_ADD_TO_CART"
            ]
          },
          "shopping_ads_type": {
            "type": "string",
            "description": "Shopping ads type (e.g. LIVE, VIDEO, PSA, CATALOG_LISTING_ADS).",
            "examples": [
              "VIDEO"
            ]
          },
          "product_source": {
            "type": "string",
            "description": "Product source for shopping ads (e.g. CATALOG, STORE, SHOWCASE).",
            "examples": [
              "CATALOG"
            ]
          },
          "catalog_id": {
            "type": "string",
            "description": "Product catalog ID for catalog/shopping ad groups.",
            "examples": [
              "7234567890123457000"
            ]
          },
          "catalog_authorized_bc_id": {
            "type": "string",
            "description": "Business Center ID authorized to use the catalog.",
            "examples": [
              "7234567890123457111"
            ]
          },
          "store_id": {
            "type": "string",
            "description": "TikTok Shop store ID for store-based shopping ads.",
            "examples": [
              "7234567890123457222"
            ]
          },
          "store_authorized_bc_id": {
            "type": "string",
            "description": "Business Center ID authorized to use the store.",
            "examples": [
              "7234567890123457333"
            ]
          },
          "shopping_ads_retargeting_type": {
            "type": "string",
            "description": "Shopping ads retargeting type (e.g. OFF, GENERAL, CUSTOM).",
            "examples": [
              "OFF"
            ]
          },
          "shopping_ads_retargeting_actions_days": {
            "type": "number",
            "description": "Lookback window in days for shopping ads retargeting actions.",
            "examples": [
              14
            ]
          },
          "included_custom_actions": {
            "type": "array",
            "description": "Custom user actions to include for shopping ads retargeting.",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "excluded_custom_actions": {
            "type": "array",
            "description": "Custom user actions to exclude for shopping ads retargeting.",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "shopping_ads_retargeting_custom_audience_relation": {
            "type": "string",
            "description": "Logical relation (e.g. AND, OR) between custom audiences in shopping ads retargeting.",
            "examples": [
              "OR"
            ]
          },
          "identity_id": {
            "type": "string",
            "description": "Identity ID (TikTok account / page) used to deliver the ads.",
            "examples": [
              "1122334455667788"
            ]
          },
          "identity_type": {
            "type": "string",
            "description": "Identity type (e.g. CUSTOMIZED_USER, AUTH_CODE, TT_USER, BC_AUTH_TT).",
            "examples": [
              "BC_AUTH_TT"
            ]
          },
          "identity_authorized_bc_id": {
            "type": "string",
            "description": "Business Center ID authorized to use the identity.",
            "examples": [
              "2233445566778899"
            ]
          },
          "location_ids": {
            "description": "Targeted location IDs from the TikTok geo taxonomy.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "6252001"
              ]
            ]
          },
          "zipcode_ids": {
            "description": "Targeted ZIP/postal code area IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "10001"
              ]
            ]
          },
          "languages": {
            "description": "Targeted user language codes.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "en"
              ]
            ]
          },
          "gender": {
            "type": "string",
            "description": "Targeted gender (e.g. GENDER_MALE, GENDER_FEMALE, GENDER_UNLIMITED).",
            "examples": [
              "GENDER_UNLIMITED"
            ]
          },
          "age_groups": {
            "description": "Targeted age groups (e.g. AGE_13_17, AGE_18_24, AGE_25_34, AGE_35_44, AGE_45_54, AGE_55_100).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "AGE_18_24",
                "AGE_25_34"
              ]
            ]
          },
          "spending_power": {
            "type": "string",
            "description": "Targeted spending power level (e.g. ALL, HIGH).",
            "examples": [
              "ALL"
            ]
          },
          "household_income": {
            "description": "Targeted household income brackets.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "HOUSEHOLD_INCOME_TOP_5_PERCENT"
              ]
            ]
          },
          "audience_ids": {
            "description": "Custom audience IDs to include in targeting.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "7234567890123458000"
              ]
            ]
          },
          "excluded_audience_ids": {
            "description": "Custom audience IDs to exclude from targeting.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "7234567890123458111"
              ]
            ]
          },
          "saved_audience_id": {
            "type": "string",
            "description": "Saved audience ID to apply to the ad group.",
            "examples": [
              "7234567890123458222"
            ]
          },
          "audience_type": {
            "type": "string",
            "description": "Audience type (e.g. NORMAL, SMART).",
            "examples": [
              "NORMAL"
            ]
          },
          "audience_rule": {
            "type": "object",
            "description": "Advanced audience rule object for rule-based targeting.",
            "additionalProperties": true,
            "examples": [
              {}
            ],
            "properties": {}
          },
          "smart_audience_enabled": {
            "type": "boolean",
            "description": "Whether Smart Audience automatic targeting expansion is enabled.",
            "examples": [
              false
            ]
          },
          "interest_category_ids": {
            "description": "Targeted interest category IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "12000000000000000"
              ]
            ]
          },
          "interest_keyword_ids": {
            "description": "Targeted interest keyword IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "13000000000000000"
              ]
            ]
          },
          "purchase_intention_keyword_ids": {
            "description": "Targeted purchase-intention keyword IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "14000000000000000"
              ]
            ]
          },
          "actions": {
            "description": "Targeted user action codes (behavioral targeting).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "1001"
              ]
            ]
          },
          "action_category_ids": {
            "description": "Targeted action category IDs (behavioral category targeting).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "15000000000000000"
              ]
            ]
          },
          "smart_interest_behavior_enabled": {
            "type": "boolean",
            "description": "Whether Smart Interest & Behavior automatic expansion is enabled.",
            "examples": [
              false
            ]
          },
          "contextual_tag_ids": {
            "description": "Targeted contextual tag IDs for contextual targeting.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "16000000000000000"
              ]
            ]
          },
          "operating_systems": {
            "description": "Targeted operating systems (e.g. ANDROID, IOS).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "IOS",
                "ANDROID"
              ]
            ]
          },
          "min_android_version": {
            "type": "string",
            "description": "Minimum Android OS version to target.",
            "examples": [
              "10.0"
            ]
          },
          "min_ios_version": {
            "type": "string",
            "description": "Minimum iOS version to target.",
            "examples": [
              "14.0"
            ]
          },
          "ios14_targeting": {
            "type": "string",
            "description": "iOS 14 dedicated targeting setting (e.g. UNSET, IOS14_PLUS, NOT_IOS14_PLUS).",
            "examples": [
              "UNSET"
            ]
          },
          "device_model_ids": {
            "description": "Targeted device model IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "17000000000000000"
              ]
            ]
          },
          "network_types": {
            "description": "Targeted network connection types (e.g. WIFI, 4G, 5G).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "WIFI",
                "4G"
              ]
            ]
          },
          "carrier_ids": {
            "description": "Targeted mobile carrier IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "18000000000000000"
              ]
            ]
          },
          "isp_ids": {
            "description": "Targeted internet service provider (ISP) IDs.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "19000000000000000"
              ]
            ]
          },
          "device_price_ranges": {
            "type": "array",
            "description": "Targeted device price ranges (min/max price objects).",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "blocked_pangle_app_ids": {
            "description": "Pangle app IDs to block from delivery.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "20000000000000000"
              ]
            ]
          },
          "included_pangle_audience_package_ids": {
            "description": "Pangle audience package IDs to include.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "21000000000000000"
              ]
            ]
          },
          "excluded_pangle_audience_package_ids": {
            "description": "Pangle audience package IDs to exclude.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "22000000000000000"
              ]
            ]
          },
          "brand_safety_type": {
            "type": "string",
            "description": "Brand safety control type (e.g. NO_BRAND_SAFETY, STANDARD_INVENTORY, EXPANDED_INVENTORY, THIRD_PARTY).",
            "examples": [
              "STANDARD_INVENTORY"
            ]
          },
          "brand_safety_partner": {
            "type": "string",
            "description": "Third-party brand safety partner when brand_safety_type is THIRD_PARTY.",
            "examples": [
              "IAS"
            ]
          },
          "category_exclusion_ids": {
            "description": "Content category IDs to exclude from delivery (inventory filter).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "23000000000000000"
              ]
            ]
          },
          "vertical_sensitivity_id": {
            "type": "string",
            "description": "Vertical sensitivity setting ID for content suitability.",
            "examples": [
              "24000000000000000"
            ]
          },
          "bid_type": {
            "type": "string",
            "description": "Bid strategy type (e.g. CUSTOM for manual bidding, NO_BID for lowest cost / maximum delivery).",
            "examples": [
              "NO_BID"
            ]
          },
          "bid_price": {
            "type": "object",
            "description": "Bid amount for CPC/CPM billing when bid_type is CUSTOM.",
            "examples": [
              1.5
            ],
            "properties": {}
          },
          "conversion_bid_price": {
            "type": "object",
            "description": "Target cost-per-conversion bid for oCPM optimization.",
            "examples": [
              5
            ],
            "properties": {}
          },
          "deep_bid_type": {
            "type": "string",
            "description": "Deep (in-app) event bidding type (e.g. DEEP_BID_DEFAULT, MIN, PACING, ROAS, VO_MIN_ROAS).",
            "examples": [
              "DEEP_BID_DEFAULT"
            ]
          },
          "roas_bid": {
            "type": "object",
            "description": "Target return-on-ad-spend (ROAS) bid value.",
            "examples": [
              2.5
            ],
            "properties": {}
          },
          "vbo_window": {
            "type": "string",
            "description": "Value-based optimization attribution window.",
            "examples": [
              "SEVEN_DAYS"
            ]
          },
          "next_day_retention": {
            "type": "object",
            "description": "Next-day retention target for retention optimization goals.",
            "examples": [
              0.3
            ],
            "properties": {}
          },
          "bid_display_mode": {
            "type": "string",
            "description": "How the bid is displayed/interpreted (e.g. CPC, CPM, CPV).",
            "examples": [
              "CPC"
            ]
          },
          "statistic_type": {
            "type": "string",
            "description": "Statistics counting type (e.g. CONVERSION_COUNTING_TYPE).",
            "examples": [
              "EVERY"
            ]
          },
          "click_attribution_window": {
            "type": "string",
            "description": "Click-through attribution window (e.g. ONE_DAY, SEVEN_DAYS, FOURTEEN_DAYS).",
            "examples": [
              "SEVEN_DAYS"
            ]
          },
          "view_attribution_window": {
            "type": "string",
            "description": "View-through attribution window (e.g. OFF, ONE_DAY, SEVEN_DAYS).",
            "examples": [
              "ONE_DAY"
            ]
          },
          "engaged_view_attribution_window": {
            "type": "string",
            "description": "Engaged-view attribution window for video engagement.",
            "examples": [
              "OFF"
            ]
          },
          "attribution_event_count": {
            "type": "string",
            "description": "Number of attribution events counted (e.g. EVERY, ONLY_ONE).",
            "examples": [
              "EVERY"
            ]
          },
          "comment_disabled": {
            "type": "boolean",
            "description": "Whether comments are disabled on the ads.",
            "examples": [
              false
            ]
          },
          "video_download_disabled": {
            "type": "boolean",
            "description": "Whether video downloads are disabled on the ads.",
            "examples": [
              false
            ]
          },
          "share_disabled": {
            "type": "boolean",
            "description": "Whether sharing is disabled on the ads.",
            "examples": [
              false
            ]
          },
          "dayparting": {
            "type": "array",
            "description": "Dayparting schedule (48 half-hour slots per day) controlling when ads run.",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "creative_material_mode": {
            "type": "string",
            "description": "Creative delivery mode (e.g. CUSTOM for manual creatives, DYNAMIC for Smart Creative / dynamic).",
            "examples": [
              "CUSTOM"
            ]
          },
          "adgroup_app_profile_page_state": {
            "type": "string",
            "description": "State of the ad group-level app profile page feature.",
            "examples": [
              "DISABLE"
            ]
          },
          "frequency": {
            "type": "object",
            "description": "Frequency cap value (max impressions per user).",
            "examples": [
              3
            ],
            "properties": {}
          },
          "frequency_schedule": {
            "type": "object",
            "description": "Frequency cap time window in days associated with frequency.",
            "examples": [
              7
            ],
            "properties": {}
          },
          "messaging_app_type": {
            "type": "string",
            "description": "Messaging app type for messaging ads (e.g. WHATSAPP, MESSENGER, IMESSAGE).",
            "examples": [
              "WHATSAPP"
            ]
          },
          "messaging_app_account_id": {
            "type": "string",
            "description": "Account ID of the messaging app used for messaging ads.",
            "examples": [
              "25000000000000000"
            ]
          },
          "phone_region_code": {
            "type": "string",
            "description": "Region code for the contact phone number (ISO country code).",
            "examples": [
              "US"
            ]
          },
          "phone_region_calling_code": {
            "type": "string",
            "description": "Calling code for the contact phone number.",
            "examples": [
              "+1"
            ]
          },
          "phone_number": {
            "type": "string",
            "description": "Contact phone number for messaging / call ads.",
            "examples": [
              "2025550147"
            ]
          },
          "message_event_set_id": {
            "type": "string",
            "description": "Message event set ID used for messaging conversion tracking.",
            "examples": [
              "26000000000000000"
            ]
          },
          "deep_funnel_optimization_status": {
            "type": "string",
            "description": "Deep funnel optimization status (e.g. ON, OFF).",
            "examples": [
              "OFF"
            ]
          },
          "deep_funnel_event_source": {
            "type": "string",
            "description": "Event source type for deep funnel optimization (e.g. PIXEL, APP, OFFLINE).",
            "examples": [
              "PIXEL"
            ]
          },
          "deep_funnel_event_source_id": {
            "type": "string",
            "description": "Event source ID for deep funnel optimization.",
            "examples": [
              "27000000000000000"
            ]
          },
          "deep_funnel_optimization_event": {
            "type": "string",
            "description": "Deep funnel optimization event (e.g. ON_WEB_ORDER).",
            "examples": [
              "ON_WEB_ORDER"
            ]
          },
          "search_keywords": {
            "type": "array",
            "description": "Search keywords for search campaigns (keyword objects with bids/match types).",
            "items": {
              "type": "object",
              "properties": {}
            },
            "examples": [
              []
            ]
          },
          "automated_keywords_enabled": {
            "type": "boolean",
            "description": "Whether automated keyword expansion is enabled for search ads.",
            "examples": [
              false
            ]
          },
          "is_hfss": {
            "type": "boolean",
            "description": "Whether the ad group promotes HFSS (high in fat, salt or sugar) products, for compliance.",
            "examples": [
              false
            ]
          },
          "is_lhf_compliance": {
            "type": "boolean",
            "description": "Whether the ad group complies with limited harmful food (LHF) advertising rules.",
            "examples": [
              false
            ]
          },
          "request_id": {
            "type": "string",
            "description": "Idempotency / request identifier used to de-duplicate create requests.",
            "examples": [
              "req-def-456"
            ]
          }
        },
        "required": [
          "adgroup_name",
          "budget_mode",
          "budget",
          "schedule_type",
          "schedule_start_time",
          "optimization_goal",
          "billing_event",
          "pacing"
        ]
      },
      "CreateCampaignDto": {
        "type": "object",
        "properties": {
          "campaign_name": {
            "type": "string",
            "description": "Campaign name. Must be unique within the advertiser account.",
            "examples": [
              "Summer Launch"
            ]
          },
          "objective_type": {
            "type": "string",
            "description": "Advertising objective for the campaign (e.g. REACH, TRAFFIC, VIDEO_VIEWS, ENGAGEMENT, LEAD_GENERATION, APP_PROMOTION, WEB_CONVERSIONS, PRODUCT_SALES).",
            "examples": [
              "TRAFFIC"
            ]
          },
          "budget_mode": {
            "type": "string",
            "description": "Campaign-level budget mode. BUDGET_MODE_INFINITE means no campaign budget cap; BUDGET_MODE_DAY/BUDGET_MODE_TOTAL set a daily or lifetime budget.",
            "examples": [
              "BUDGET_MODE_INFINITE"
            ]
          },
          "budget": {
            "type": "object",
            "description": "Campaign budget amount in the account currency. Required when budget_mode is not BUDGET_MODE_INFINITE.",
            "examples": [
              100
            ],
            "properties": {}
          },
          "operation_status": {
            "type": "string",
            "description": "Initial campaign status after creation.",
            "examples": [
              "ENABLE"
            ]
          },
          "campaign_type": {
            "type": "string",
            "description": "Campaign type, e.g. REGULAR_CAMPAIGN or IOS14_CAMPAIGN.",
            "examples": [
              "REGULAR_CAMPAIGN"
            ]
          },
          "app_promotion_type": {
            "type": "string",
            "description": "App promotion sub-type when the objective is app promotion (e.g. APP_INSTALL, APP_RETARGETING, APP_PREREGISTRATION).",
            "examples": [
              "APP_INSTALL"
            ]
          },
          "app_id": {
            "type": "string",
            "description": "Promoted app ID, required for app promotion campaigns.",
            "examples": [
              "7234567890123456789"
            ]
          },
          "virtual_objective_type": {
            "type": "string",
            "description": "Virtual (secondary) objective layered on top of objective_type, e.g. VALUE for value optimization.",
            "examples": [
              "VALUE"
            ]
          },
          "sales_destination": {
            "type": "string",
            "description": "Sales destination for product sales campaigns (e.g. WEBSITE, APP, TIKTOK_SHOP, OFFLINE).",
            "examples": [
              "WEBSITE"
            ]
          },
          "campaign_product_source": {
            "type": "string",
            "description": "Product source for catalog/shopping campaigns (e.g. CATALOG, STORE, SHOWCASE).",
            "examples": [
              "CATALOG"
            ]
          },
          "special_industries": {
            "description": "Special ad industries that require compliance declaration (e.g. HOUSING, EMPLOYMENT, CREDIT).",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "HOUSING"
              ]
            ]
          },
          "budget_optimize_on": {
            "type": "boolean",
            "description": "Whether Campaign Budget Optimization (CBO) is enabled, distributing budget across ad groups automatically.",
            "examples": [
              true
            ]
          },
          "rf_campaign_type": {
            "type": "string",
            "description": "Reach & Frequency campaign type, when applicable.",
            "examples": [
              "STANDARD"
            ]
          },
          "campaign_app_profile_page_state": {
            "type": "string",
            "description": "State of the campaign-level app profile page feature (e.g. ENABLE, DISABLE).",
            "examples": [
              "DISABLE"
            ]
          },
          "is_advanced_dedicated_campaign": {
            "type": "boolean",
            "description": "Whether this is an advanced dedicated campaign.",
            "examples": [
              false
            ]
          },
          "disable_skan_campaign": {
            "type": "boolean",
            "description": "Whether SKAdNetwork (SKAN) is disabled for this iOS campaign.",
            "examples": [
              false
            ]
          },
          "postback_window_mode": {
            "type": "string",
            "description": "SKAdNetwork postback window mode for iOS attribution (e.g. ONE_WINDOW, THREE_WINDOW).",
            "examples": [
              "ONE_WINDOW"
            ]
          },
          "catalog_enabled": {
            "type": "boolean",
            "description": "Whether catalog (product) features are enabled for the campaign.",
            "examples": [
              false
            ]
          },
          "is_search_campaign": {
            "type": "boolean",
            "description": "Whether this campaign targets TikTok Search inventory.",
            "examples": [
              false
            ]
          },
          "rta_id": {
            "type": "string",
            "description": "Real-Time API (RTA) configuration ID, when RTA is used.",
            "examples": [
              "rta_001"
            ]
          },
          "rta_bid_enabled": {
            "type": "boolean",
            "description": "Whether Real-Time API bidding is enabled.",
            "examples": [
              false
            ]
          },
          "rta_product_selection_enabled": {
            "type": "boolean",
            "description": "Whether Real-Time API product selection is enabled.",
            "examples": [
              false
            ]
          },
          "po_number": {
            "type": "string",
            "description": "Purchase order number for billing/reference.",
            "examples": [
              "PO-2026-0042"
            ]
          },
          "request_id": {
            "type": "string",
            "description": "Idempotency / request identifier used to de-duplicate create requests.",
            "examples": [
              "req-abc-123"
            ]
          }
        },
        "required": [
          "campaign_name",
          "objective_type",
          "budget_mode"
        ]
      },
      "CreateAssetsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "1234567890123456789"
            ]
          },
          "level": {
            "type": "string",
            "enum": [
              "campaign",
              "adgroup",
              "ad"
            ],
            "description": "TikTok entity level to create.",
            "examples": [
              "ad"
            ]
          },
          "externalUserId": {
            "type": "string",
            "description": "Optional external user identifier forwarded downstream.",
            "examples": [
              "ext-user-123"
            ]
          },
          "levelId": {
            "type": "string",
            "description": "Parent entity ID. Required when level is adgroup or ad.",
            "examples": [
              "7428391029384756"
            ]
          },
          "token": {
            "type": "string",
            "description": "Optional TikTok access token injected by the gateway."
          },
          "body": {
            "type": "array",
            "description": "Array of create payload items. Item shape depends on the selected level.",
            "items": {
              "type": "object",
              "properties": {}
            }
          }
        },
        "required": [
          "adAccountId",
          "level",
          "body"
        ]
      },
      "CreateAdCloneDto": {
        "type": "object",
        "properties": {
          "adName": {
            "type": "string",
            "description": "Optional name for the cloned ad. Defaults to the source ad name when omitted.",
            "examples": [
              "Summer Sale - Clone"
            ]
          },
          "adId": {
            "type": "string",
            "description": "Meta ad ID of the source ad to clone.",
            "examples": [
              "230000000001"
            ]
          }
        },
        "required": [
          "adId"
        ]
      },
      "CreateMetaAds": {
        "type": "object",
        "properties": {
          "adSetId": {
            "type": "string",
            "description": "Meta ad set ID into which the cloned ads will be created.",
            "examples": [
              "120000000001"
            ]
          },
          "status": {
            "type": "string",
            "description": "Initial delivery status applied to the created ads.",
            "enum": [
              "PAUSED",
              "ACTIVE"
            ],
            "examples": [
              "PAUSED"
            ]
          },
          "body": {
            "description": "List of source ads to clone into the target ad set.",
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/CreateAdCloneDto"
            }
          }
        },
        "required": [
          "adSetId",
          "body"
        ]
      },
      "CreateTenantInvitationDto": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "description": "Email address of the collaborator being invited to the active tenant.",
            "examples": [
              "member@acme.com"
            ]
          },
          "role": {
            "type": "string",
            "description": "Membership role to assign when the invitation is accepted.",
            "enum": [
              "OWNER",
              "MEMBER"
            ],
            "default": "MEMBER"
          }
        },
        "required": [
          "email"
        ]
      },
      "CreateUserDto": {
        "type": "object",
        "properties": {
          "email": {
            "type": "string",
            "description": "Email address of the tenant owner signing up for the platform.",
            "examples": [
              "owner@acme.com"
            ]
          },
          "password": {
            "type": "string",
            "description": "Password used for the initial tenant-owner account.",
            "examples": [
              "Password123!"
            ]
          },
          "confirmPassword": {
            "type": "string",
            "description": "Confirmation of the password field.",
            "examples": [
              "Password123!"
            ]
          },
          "organizationName": {
            "type": "string",
            "description": "Display name of the organization that owns the tenant.",
            "examples": [
              "Acme Inc."
            ]
          },
          "organizationWebsite": {
            "type": "string",
            "description": "Primary website URL for the organization.",
            "examples": [
              "https://acme.example"
            ]
          },
          "name": {
            "type": "string",
            "description": "Optional personal name for the tenant owner.",
            "examples": [
              "Jane Owner"
            ]
          }
        },
        "required": [
          "email",
          "password",
          "confirmPassword",
          "organizationName"
        ]
      },
      "EstimateAudienceDto": {
        "type": "object",
        "properties": {
          "targeting": {
            "type": "object",
            "description": "Meta targeting payload used for audience size estimation.",
            "examples": [
              {
                "geo_locations": {
                  "countries": [
                    "US"
                  ]
                }
              }
            ],
            "properties": {}
          },
          "optimizationGoal": {
            "type": "string",
            "description": "Optimization goal passed to the Meta audience estimate endpoint.",
            "examples": [
              "LINK_CLICKS"
            ]
          }
        },
        "required": [
          "targeting",
          "optimizationGoal"
        ]
      },
      "ExecuteOperationDto": {
        "type": "object",
        "properties": {
          "operationId": {
            "type": "string",
            "description": "Operation identifier returned by the supported-operations discovery endpoints.",
            "examples": [
              "campaign.pause"
            ]
          },
          "args": {
            "type": "object",
            "description": "Operation arguments that satisfy the published schema for the selected operation.",
            "examples": [
              {
                "campaignId": "120000000001"
              }
            ]
          }
        },
        "required": [
          "operationId",
          "args"
        ]
      },
      "FindOperationsDto": {
        "type": "object",
        "properties": {
          "query": {
            "type": "string",
            "description": "Semantic query used to search supported Meta operations.",
            "examples": [
              "pause all active campaigns"
            ]
          },
          "categories": {
            "description": "Optional category filters for the operation search.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "campaigns",
                "lifecycle"
              ]
            ]
          },
          "limit": {
            "type": "number",
            "description": "Maximum number of results to return.",
            "examples": [
              10
            ]
          }
        },
        "required": [
          "query"
        ]
      },
      "ForgetPasswordDto": {
        "type": "object",
        "properties": {
          "frontendUrl": {
            "type": "string",
            "description": "Frontend URL that will receive the password reset flow after the email link is opened.",
            "examples": [
              "https://portal.example.com/auth/reset-password"
            ]
          }
        },
        "required": [
          "frontendUrl"
        ]
      },
      "CreateConnectionDto": {
        "type": "object",
        "properties": {
          "platform": {
            "type": "string",
            "enum": [
              "meta",
              "google",
              "tiktok"
            ]
          },
          "redirect": {
            "type": "string",
            "description": "Frontend URL the provider OAuth callback should redirect the browser back to once the connection flow completes.",
            "examples": [
              "https://app.adlyft.com/connections/callback"
            ]
          }
        },
        "required": [
          "platform"
        ]
      },
      "GenericObjectDto": {
        "type": "object",
        "properties": {}
      },
      "GoogleTenantAppCreateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "google"
            ],
            "examples": [
              "google"
            ]
          },
          "developerToken": {
            "type": "string",
            "description": "Google Ads API developer token.",
            "examples": [
              "google-developer-token"
            ]
          }
        },
        "required": [
          "clientId",
          "clientSecret",
          "platformName",
          "developerToken"
        ]
      },
      "GoogleTenantAppUpdateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "google"
            ],
            "examples": [
              "google"
            ]
          },
          "developerToken": {
            "type": "string",
            "description": "Google Ads API developer token.",
            "examples": [
              "google-developer-token"
            ]
          }
        },
        "required": [
          "platformName"
        ]
      },
      "LinkedinTenantAppCreateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "linkedin"
            ],
            "examples": [
              "linkedin"
            ]
          }
        },
        "required": [
          "clientId",
          "clientSecret",
          "platformName"
        ]
      },
      "LinkedinTenantAppUpdateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "linkedin"
            ],
            "examples": [
              "linkedin"
            ]
          }
        },
        "required": [
          "platformName"
        ]
      },
      "MessageDto": {
        "type": "object",
        "properties": {
          "message": {
            "type": "string",
            "examples": [
              "Operation completed successfully"
            ]
          }
        },
        "required": [
          "message"
        ]
      },
      "MetaAccessTokenDto": {
        "type": "object",
        "properties": {
          "accessToken": {
            "type": "string",
            "description": "Brokered Meta access token for the requested tenant and ad account.",
            "examples": [
              "EAABsbCS1iHgBAKZA..."
            ]
          }
        },
        "required": [
          "accessToken"
        ]
      },
      "MetaStatusUpdateDto": {
        "type": "object",
        "properties": {
          "status": {
            "type": "string",
            "description": "Target delivery status to apply to the requested Meta entity.",
            "enum": [
              "PAUSED",
              "ACTIVE"
            ],
            "examples": [
              "PAUSED"
            ]
          }
        },
        "required": [
          "status"
        ]
      },
      "MetaTenantAppCreateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "meta"
            ],
            "examples": [
              "meta"
            ]
          },
          "configId": {
            "type": "string",
            "description": "Meta Facebook Login for Business configuration ID.",
            "examples": [
              "1249158120310324"
            ]
          }
        },
        "required": [
          "clientId",
          "clientSecret",
          "platformName"
        ]
      },
      "MetaTenantAppUpdateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "meta"
            ],
            "examples": [
              "meta"
            ]
          },
          "configId": {
            "type": "string",
            "description": "Meta Facebook Login for Business configuration ID.",
            "examples": [
              "1249158120310324"
            ]
          }
        },
        "required": [
          "platformName"
        ]
      },
      "MetaTokenBrokerDto": {
        "type": "object",
        "properties": {
          "tenantId": {
            "type": "string",
            "description": "Tenant identifier that owns the requested ad account.",
            "examples": [
              "5ec0c79e-c0f3-4eca-8b55-95fca89b5d7a"
            ]
          },
          "adAccountId": {
            "type": "string",
            "description": "Ad account identifier used to resolve the linked Meta connection.",
            "examples": [
              "act_1234567890"
            ]
          },
          "externalUserId": {
            "type": "string",
            "description": "Optional external user identifier used when ownership must be narrowed to a specific external user.",
            "examples": [
              "7f1a1766-1034-4a8f-a5bf-2f52a4dd3e8c"
            ]
          }
        },
        "required": [
          "tenantId",
          "adAccountId"
        ]
      },
      "Object": {
        "type": "object",
        "properties": {}
      },
      "PlatformFieldDto": {
        "type": "object",
        "properties": {
          "key": {
            "type": "string",
            "enum": [
              "clientId",
              "clientSecret",
              "configId",
              "developerToken"
            ]
          },
          "label": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "required": {
            "type": "boolean"
          },
          "secret": {
            "type": "boolean"
          },
          "example": {
            "type": "string"
          }
        },
        "required": [
          "key",
          "label",
          "description",
          "required",
          "secret",
          "example"
        ]
      },
      "PlatformMetadataDto": {
        "type": "object",
        "properties": {
          "platformName": {
            "type": "string",
            "enum": [
              "meta",
              "google",
              "tiktok",
              "linkedin"
            ]
          },
          "displayName": {
            "type": "string"
          },
          "registrationEnabled": {
            "type": "boolean"
          },
          "connectionEnabled": {
            "type": "boolean"
          },
          "supportLevel": {
            "type": "string",
            "enum": [
              "oauth",
              "config_only"
            ]
          },
          "docsUrl": {
            "type": "string"
          },
          "redirectUrl": {
            "type": "string"
          },
          "requiredFields": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/PlatformFieldDto"
            }
          }
        },
        "required": [
          "platformName",
          "displayName",
          "registrationEnabled",
          "connectionEnabled",
          "supportLevel",
          "docsUrl",
          "redirectUrl",
          "requiredFields"
        ]
      },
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
      "ReadTikTokPixelEventsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "pixel_ids": {
            "description": "TikTok pixel IDs to retrieve events for.",
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "7193226612345678901"
              ]
            ]
          },
          "start_date": {
            "type": "string",
            "description": "Start date of the reporting window (inclusive), formatted as YYYY-MM-DD.",
            "examples": [
              "2026-05-01"
            ]
          },
          "end_date": {
            "type": "string",
            "description": "End date of the reporting window (inclusive), formatted as YYYY-MM-DD.",
            "examples": [
              "2026-05-10"
            ]
          }
        },
        "required": [
          "adAccountId",
          "pixel_ids",
          "start_date",
          "end_date"
        ]
      },
      "ReadTikTokPixelsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "externalUserId": {
            "type": "string",
            "description": "Optional external user identifier passed through to downstream TikTok operations.",
            "examples": [
              "external-user-123"
            ]
          }
        },
        "required": [
          "adAccountId"
        ]
      },
      "ReadTikTokSmartPlusAdgroupsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "fields": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "adgroup_id",
                "adgroup_name",
                "primary_status"
              ]
            ]
          },
          "filtering": {
            "type": "object",
            "additionalProperties": true,
            "description": "Forwarded verbatim to TikTok as the `filtering` query parameter. Common keys include `campaign_ids` and `primary_status`.",
            "examples": [
              {
                "campaign_ids": [
                  "1234567890123456789"
                ]
              }
            ],
            "properties": {}
          },
          "page": {
            "type": "number",
            "minimum": 1,
            "examples": [
              1
            ]
          },
          "page_size": {
            "type": "number",
            "minimum": 1,
            "maximum": 1000,
            "examples": [
              100
            ]
          }
        },
        "required": [
          "adAccountId"
        ]
      },
      "ReadTikTokSmartPlusAdReviewInfoDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "smart_plus_ad_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "1111222233334444555"
              ]
            ]
          },
          "lang": {
            "type": "string",
            "examples": [
              "en"
            ]
          }
        },
        "required": [
          "adAccountId",
          "smart_plus_ad_ids"
        ]
      },
      "ReadTikTokSmartPlusAdsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "fields": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "ad_id",
                "ad_name",
                "primary_status"
              ]
            ]
          },
          "filtering": {
            "type": "object",
            "additionalProperties": true,
            "description": "Forwarded verbatim to TikTok as the `filtering` query parameter. Note: the ad-level ID filter is named `smart_plus_ad_ids` per TikTok's vocabulary.",
            "examples": [
              {
                "smart_plus_ad_ids": [
                  "9876543210987654321"
                ]
              }
            ],
            "properties": {}
          },
          "page": {
            "type": "number",
            "minimum": 1,
            "examples": [
              1
            ]
          },
          "page_size": {
            "type": "number",
            "minimum": 1,
            "maximum": 1000,
            "examples": [
              100
            ]
          }
        },
        "required": [
          "adAccountId"
        ]
      },
      "ReadTikTokSmartPlusCampaignsDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "fields": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "campaign_id",
                "campaign_name",
                "primary_status"
              ]
            ]
          },
          "filtering": {
            "type": "object",
            "additionalProperties": true,
            "description": "Forwarded verbatim to TikTok as the `filtering` query parameter. Supports any TikTok-documented filter fields (e.g. `campaign_ids`, `objective_type`, `primary_status`).",
            "examples": [
              {
                "primary_status": "STATUS_ENABLE"
              }
            ],
            "properties": {}
          },
          "page": {
            "type": "number",
            "minimum": 1,
            "examples": [
              1
            ]
          },
          "page_size": {
            "type": "number",
            "minimum": 1,
            "maximum": 1000,
            "examples": [
              100
            ]
          }
        },
        "required": [
          "adAccountId"
        ]
      },
      "ReadTikTokSmartPlusMaterialReviewInfoDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "ad_material_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "mat-1",
                "mat-2"
              ]
            ]
          },
          "lang": {
            "type": "string",
            "examples": [
              "en"
            ]
          }
        },
        "required": [
          "adAccountId",
          "ad_material_ids"
        ]
      },
      "ResetPasswordDto": {
        "type": "object",
        "properties": {
          "newPassword": {
            "type": "string",
            "description": "New password to set from a password reset token.",
            "examples": [
              "NewStrongPassword123!"
            ]
          },
          "reEnteredPassword": {
            "type": "string",
            "description": "Confirmation of the new password value.",
            "examples": [
              "NewStrongPassword123!"
            ]
          }
        },
        "required": [
          "newPassword",
          "reEnteredPassword"
        ]
      },
      "TargetingSearchDto": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "description": "Targeting category to search.",
            "examples": [
              "interests"
            ]
          },
          "query": {
            "type": "string",
            "description": "Free-text query used to search Meta targeting options.",
            "examples": [
              "digital marketing"
            ]
          }
        },
        "required": [
          "type",
          "query"
        ]
      },
      "TenantApiKeyDto": {
        "type": "object",
        "properties": {
          "apiKey": {
            "type": "string",
            "description": "Current raw tenant API key.",
            "examples": [
              "adlyft_live_1234567890abcdef"
            ]
          },
          "createdAt": {
            "type": [
              "object",
              "null"
            ],
            "description": "Timestamp when the currently stored tenant API key was generated. Null for legacy keys until rotated.",
            "examples": [
              "2026-03-31T12:00:00.000Z"
            ]
          },
          "lastUsedAt": {
            "type": [
              "object",
              "null"
            ],
            "description": "Timestamp of the most recent successful x-api-key authentication. Null when the current key has not been used yet.",
            "examples": [
              "2026-03-31T13:00:00.000Z"
            ]
          }
        },
        "required": [
          "apiKey",
          "createdAt",
          "lastUsedAt"
        ]
      },
      "TiktokTenantAppCreateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "tiktok"
            ],
            "examples": [
              "tiktok"
            ]
          }
        },
        "required": [
          "clientId",
          "clientSecret",
          "platformName"
        ]
      },
      "TiktokTenantAppUpdateDto": {
        "type": "object",
        "properties": {
          "clientId": {
            "type": "string",
            "description": "Platform client or app identifier.",
            "examples": [
              "client-id"
            ]
          },
          "clientSecret": {
            "type": "string",
            "description": "Platform client or app secret.",
            "examples": [
              "client-secret"
            ]
          },
          "platformName": {
            "type": "string",
            "enum": [
              "tiktok"
            ],
            "examples": [
              "tiktok"
            ]
          }
        },
        "required": [
          "platformName"
        ]
      },
      "UpdateTikTokSmartPlusAdDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ ad update payload forwarded verbatim to TikTok. Must include the `smart_plus_ad_id` of the ad to update.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "UpdateTikTokSmartPlusAdgroupDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ ad group update payload forwarded verbatim to TikTok. Must include the `adgroup_id` of the ad group to update.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusAdgroupBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "UpdateTikTokSmartPlusCampaignDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "description": "Smart+ campaign update payload forwarded verbatim to TikTok. Must include the `campaign_id` of the campaign to update.",
            "allOf": [
              {
                "$ref": "#/components/schemas/SmartPlusCampaignBody"
              }
            ]
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "UpdateTikTokSmartPlusAdgroupStatusDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "adgroup_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "9876543210987654321"
              ]
            ]
          },
          "status": {
            "type": "string",
            "examples": [
              "ENABLE"
            ]
          }
        },
        "required": [
          "adAccountId",
          "adgroup_ids",
          "status"
        ]
      },
      "UpdateTikTokSmartPlusAdMaterialStatusDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "body": {
            "type": "object",
            "additionalProperties": true,
            "description": "Smart+ ad material status payload forwarded verbatim to TikTok.",
            "properties": {}
          }
        },
        "required": [
          "adAccountId",
          "body"
        ]
      },
      "UpdateTikTokSmartPlusAdStatusDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "smart_plus_ad_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "1111222233334444555"
              ]
            ]
          },
          "status": {
            "type": "string",
            "examples": [
              "ENABLE"
            ]
          }
        },
        "required": [
          "adAccountId",
          "smart_plus_ad_ids",
          "status"
        ]
      },
      "UpdateTikTokSmartPlusCampaignStatusDto": {
        "type": "object",
        "properties": {
          "adAccountId": {
            "type": "string",
            "description": "TikTok advertiser ID or mapped ad account ID.",
            "examples": [
              "7524374241765212177"
            ]
          },
          "campaign_ids": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "examples": [
              [
                "1234567890123456789"
              ]
            ]
          },
          "status": {
            "type": "string",
            "examples": [
              "ENABLE"
            ]
          }
        },
        "required": [
          "adAccountId",
          "campaign_ids",
          "status"
        ]
      },
      "UpdateTenantDto": {
        "type": "object",
        "properties": {
          "organizationName": {
            "type": "string",
            "description": "Organization name stored on the tenant profile.",
            "examples": [
              "Acme Inc."
            ]
          },
          "organizationWebsite": {
            "type": "string",
            "description": "Primary website for the tenant organization.",
            "examples": [
              "https://acme.example"
            ]
          },
          "organizationSize": {
            "type": "string",
            "description": "Company size bucket selected during onboarding.",
            "enum": [
              "JUST_ME",
              "TWO_TO_TEN",
              "ELEVEN_TO_FIFTY",
              "FIFTY_ONE_TO_TWO_HUNDRED",
              "TWO_HUNDRED_PLUS"
            ]
          },
          "industry": {
            "type": "string",
            "description": "Primary industry selected during onboarding.",
            "enum": [
              "MARKETING_AGENCY",
              "SAAS_TECH",
              "E_COMMERCE",
              "MEDIA_PUBS",
              "ENTERPRISE",
              "OTHER"
            ]
          },
          "primaryUseCase": {
            "type": "array",
            "description": "Primary use cases selected for the tenant.",
            "items": {
              "type": "string",
              "enum": [
                "READ_ADS_INSIGHTS",
                "MANAGE_CAMPAIGNS",
                "SYNC_TO_DATA_WAREHOUSE",
                "BUILD_DASHBOARD",
                "AUTOMATE_AD_CREATION",
                "CONNECT_CLIENT_ACCOUNTS",
                "OTHER"
              ]
            }
          },
          "AdsAccountRange": {
            "type": "string",
            "description": "Approximate number of ad accounts managed by the tenant.",
            "enum": [
              "LESS_THAN_10",
              "TEN_TO_100",
              "HUNDRED_TO_1K",
              "OVER_1K",
              "NOT_SURE"
            ]
          },
          "otherUseCase": {
            "type": "string",
            "description": "Free-text description used when primary use case includes OTHER.",
            "examples": [
              "Build internal attribution dashboards"
            ]
          },
          "name": {
            "type": "string",
            "description": "Display name of the authenticated tenant user.",
            "examples": [
              "Jane Owner"
            ]
          },
          "role": {
            "type": "string",
            "description": "Role of the authenticated tenant user during onboarding.",
            "enum": [
              "DEVELOPER_ENGINEER",
              "PRODUCT_MANAGER",
              "FOUNDER_CTO",
              "MARKETING_MANAGER",
              "OTHER",
              "AGENCY_FREELANCER"
            ]
          }
        }
      },
      "UpdateTenantProfileDto": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string",
            "description": "The name of the tenant",
            "examples": [
              "John Doe"
            ]
          },
          "image": {
            "contentMediaType": "application/octet-stream",
            "description": "Profile image to upload as multipart form-data; sent as a binary file under the \"image\" field."
          },
          "removeImage": {
            "type": "boolean",
            "description": "Set to true to remove the existing profile image.",
            "examples": [
              false
            ]
          }
        },
        "required": [
          "name"
        ]
      }
    },
    "securitySchemes": {}
  }
}
```