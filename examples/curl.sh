#!/usr/bin/env bash
# Run quintoandar-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~quintoandar-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"locations": ["sao-paulo-sp-brasil"], "listingType": "rent", "maxItems": 15, "includeDetails": false}'
