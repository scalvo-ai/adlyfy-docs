# Create TikTok assets (/docs/api/tiktok-assets/TiktokController_createAd)

```json
{
  "paths": {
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
    }
  },
  "components": {
    "schemas": {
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