// Run quintoandar-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "locations": [
    "sao-paulo-sp-brasil"
  ],
  "listingType": "rent",
  "maxItems": 15,
  "includeDetails": false
};
const run = await client.actor('kamerozkan/quintoandar-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
