"""Run quintoandar-scraper on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'locations': ['sao-paulo-sp-brasil'],
 'listingType': 'rent',
 'maxItems': 15,
 'includeDetails': False}
run = client.actor("kamerozkan/quintoandar-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
