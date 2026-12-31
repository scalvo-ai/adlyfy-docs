# TikTok insights (/docs/recipes/tiktok-insights)

Read daily spend and results for an active TikTok advertiser account.

```bash
curl -G "https://api.adlyfy.dev/api/v1/tiktok/insights" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  --data-urlencode "adAccountId=7000000000000000001" \
  --data-urlencode "level=campaign" \
  --data-urlencode "start_date=2026-03-01" \
  --data-urlencode "end_date=2026-03-30" \
  --data-urlencode "dimensions=stat_time_day" \
  --data-urlencode "metrics=spend" \
  --data-urlencode "metrics=impressions" \
  --data-urlencode "metrics=clicks" \
  --data-urlencode "metrics=conversion"
```

```json
{
  "success": true,
  "data": {
    "list": [
      {
        "dimensions": { "stat_time_day": "2026-03-01" },
        "metrics": { "spend": "250.00", "impressions": "40000", "clicks": "1200", "conversion": "35" }
      }
    ],
    "page_info": { "page": 1, "page_size": 10, "total_number": 1, "total_page": 1 }
  }
}
```

| Parameter | Use |
| --- | --- |
| `level` | `ADVERTISER`, `campaign`, `adgroup` or `ad` |
| `start_date`, `end_date` | Inclusive, `YYYY-MM-DD` |
| `dimensions` | How rows are grouped, such as `stat_time_day` or `campaign_id`; TikTok's grouping rules apply |
| `metrics` | What to measure, such as `spend`, `impressions`, `clicks`, `conversion` |

`adAccountId` is the TikTok advertiser ID. All parameters are in the [API reference](/docs/api/tiktok-insights/TiktokController_getInsights).