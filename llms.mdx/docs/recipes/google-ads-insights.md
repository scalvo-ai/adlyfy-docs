# Google Ads insights (/docs/recipes/google-ads-insights)

Read clicks, impressions and cost for an active Google Ads account.

## Structured query [#structured-query]

```bash
curl -G "https://api.adlyfy.dev/api/v1/google/insights" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  --data-urlencode "adAccountId=1234567890" \
  --data-urlencode "level=campaign" \
  --data-urlencode "fields=clicks" \
  --data-urlencode "fields=impressions" \
  --data-urlencode "fields=cost_micros" \
  --data-urlencode "startDate=2026-03-01" \
  --data-urlencode "endDate=2026-03-30" \
  --data-urlencode "convertMicros=true"
```

```json
{
  "success": true,
  "data": [
    {
      "campaign": { "id": "11111111", "name": "Search - Brand" },
      "metrics": { "impressions": "52000", "clicks": "3100", "costMicros": "420000000" }
    }
  ]
}
```

## GAQL [#gaql]

For anything the structured fields do not cover, send a Google Ads Query Language query in `raw_query`:

```bash
curl -G "https://api.adlyfy.dev/api/v1/google/insights" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  --data-urlencode "adAccountId=1234567890" \
  --data-urlencode "raw_query=SELECT campaign.id, campaign.name, metrics.clicks FROM campaign WHERE segments.date DURING LAST_30_DAYS"
```

The account ID is the customer ID without dashes. Google reports money in micros (millionths of the currency unit); `convertMicros=true` converts it. Results come back in one response, so keep the date range tight. All parameters are in the [API reference](/docs/api/google/GoogleController_getInsights).