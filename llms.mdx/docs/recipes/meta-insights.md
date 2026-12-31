# Meta insights (/docs/recipes/meta-insights)

Read spend and results for an active Meta ad account, by campaign, per day.

```bash
curl -G "https://api.adlyfy.dev/api/v1/meta/insights" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN" \
  --data-urlencode "adAccountId=act_1234567890" \
  --data-urlencode "level=campaign" \
  --data-urlencode "startDate=2026-03-01" \
  --data-urlencode "endDate=2026-03-30" \
  --data-urlencode "timeIncrement=1" \
  --data-urlencode "fields=campaign_name" \
  --data-urlencode "fields=spend" \
  --data-urlencode "fields=impressions" \
  --data-urlencode "fields=clicks"
```

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "date_start": "2026-03-01",
        "date_stop": "2026-03-01",
        "campaign_id": "120000000001",
        "campaign_name": "Lead Gen - March",
        "spend": "41.20",
        "impressions": "3200",
        "clicks": "140"
      }
    ],
    "paging": { "cursors": { "before": "MAZDZD", "after": "MjQZD" } }
  }
}
```

| Parameter | Use |
| --- | --- |
| `level` | `account`, `campaign`, `adset` or `ad` |
| `startDate`, `endDate` | Inclusive dates; or `datePreset`, such as `last_30d` |
| `timeIncrement` | `1` for one row per day |
| `breakdown` | Split rows, such as `age` or `gender`; repeat for several |
| `campaignId`, `adsetId`, `adId` | Limit to these objects; repeat for several |

Meta returns numbers as strings. Page through long results with the `after` cursor, as in [Pagination](/docs/pagination). All parameters are in the [API reference](/docs/api/meta-insights/MetaController_getInsights).