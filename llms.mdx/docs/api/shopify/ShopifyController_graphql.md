# Read or change a store (/docs/api/shopify/ShopifyController_graphql)

```json
{
  "paths": {
    "/api/v1/shopify/graphql": {
      "post": {
        "summary": "Read or change a store",
        "deprecated": false,
        "description": "Sends one Admin GraphQL request to the connected, active store. It reaches everything your Shopify app has permission for: orders, customers, products, stock, discounts, reports. Pick an example for the common requests; the Shopify guide lists the scopes.\n\ndata is Shopify's own answer: its status, a few headers and its JSON as body. A request Shopify refuses therefore comes back as success with body.errors, and a refused change with userErrors.",
        "operationId": "ShopifyController_graphql",
        "tags": [
          "Shopify"
        ],
        "parameters": [
          {
            "name": "x-api-key",
            "in": "header",
            "description": "Your API key.",
            "required": true,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "Authorization",
            "in": "header",
            "description": "Bearer and the access token of the external user.",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "adAccountId",
                  "apiVersion",
                  "query"
                ],
                "properties": {
                  "adAccountId": {
                    "type": "string",
                    "description": "The store, in lower case.",
                    "examples": [
                      "your-store.myshopify.com"
                    ]
                  },
                  "apiVersion": {
                    "type": "string",
                    "description": "Shopify's API version.",
                    "examples": [
                      "2026-10"
                    ]
                  },
                  "query": {
                    "type": "string",
                    "description": "One GraphQL query or mutation."
                  },
                  "variables": {
                    "type": "object",
                    "description": "Its variables.",
                    "additionalProperties": true
                  }
                }
              },
              "examples": {
                "store": {
                  "summary": "Store details",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "{ shop { name myshopifyDomain currencyCode ianaTimezone plan { publicDisplayName } } }"
                  }
                },
                "orders": {
                  "summary": "Orders",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "query Orders($after: String) { orders(first: 50, after: $after, sortKey: CREATED_AT, query: \"created_at:>=2026-12-01\") { nodes { id name createdAt displayFinancialStatus currentTotalPriceSet { shopMoney { amount currencyCode } } lineItems(first: 5) { nodes { title quantity } } } pageInfo { hasNextPage endCursor } } }",
                    "variables": {
                      "after": null
                    }
                  }
                },
                "customers": {
                  "summary": "Customers",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "query Customers($after: String) { customers(first: 50, after: $after, sortKey: UPDATED_AT, reverse: true) { nodes { id displayName numberOfOrders amountSpent { amount currencyCode } } pageInfo { hasNextPage endCursor } } }",
                    "variables": {
                      "after": null
                    }
                  }
                },
                "products": {
                  "summary": "Products",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "query Products($after: String) { products(first: 50, after: $after, query: \"status:active\") { nodes { id title status totalInventory variants(first: 5) { nodes { id title sku price inventoryQuantity } } } pageInfo { hasNextPage endCursor } } }",
                    "variables": {
                      "after": null
                    }
                  }
                },
                "stock": {
                  "summary": "Stock per location",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "query Stock($after: String) { productVariants(first: 50, after: $after) { nodes { displayName inventoryItem { id inventoryLevels(first: 5) { nodes { location { name } quantities(names: [\"available\", \"on_hand\"]) { name quantity } } } } } pageInfo { hasNextPage endCursor } } }",
                    "variables": {
                      "after": null
                    }
                  }
                },
                "locations": {
                  "summary": "Locations",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "{ locations(first: 50) { nodes { id name isActive } } }"
                  }
                },
                "discounts": {
                  "summary": "Discounts",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "{ discountNodes(first: 50) { nodes { id discount { __typename ... on DiscountCodeBasic { title status startsAt endsAt } } } pageInfo { hasNextPage endCursor } } }"
                  }
                },
                "salesPerDay": {
                  "summary": "Sales per day (ShopifyQL)",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "{ shopifyqlQuery(query: \"FROM sales SHOW total_sales, orders TIMESERIES day SINCE -7d UNTIL today ORDER BY day\") { tableData { columns { name dataType } rows } parseErrors } }"
                  }
                },
                "createProduct": {
                  "summary": "Create a product",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation CreateProduct($product: ProductCreateInput!) { productCreate(product: $product) { product { id title status variants(first: 1) { nodes { id inventoryItem { id } } } } userErrors { field message } } }",
                    "variables": {
                      "product": {
                        "title": "Linen shirt",
                        "status": "DRAFT",
                        "tags": [
                          "summer"
                        ]
                      }
                    }
                  }
                },
                "updateProduct": {
                  "summary": "Update a product",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation UpdateProduct($product: ProductUpdateInput!) { productUpdate(product: $product) { product { id title status } userErrors { field message } } }",
                    "variables": {
                      "product": {
                        "id": "gid://shopify/Product/15944280047784",
                        "title": "Linen shirt, washed"
                      }
                    }
                  }
                },
                "setPrice": {
                  "summary": "Set a price",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation SetPrice($productId: ID!, $variants: [ProductVariantsBulkInput!]!) { productVariantsBulkUpdate(productId: $productId, variants: $variants) { productVariants { id price compareAtPrice } userErrors { field message } } }",
                    "variables": {
                      "productId": "gid://shopify/Product/15944280047784",
                      "variants": [
                        {
                          "id": "gid://shopify/ProductVariant/68651039883432",
                          "price": "39.00",
                          "compareAtPrice": "49.00"
                        }
                      ]
                    }
                  }
                },
                "setStock": {
                  "summary": "Set the stock",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation SetStock($input: InventorySetQuantitiesInput!, $key: String!) { inventorySetQuantities(input: $input) @idempotent(key: $key) { inventoryAdjustmentGroup { changes { name delta } } userErrors { field message code } } }",
                    "variables": {
                      "key": "stock-count-118",
                      "input": {
                        "name": "available",
                        "reason": "correction",
                        "referenceDocumentUri": "gid://your-app/StockCount/118",
                        "quantities": [
                          {
                            "inventoryItemId": "gid://shopify/InventoryItem/70639987523752",
                            "locationId": "gid://shopify/Location/90621673640",
                            "quantity": 25,
                            "changeFromQuantity": 0
                          }
                        ]
                      }
                    }
                  }
                },
                "createDiscount": {
                  "summary": "Create a discount code",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation CreateCode($discount: DiscountCodeBasicInput!) { discountCodeBasicCreate(basicCodeDiscount: $discount) { codeDiscountNode { id } userErrors { field message } } }",
                    "variables": {
                      "discount": {
                        "title": "Summer 10",
                        "code": "SUMMER10",
                        "startsAt": "2027-06-01T00:00:00Z",
                        "endsAt": "2027-06-30T00:00:00Z",
                        "context": {
                          "all": "ALL"
                        },
                        "customerGets": {
                          "value": {
                            "percentage": 0.1
                          },
                          "items": {
                            "all": true
                          }
                        }
                      }
                    }
                  }
                },
                "startExport": {
                  "summary": "Start a large export",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation StartExport($query: String!) { bulkOperationRunQuery(query: $query) { bulkOperation { id status } userErrors { field message } } }",
                    "variables": {
                      "query": "{ products { edges { node { id title variants { edges { node { id sku price } } } } } } }"
                    }
                  }
                },
                "exportStatus": {
                  "summary": "Check an export",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "query Export($id: ID!) { bulkOperation(id: $id) { status errorCode objectCount url } }",
                    "variables": {
                      "id": "gid://shopify/BulkOperation/9113200033960"
                    }
                  }
                },
                "subscribeWebhook": {
                  "summary": "Subscribe your own webhook address",
                  "value": {
                    "adAccountId": "your-store.myshopify.com",
                    "apiVersion": "2026-10",
                    "query": "mutation Subscribe($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { field message } } }",
                    "variables": {
                      "topic": "ORDERS_CREATE",
                      "input": {
                        "uri": "https://yourapp.com/webhooks/shopify",
                        "format": "JSON"
                      }
                    }
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Shopify's answer, whatever its status.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": true,
                      "data": {
                        "status": 200,
                        "headers": {
                          "content-type": "application/json; charset=utf-8",
                          "x-request-id": "fc95b110-ac9d-4294-a57f-9696bb83e1ff-1798578037"
                        },
                        "body": {
                          "data": {
                            "shop": {
                              "name": "Your Store",
                              "currencyCode": "USD"
                            }
                          },
                          "extensions": {
                            "cost": {
                              "requestedQueryCost": 1,
                              "actualQueryCost": 1,
                              "throttleStatus": {
                                "maximumAvailable": 2000,
                                "currentlyAvailable": 1999,
                                "restoreRate": 100
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "400": {
            "description": "A field is missing or wrong; details says which.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "BAD_req",
                        "message": "Validation failed",
                        "details": [
                          "apiVersion looks like 2026-10"
                        ]
                      },
                      "timestamp": "2026-12-29T21:00:37.091Z",
                      "statusCode": 400,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "401": {
            "description": "The API key or the access token is missing, wrong or expired.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "UNAUTHORIZED",
                        "message": "Invalid or expired token"
                      },
                      "timestamp": "2026-12-29T21:00:37.904Z",
                      "statusCode": 401,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "404": {
            "description": "No Shopify store is connected for this user.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_NOT_CONNECTED",
                        "message": "No Shopify store is connected for this user.",
                        "errorSource": "ADLEFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 404,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "409": {
            "description": "The store is not this user's (SHOPIFY_STORE_MISMATCH) or not active (SHOPIFY_STORE_NOT_ACTIVE).",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_STORE_MISMATCH",
                        "message": "This user is connected to another store.",
                        "errorSource": "ADLEFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 409,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "424": {
            "description": "Shopify refuses the token of this store. The merchant must reconnect it.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_TOKEN_INVALID",
                        "message": "Shopify refuses the token of this store. The merchant must reconnect it.",
                        "errorSource": "SHOPIFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 424,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "502": {
            "description": "No answer from Shopify. A change may or may not have been applied.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_UNREACHABLE",
                        "message": "Shopify gave no answer. If the request was a change, it may or may not have been applied.",
                        "errorSource": "SHOPIFY",
                        "retryable": false
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 502,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          },
          "503": {
            "description": "Nothing was sent to Shopify. Try again shortly.",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object"
                },
                "examples": {
                  "default": {
                    "value": {
                      "success": false,
                      "error": {
                        "code": "SHOPIFY_TOKEN_UNAVAILABLE",
                        "message": "The token of this store is not available: Shopify did not renew it. Try again shortly.",
                        "errorSource": "ADLEFY",
                        "retryable": true
                      },
                      "timestamp": "2026-12-29T21:00:36.657Z",
                      "statusCode": 503,
                      "path": "/api/v1/shopify/graphql"
                    }
                  }
                }
              }
            },
            "headers": {}
          }
        },
        "security": []
      }
    }
  }
}
```