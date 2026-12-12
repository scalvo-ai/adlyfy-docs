# Pagination (/docs/pagination)

Adlyfy passes each platform's own paging through, so the style depends on the platform.

## Meta: cursors [#meta-cursors]

List endpoints take `limit` and `after`. The response carries cursors:

```json
{
  "success": true,
  "data": {
    "data": [ { "id": "120000000001", "name": "Lead Gen - March" } ],
    "paging": { "cursors": { "before": "MAZDZD", "after": "MjQZD" } }
  }
}
```

Send the `after` cursor back to get the next page. Stop when no `after` cursor is returned.

```bash
curl "https://api.adlyfy.dev/api/v1/meta/campaigns?adAccountId=act_1234567890&limit=50&after=MjQZD" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer ACCESS_TOKEN"
```

## TikTok: pages [#tiktok-pages]

Responses carry `page_info`:

```json
{ "page_info": { "page": 1, "page_size": 10, "total_number": 1, "total_page": 1 } }
```

Keep reading while `page` is below `total_page`.

## Google Ads: full results [#google-ads-full-results]

Insights and GAQL queries return every matching row in one response. Narrow the date range, the fields or the `level` to keep responses small. `GET /google/assets` takes a `page` number.