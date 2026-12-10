# QuintoAndar Scraper - Brazil Rent & Sale Property API

Extract QuintoAndar Brazil real estate listings for rent and sale: rent, total cost, IPTU, condominium fees, sale price, area, bedrooms, amenities, and optional detail enrichment.

**[Run it on Apify Store](https://apify.com/kamerozkan/quintoandar-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/quintoandar-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/quintoandar-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/quintoandar-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "locations": [
    "sao-paulo-sp-brasil"
  ],
  "listingType": "rent",
  "maxItems": 15,
  "includeDetails": false
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/quintoandar-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~quintoandar-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "id": "894110228",
    "url": "https://www.quintoandar.com.br/imovel/894110228",
    "listingType": "sale",
    "propertyType": "Apartamento",
    "city": "Rio de Janeiro",
    "neighbourhood": "Engenho Novo",
    "regionName": "Cachambi",
    "address": "Rua Baronesa do Engenho Novo",
    "rentBrl": 1490,
    "totalCostBrl": 2035,
    "iptuPlusCondominiumBrl": 487,
    "salePriceBrl": 235000,
    "pricePerSqmBrl": 4700,
    "areaSqm": 50,
    "bedrooms": 2,
    "bathrooms": 1,
    "suites": 0,
    "parkingSpaces": 1,
    "forRent": true,
    "forSale": true,
    "isFurnished": false,
    "isPrimaryMarket": false,
    "visitStatus": "ACCEPT_NEW",
    "amenities": [
      "QUARTOS_E_CORREDORES_COM_PORTAS_AMPLAS",
      "ARMARIOS_NOS_BANHEIROS",
      "COZINHA_AMERICANA",
      "BOX",
      "FOGAO_INCLUSO",
      "CHUVEIRO_A_GAS",
      "AREA_DE_SERVICO",
      "VENTILADOR_DE_TETO",
      "PODE_TER_ANIMAIS_DE_ESTIMACAO",
      "TANQUE",
      "APARTAMENTO_COBERTURA",
      "VARANDA",
      "RUA_SILENCIOSA",
      "SOL_DA_MANHA",
      "ARMARIOS_NA_COZINHA",
      "LUMINOSIDADE_NATURAL"
    ],
    "installations": [
      "SALAO_DE_FESTAS",
      "VAGA_DE_GARAGEM_ACESSIVEL",
      "AREA_VERDE",
      "CHURRASQUEIRA",
      "QUADRA_ESPORTIVA",
      "PISCINA",
      "PERTO_DE_METRO_OU_TREM",
      "SALAO_DE_JOGOS",
      "RAMPAS_DE_ACESSO",
      "BRINQUEDOTECA",
      "CORRIMAO",
      "PLAYGROUND",
      "PISO_TATIL"
    ],
    "coverImageUrl": "https://www.quintoandar.com.br/img/med/original894110228-263.3304872447357DSCF6777.JPG",
    "photoCount": 12,
    "queryLocation": "rio-de-janeiro-rj-brasil"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/quintoandar-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
