import React, { useState, useMemo, useEffect } from "react";
import {
  Wine,
  Search,
  Sparkles,
  ExternalLink,
  SlidersHorizontal,
  ArrowUpDown,
  Tag,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

const INITIAL_WINES = [
  {
    "id": "sa-1",
    "name": "Diemersdal Estate Sauvignon Blanc",
    "producer": "Diemersdal",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Durbanville",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.1,
    "vivinoCount": 4820,
    "platters": 4.0,
    "notes": "Crisp passionfruit, lime zest, gooseberry and wet-stone minerality.",
    "pairing": "Grilled snoek, West Coast mussels, goat's cheese salad",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 109.99,
        "singlePromoPrice": 89.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Diemersdal%20Sauvignon%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 109.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 82.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Diemersdal%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-2",
    "name": "Beyerskloof Pinotage",
    "producer": "Beyerskloof",
    "cultivar": "Pinotage",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 3.8,
    "vivinoCount": 6350,
    "platters": 3.5,
    "notes": "Dark plum, black cherry, cedar spice and smooth smoky tannins.",
    "pairing": "Boerewors off the braai, lambtjops, bobotie",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 134.0,
        "singlePromoPrice": 99.0,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R35",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Beyerskloof%20Pinotage"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 119.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 89.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Beyerskloof%20Pinotage&Dy=1"
      }
    ]
  },
  {
    "id": "sa-3",
    "name": "Fat Bastard The Golden Reserve",
    "producer": "Fat Bastard",
    "cultivar": "Cabernet / Shiraz",
    "type": "Red",
    "region": "Robertson",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.0,
    "vivinoCount": 2410,
    "platters": 3.5,
    "notes": "Plush ripe blackberry, dark mocha oak and velvety palate weight.",
    "pairing": "Ribeye steak, smoky beef ribs, mature cheddar",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 164.0,
        "singlePromoPrice": 129.0,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R35",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Fat%20Bastard%20Golden%20Reserve"
      }
    ]
  },
  {
    "id": "sa-4",
    "name": "Nederburg Baronne Cabernet Shiraz",
    "producer": "Nederburg",
    "cultivar": "Cabernet / Shiraz",
    "type": "Red",
    "region": "Paarl",
    "volumeMl": 750,
    "abv": 13.8,
    "vivino": 3.8,
    "vivinoCount": 4910,
    "platters": 3.5,
    "notes": "Juicy redcurrant, black pepper, clove spice and supple tannins.",
    "pairing": "rump sosaties, pizza, Sunday roast beef",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 99.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 75.0,
        "promoText": "2 for R150 (Save R50)",
        "promoRequiresMulti": true,
        "url": "https://www.checkers.co.za/search?q=Nederburg%20Baronne"
      }
    ]
  },
  {
    "id": "sa-5",
    "name": "Durbanville Hills Sauvignon Blanc",
    "producer": "Durbanville Hills",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Durbanville",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 3.8,
    "vivinoCount": 3890,
    "platters": 3.5,
    "notes": "Guava, green fig, winter melon and zesty Atlantic breeze acidity.",
    "pairing": "Calamari strips, sushi, chicken Caesar salad",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 99.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 66.67,
        "promoText": "3 for R200 (Save R100)",
        "promoRequiresMulti": true,
        "url": "https://www.checkers.co.za/search?q=Durbanville%20Hills%20Sauvignon%20Blanc"
      }
    ]
  },
  {
    "id": "sa-6",
    "name": "Krone Night Nectar Demi-Sec Cap Classique",
    "producer": "Krone (Twee Jonge Gezellen)",
    "cultivar": "Cap Classique",
    "type": "Sparkling",
    "region": "Tulbagh",
    "volumeMl": 750,
    "abv": 12.0,
    "vivino": 4.2,
    "vivinoCount": 2180,
    "platters": 4.0,
    "notes": "Baked yellow apple, honeycomb, toasted brioche and creamy fine mousse.",
    "pairing": "Spiced Thai curry, celebratory brunch, almond tart",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 229.99,
        "singlePromoPrice": 179.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R50",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Krone%20Night%20Nectar"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 229.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 172.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Krone%20Night%20Nectar&Dy=1"
      }
    ]
  },
  {
    "id": "sa-7",
    "name": "Graham Beck Brut Cap Classique",
    "producer": "Graham Beck",
    "cultivar": "Cap Classique",
    "type": "Sparkling",
    "region": "Robertson",
    "volumeMl": 750,
    "abv": 12.0,
    "vivino": 4.1,
    "vivinoCount": 7450,
    "platters": 4.0,
    "notes": "Fresh lime blossom, brioche crust, silver-green citrus and pinpoint bubbles.",
    "pairing": "Fresh oysters, smoked salmon blinis, celebratory toasts",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 234.99,
        "singlePromoPrice": 199.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R35",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Graham%20Beck%20Brut"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 239.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 179.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Graham%20Beck%20Brut&Dy=1"
      }
    ]
  },
  {
    "id": "sa-8",
    "name": "Rupert & Rothschild Classique",
    "producer": "Rupert & Rothschild",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.2,
    "vivinoCount": 9120,
    "platters": 4.0,
    "notes": "Cassis,raspberry leaf, pencil shavings, dark chocolate and seamless French oak.",
    "pairing": "Karoo rack of lamb, fillet steak, aged Gouda",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 264.99,
        "singlePromoPrice": 219.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R45",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Rupert%20Rothschild%20Classique"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 269.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 202.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Rupert%20Rothschild%20Classique&Dy=1"
      }
    ]
  },
  {
    "id": "sa-9",
    "name": "Kanonkop Kadette Cape Blend",
    "producer": "Kanonkop",
    "cultivar": "Cape Blend",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.0,
    "vivinoCount": 8300,
    "platters": 4.0,
    "notes": "Pinotage-led blend showing mulberry, espresso spice and chalky Simonsberg grip.",
    "pairing": "Venison potjie, T-bone on the coals, biltong platter",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 154.99,
        "singlePromoPrice": 134.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Kanonkop%20Kadette"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 159.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 119.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Kanonkop%20Kadette&Dy=1"
      }
    ]
  },
  {
    "id": "sa-10",
    "name": "Spier Signature Chenin Blanc",
    "producer": "Spier",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 3.8,
    "vivinoCount": 5210,
    "platters": 3.5,
    "notes": "White peach, crisp green apple, guava blossom and refreshing finish.",
    "pairing": "Cape Malay chicken curry, roast pork belly, summer salads",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 94.99,
        "singlePromoPrice": 79.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Spier%20Chenin%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 94.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 71.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Spier%20Chenin%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-11",
    "name": "Buitenverwachting Buiten Blanc",
    "producer": "Buitenverwachting",
    "cultivar": "White Blend",
    "type": "White",
    "region": "Constantia",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.0,
    "vivinoCount": 4420,
    "platters": 3.5,
    "notes": "Iconic Constantia Sauvignon-led blend with ripe gooseberry, green melon and lime.",
    "pairing": "Grilled kingklip, prawn pasta, asparagus tart",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 99.99,
        "singlePromoPrice": 84.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Buiten%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 104.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 78.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Buiten%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-12",
    "name": "De Wetshof Limestone Hill Chardonnay",
    "producer": "De Wetshof",
    "cultivar": "Chardonnay",
    "type": "White",
    "region": "Robertson",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.1,
    "vivinoCount": 5190,
    "platters": 4.0,
    "notes": "Unoaked limestone purity: grapefruit, white peach, hazelnut and creamy lees texture.",
    "pairing": "Butter-basted crayfish, roast chicken, creamy mushroom risotto",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 119.99,
        "singlePromoPrice": 109.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R10",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Limestone%20Hill%20Chardonnay"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 129.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 97.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Limestone%20Hill&Dy=1"
      }
    ]
  },
  {
    "id": "sa-13",
    "name": "The Wolftrap Red (Syrah Mourvedre Viognier)",
    "producer": "Boekenhoutskloof",
    "cultivar": "Rhone Blend",
    "type": "Red",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 3.8,
    "vivinoCount": 6120,
    "platters": 3.5,
    "notes": "Spiced black plum, violet perfume, cracked black pepper and supple warmth.",
    "pairing": "Skilpadjies, braaibroodjies, lamb sosaties",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 79.99,
        "singlePromoPrice": 64.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Wolftrap%20Red"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 84.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 63.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Wolftrap&Dy=1"
      }
    ]
  },
  {
    "id": "sa-14",
    "name": "Kleine Zalze Cellar Selection Chenin Blanc",
    "producer": "Kleine Zalze",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 3.9,
    "vivinoCount": 4780,
    "platters": 3.5,
    "notes": "Tropical yellow melon, ripe pear, flinty lees depth and vibrant citrus zip.",
    "pairing": "Peri-peri prawns, roast spatchcock chicken, Camembert",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 99.99,
        "singlePromoPrice": 84.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Kleine%20Zalze%20Chenin%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 99.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 89.99,
        "promoText": "Buy Any 2 Save 10% Kleine Zalze",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Kleine%20Zalze%20Chenin%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-15",
    "name": "Kleine Zalze Vineyard Selection Chenin Blanc",
    "producer": "Kleine Zalze",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.2,
    "vivinoCount": 2690,
    "platters": 4.5,
    "notes": "Old-vine bushvine concentration: apricot kernel, honeycomb, subtle French oak.",
    "pairing": "Pork belly crackling, Cape Malay bobotie, aged Gruyere",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 179.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 134.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Kleine%20Zalze%20Vineyard%20Selection&Dy=1"
      }
    ]
  },
  {
    "id": "sa-16",
    "name": "Odd Bins Bin 927 Reserve Cabernet Sauvignon",
    "producer": "Checkers Odd Bins",
    "cultivar": "Cabernet Sauvignon",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.1,
    "vivinoCount": 620,
    "platters": 4.0,
    "notes": "Limited parcel Stellenbosch Cab with blackcurrant leaf, graphite and firm oak.",
    "pairing": "Picanha rump on the coals, beef short-rib",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers Odd Bins",
        "regPrice": 129.99,
        "singlePromoPrice": 99.99,
        "multiBuyPrice": 89.99,
        "promoText": "Xtra Savings R99.99 | Buy 2 Save 20%",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Odd%20Bins%20Cabernet"
      }
    ]
  },
  {
    "id": "sa-17",
    "name": "Odd Bins Bin 415 Barrel Fermented Chenin Blanc",
    "producer": "Checkers Odd Bins",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Swartland",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.0,
    "vivinoCount": 440,
    "platters": 3.5,
    "notes": "Baked quince, toasted almond, citrus oil and textured Swartland salinity.",
    "pairing": "Roast herb chicken, creamy seafood potjie",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers Odd Bins",
        "regPrice": 94.99,
        "singlePromoPrice": 79.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Odd%20Bins%20Chenin%20Blanc"
      }
    ]
  },
  {
    "id": "sa-18",
    "name": "Odd Bins Bin 618 Cool Climate Sauvignon Blanc",
    "producer": "Checkers Odd Bins",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Elgin",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.0,
    "vivinoCount": 510,
    "platters": 3.5,
    "notes": "Crisp white asparagus, granadilla, lime pith and racy Elgin minerality.",
    "pairing": "Linefish on the braai, Thai green prawn salad",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers Odd Bins",
        "regPrice": 99.99,
        "singlePromoPrice": 84.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Odd%20Bins%20Sauvignon%20Blanc"
      }
    ]
  },
  {
    "id": "sa-19",
    "name": "Woolworths Signature Chenin Blanc (Ken Forrester)",
    "producer": "Woolworths x Ken Forrester",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.2,
    "vivinoCount": 890,
    "platters": 4.0,
    "notes": "Rich melon, honeycomb, baked apple and poised French oak spice.",
    "pairing": "Duck breast, roast turkey, spiced butternut risotto",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths Signature",
        "regPrice": 169.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 127.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Woolworths%20Signature%20Chenin%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-20",
    "name": "Woolworths Signature Chardonnay (Paul Cluver)",
    "producer": "Woolworths x Paul Cluver",
    "cultivar": "Chardonnay",
    "type": "White",
    "region": "Elgin",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.2,
    "vivinoCount": 740,
    "platters": 4.5,
    "notes": "Taut Elgin citrus blossom, toasted brioche, oatmeal and crystalline acidity.",
    "pairing": "Pan-seared salmon, roast guinea fowl, brie",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths Signature",
        "regPrice": 179.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 134.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Signature%20Chardonnay&Dy=1"
      }
    ]
  },
  {
    "id": "sa-21",
    "name": "Woolworths Signature Cabernet Sauvignon (Hartenberg)",
    "producer": "Woolworths x Hartenberg",
    "cultivar": "Cabernet Sauvignon",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.2,
    "vivinoCount": 680,
    "platters": 4.0,
    "notes": "Deep cassis, cigar box, crushed herbs and polished Bottelary tannins.",
    "pairing": "Dry-aged sirloin, Karoo lamb shank, mature cheddar",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths Signature",
        "regPrice": 209.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 157.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Signature%20Cabernet%20Sauvignon&Dy=1"
      }
    ]
  },
  {
    "id": "sa-22",
    "name": "Woolworths Cap Classique Brut (Villiera)",
    "producer": "Woolworths x Villiera",
    "cultivar": "Cap Classique",
    "type": "Sparkling",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 12.0,
    "vivino": 4.0,
    "vivinoCount": 950,
    "platters": 4.0,
    "notes": "Biscuity lees complexity, crisp green apple and lively persistent mousse.",
    "pairing": "Tempura prawns, oysters, celebratory canapes",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths Signature",
        "regPrice": 189.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 142.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Woolworths%20Cap%20Classique%20Brut&Dy=1"
      }
    ]
  },
  {
    "id": "sa-23",
    "name": "Pongracz Brut Cap Classique",
    "producer": "Pongracz",
    "cultivar": "Cap Classique",
    "type": "Sparkling",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 12.0,
    "vivino": 4.0,
    "vivinoCount": 4120,
    "platters": 4.0,
    "notes": "Classic Pinot Noir & Chardonnay blend with black fruit richness and baked bread.",
    "pairing": "Smoked trout, sushi platter, roast poultry",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 229.0,
        "singlePromoPrice": 174.0,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R55",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Pongracz%20Brut"
      }
    ]
  },
  {
    "id": "sa-24",
    "name": "La Gioiosa Brut Prosecco DOC",
    "producer": "La Gioiosa",
    "cultivar": "Prosecco",
    "type": "Sparkling",
    "region": "Treviso, Italy",
    "volumeMl": 750,
    "abv": 11.0,
    "vivino": 3.8,
    "vivinoCount": 14200,
    "platters": null,
    "notes": "White blossom, Williams pear, crisp golden apple and light refreshing fizz.",
    "pairing": "Aperitivo platters, prosciutto & melon, calamari",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 139.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=La%20Gioiosa%20Prosecco"
      }
    ]
  },
  {
    "id": "sa-25",
    "name": "Simonsig Kaapse Vonkel Brut",
    "producer": "Simonsig",
    "cultivar": "Cap Classique",
    "type": "Sparkling",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 12.0,
    "vivino": 4.0,
    "vivinoCount": 3680,
    "platters": 4.0,
    "notes": "South Africa's pioneering MCC: white peach, lemon brioche and red berry lift.",
    "pairing": "West Coast oysters, snoek pate, celebration feasts",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 219.99,
        "singlePromoPrice": 189.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Simonsig%20Kaapse%20Vonkel"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 224.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 168.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Simonsig%20Cap%20Classique&Dy=1"
      }
    ]
  },
  {
    "id": "sa-26",
    "name": "Boschendal Nicolas Red Blend",
    "producer": "Boschendal",
    "cultivar": "Bordeaux / Syrah Blend",
    "type": "Red",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.2,
    "vivinoCount": 3490,
    "platters": 4.5,
    "notes": "Layered mulberry, plum, spice-box and silky Shiraz-lifted Bordeaux structure.",
    "pairing": "Braised oxtail, lamb noisettes, aged Boerenkaas",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 229.99,
        "singlePromoPrice": 199.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Boschendal%20Nicolas"
      }
    ]
  },
  {
    "id": "sa-27",
    "name": "Boschendal 1685 Chenin Blanc",
    "producer": "Boschendal",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Coastal Region",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.0,
    "vivinoCount": 3910,
    "platters": 4.0,
    "notes": "Sun-ripened pear, tangerine, cinnamon-kissed lees and creamy mid-palate.",
    "pairing": "Mild korma curry, honey-glazed gammon, roast chicken",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 129.99,
        "singlePromoPrice": 109.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Boschendal%201685%20Chenin"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 134.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 101.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Boschendal%201685&Dy=1"
      }
    ]
  },
  {
    "id": "sa-28",
    "name": "Tokara Sauvignon Blanc",
    "producer": "Tokara",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Stellenbosch / Elgin",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.0,
    "vivinoCount": 3180,
    "platters": 4.0,
    "notes": "Cape gooseberry, lemongrass, passionfruit and crisp Helshoogte tension.",
    "pairing": "Fresh yellowtail on the coals, ceviche, feta salad",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 139.99,
        "singlePromoPrice": 119.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Tokara%20Sauvignon%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 144.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 108.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Tokara%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-29",
    "name": "Tokara Cabernet Sauvignon",
    "producer": "Tokara",
    "cultivar": "Cabernet Sauvignon",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.1,
    "vivinoCount": 4210,
    "platters": 4.0,
    "notes": "Dark cherry, cassis, dried origanum, cocoa nib and classic Simonsberg poise.",
    "pairing": "Flame-grilled ribeye, beef Wellington, venison",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 144.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R25",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Tokara%20Cabernet%20Sauvignon"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 174.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 131.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Tokara%20Cabernet&Dy=1"
      }
    ]
  },
  {
    "id": "sa-30",
    "name": "Paul Cluver Village Sauvignon Blanc",
    "producer": "Paul Cluver",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Elgin",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.1,
    "vivinoCount": 2120,
    "platters": 4.0,
    "notes": "Cool-climate blackcurrant bud, elderflower, granadilla and flinty finish.",
    "pairing": "Steamed mussels, herb-crusted hake, goat cheese",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 134.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 101.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Paul%20Cluver%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-31",
    "name": "Cederberg Sauvignon Blanc",
    "producer": "Cederberg",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Cederberg",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.2,
    "vivinoCount": 3890,
    "platters": 4.5,
    "notes": "High-altitude purity: green fig, white asparagus, gooseberry and electric zing.",
    "pairing": "Fresh sushi, grilled prawns, summer green salads",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 149.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Cederberg%20Sauvignon%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 169.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 127.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Cederberg%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-32",
    "name": "Meerlust Rubicon",
    "producer": "Meerlust",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.3,
    "vivinoCount": 14600,
    "platters": 4.5,
    "notes": "Benchmark Cape First Growth: violets, cassis, cedarwood, cigar box and regal structure.",
    "pairing": "Prime rib on the bone, venison loin, cellar-worthy occasions",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 579.99,
        "singlePromoPrice": 499.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R80",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Meerlust%20Rubicon"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 589.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 442.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Meerlust%20Rubicon&Dy=1"
      }
    ]
  },
  {
    "id": "sa-33",
    "name": "Meerlust Red",
    "producer": "Meerlust",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.0,
    "vivinoCount": 3980,
    "platters": 4.0,
    "notes": "Accessible estate Bordeaux blend with juicy dark plum, tobacco leaf and fine tannins.",
    "pairing": "Lamb chops, roast beef fillet, mushroom pasta",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 189.99,
        "singlePromoPrice": 164.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R25",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Meerlust%20Red"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 194.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 146.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Meerlust%20Red&Dy=1"
      }
    ]
  },
  {
    "id": "sa-34",
    "name": "Vilafonte Seriously Old Dirt",
    "producer": "Vilafonte",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Paarl",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.3,
    "vivinoCount": 4750,
    "platters": 4.5,
    "notes": "Silky black cherry, spiced mocha, dried fig and plush, seamless Paarl tannins.",
    "pairing": "Chateaubriand, slow-braised lamb shoulder, truffle dishes",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 349.99,
        "singlePromoPrice": 299.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R50",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Seriously%20Old%20Dirt"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 359.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 269.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Seriously%20Old%20Dirt&Dy=1"
      }
    ]
  },
  {
    "id": "sa-35",
    "name": "Spier Creative Block 5",
    "producer": "Spier",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Coastal Region",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.2,
    "vivinoCount": 4620,
    "platters": 4.5,
    "notes": "Five-varietal Bordeaux blend brimming with blackberry, fennel seed and dark cedar.",
    "pairing": "Springbok loin, beef osso buco, hard mature cheeses",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 229.99,
        "singlePromoPrice": 189.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R40",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Creative%20Block%205"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 239.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 179.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Creative%20Block%205&Dy=1"
      }
    ]
  },
  {
    "id": "sa-36",
    "name": "Nederburg Double Barrel Reserve",
    "producer": "Nederburg",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Paarl",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.0,
    "vivinoCount": 1950,
    "platters": 4.0,
    "notes": "Double-matured Bordeaux blend with dark berry compote, vanilla pod and supple oak.",
    "pairing": "Peppered rump steak, potjiekos, smoked brisket",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 159.99,
        "singlePromoPrice": 129.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Nederburg%20Double%20Barrel"
      }
    ]
  },
  {
    "id": "sa-37",
    "name": "Alto 1693 Red Blend",
    "producer": "Alto Estate",
    "cultivar": "Cabernet / Shiraz",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 4.1,
    "vivinoCount": 2840,
    "platters": 4.0,
    "notes": "Helderberg slopes richness: ripe plum, roasted spice, dark chocolate and velvet finish.",
    "pairing": "Braaied lamb ribs, beef bourguignon, biltong",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 139.99,
        "singlePromoPrice": 119.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Alto%201693"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 139.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 104.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Alto%201693&Dy=1"
      }
    ]
  },
  {
    "id": "sa-38",
    "name": "Raats Granite Blocks Cabernet Franc",
    "producer": "Raats Family Wines",
    "cultivar": "Cabernet Franc",
    "type": "Red",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.1,
    "vivinoCount": 1480,
    "platters": 4.0,
    "notes": "Perfumed red cherry, crushed graphite, fynbos herb and decomposed-granite freshness.",
    "pairing": "Roast duck, herb-crusted rack of lamb, charcuterie",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 194.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 146.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Raats%20Granite%20Blocks&Dy=1"
      }
    ]
  },
  {
    "id": "sa-39",
    "name": "Neil Ellis West Coast Sauvignon Blanc",
    "producer": "Neil Ellis",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Groenekloof",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.0,
    "vivinoCount": 2250,
    "platters": 4.0,
    "notes": "Atlantic-cooled nectarine, passionfruit, crushed sea-shell and tangy lime.",
    "pairing": "West Coast snoek, salt-and-pepper calamari, sushi",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 124.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 93.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Neil%20Ellis%20West%20Coast&Dy=1"
      }
    ]
  },
  {
    "id": "sa-40",
    "name": "La Motte Millennium",
    "producer": "La Motte",
    "cultivar": "Bordeaux Blend",
    "type": "Red",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 4.1,
    "vivinoCount": 5640,
    "platters": 4.0,
    "notes": "Merlot-Cabernet Franc elegance: dusty raspberry, mulberry, toffee oak and velvet grip.",
    "pairing": "Roast leg of lamb, ostrich fillet, mushroom ragu",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 139.99,
        "singlePromoPrice": 119.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=La%20Motte%20Millennium"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 144.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 108.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=La%20Motte%20Millennium&Dy=1"
      }
    ]
  },
  {
    "id": "sa-41",
    "name": "Babylonstoren Mourvedre Rose",
    "producer": "Babylonstoren",
    "cultivar": "Rose",
    "type": "Ros\u00e9",
    "region": "Simonsberg-Paarl",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.2,
    "vivinoCount": 3380,
    "platters": 4.0,
    "notes": "Pale salmon Provence style with wild strawberry, watermelon rind and dry mineral snap.",
    "pairing": "Salmon sashimi, charcuterie board, poolside salads",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 154.99,
        "singlePromoPrice": 139.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Babylonstoren%20Rose"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 159.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 119.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Babylonstoren%20Rose&Dy=1"
      }
    ]
  },
  {
    "id": "sa-42",
    "name": "Delaire Graff Cabernet Franc Rose",
    "producer": "Delaire Graff",
    "cultivar": "Rose",
    "type": "Ros\u00e9",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.1,
    "vivinoCount": 2190,
    "platters": 4.0,
    "notes": "Crisp redcurrant, pomegranate, subtle cassis leaf and bone-dry finish.",
    "pairing": "Seared tuna tataki, grilled halloumi, summer mezze",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 149.99,
        "singlePromoPrice": 129.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Delaire%20Graff%20Rose"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 154.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 116.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Delaire%20Graff%20Rose&Dy=1"
      }
    ]
  },
  {
    "id": "sa-43",
    "name": "Pierre Jourdan Tranquille Blush",
    "producer": "Haute Cabriere",
    "cultivar": "Pinot Noir / Chardonnay",
    "type": "Ros\u00e9",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 11.5,
    "vivino": 4.0,
    "vivinoCount": 4510,
    "platters": 3.5,
    "notes": "Feather-light alcohol with delicate wild berry, rosewater and crisp citrus.",
    "pairing": "Sunday picnics, smoked chicken salad, antipasti",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 109.99,
        "singlePromoPrice": 89.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Pierre%20Jourdan%20Tranquille"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 114.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 86.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Pierre%20Jourdan%20Tranquille&Dy=1"
      }
    ]
  },
  {
    "id": "sa-44",
    "name": "Leeuwenkuil Family Reserve Dry Rose",
    "producer": "Leeuwenkuil",
    "cultivar": "Rose",
    "type": "Ros\u00e9",
    "region": "Swartland",
    "volumeMl": 750,
    "abv": 12.5,
    "vivino": 3.8,
    "vivinoCount": 980,
    "platters": 3.5,
    "notes": "Dry Grenache-Syrah blush showing cranberry, pink grapefruit and clean herbal snap.",
    "pairing": "Grilled prawns, Greek salad, wood-fired Margherita pizza",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 79.99,
        "singlePromoPrice": 69.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R10",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Leeuwenkuil%20Rose"
      }
    ]
  },
  {
    "id": "sa-45",
    "name": "Woolworths House Sauvignon Blanc",
    "producer": "Woolworths Wines",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Western Cape",
    "volumeMl": 750,
    "abv": 12.5,
    "vivino": 3.7,
    "vivinoCount": 620,
    "platters": 3.0,
    "notes": "Zesty everyday white with cut grass, green apple and clean lemon finish.",
    "pairing": "Fish & chips, weekday chicken stir-fry, green salads",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths House",
        "regPrice": 69.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 52.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=House%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-46",
    "name": "Woolworths House Cabernet Sauvignon Merlot",
    "producer": "Woolworths Wines",
    "cultivar": "Cabernet / Merlot",
    "type": "Red",
    "region": "Western Cape",
    "volumeMl": 750,
    "abv": 13.5,
    "vivino": 3.7,
    "vivinoCount": 540,
    "platters": 3.0,
    "notes": "Soft plum, juicy red berries and approachable light oak for midweek pouring.",
    "pairing": "Spaghetti bolognese, homemade burgers, boerewors rolls",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths House",
        "regPrice": 69.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 52.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=House%20Cabernet%20Merlot&Dy=1"
      }
    ]
  },
  {
    "id": "sa-47",
    "name": "Simonsig Chenin Blanc Pinotage",
    "producer": "Simonsig / WCellar",
    "cultivar": "Chenin Blanc",
    "type": "White",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 3.8,
    "vivinoCount": 490,
    "platters": 3.5,
    "notes": "Bright tropical Chenin lifted by white-pressed Pinotage strawberry aromatics.",
    "pairing": "Roast pork loin, prawn tacos, mild Thai curries",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 99.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 74.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Simonsig%20Chenin%20Blanc%20Pinotage&Dy=1"
      }
    ]
  },
  {
    "id": "sa-48",
    "name": "Darling Cellars Black Granite Shiraz",
    "producer": "Darling Cellars",
    "cultivar": "Shiraz / Syrah",
    "type": "Red",
    "region": "Darling",
    "volumeMl": 750,
    "abv": 14.0,
    "vivino": 3.9,
    "vivinoCount": 780,
    "platters": 3.5,
    "notes": "Dryland bushvine Shiraz with smoky blackberry, white pepper and savoury depth.",
    "pairing": "Pepper-crusted ostrich steak, braaied lamb chops",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 154.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 116.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Darling%20Cellars%20Black%20Granite&Dy=1"
      }
    ]
  },
  {
    "id": "sa-49",
    "name": "Ghost Corner Sauvignon Blanc",
    "producer": "Ghost Corner (Cederberg)",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Elim",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.3,
    "vivinoCount": 2640,
    "platters": 4.5,
    "notes": "Wind-swept Cape Agulhas icon: kelp salinity, blackcurrant leaf, fig and razor-sharp focus.",
    "pairing": "Fresh West Coast crayfish, oysters, sashimi",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 319.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 239.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Ghost%20Corner%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-50",
    "name": "Iona Elgin Highlands Sauvignon Blanc",
    "producer": "Iona",
    "cultivar": "Sauvignon Blanc",
    "type": "White",
    "region": "Elgin",
    "volumeMl": 750,
    "abv": 13.0,
    "vivino": 4.2,
    "vivinoCount": 3740,
    "platters": 4.5,
    "notes": "Pure white grapefruit, kiwi, elderflower and subtle splash of Semillon creaminess.",
    "pairing": "Pan-fried trout, asparagus risotto, goat cheese bruschetta",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 184.99,
        "singlePromoPrice": 159.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R25",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Iona%20Sauvignon%20Blanc"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 189.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 142.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Iona%20Sauvignon%20Blanc&Dy=1"
      }
    ]
  },
  {
    "id": "sa-51",
    "name": "Robertson Winery Dry Red 3L Box",
    "producer": "Robertson Winery",
    "cultivar": "Cabernet / Shiraz",
    "type": "Boxed",
    "region": "Robertson",
    "volumeMl": 3000,
    "abv": 13.0,
    "vivino": 3.6,
    "vivinoCount": 1420,
    "platters": 3.0,
    "notes": "Smooth, fruit-forward crowd-pleaser packed with ripe plum and soft berry spice (equals 4 bottles).",
    "pairing": "Big family braais, potjiekos, burgers",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 139.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Robertson%203L"
      }
    ]
  },
  {
    "id": "sa-52",
    "name": "Robertson Winery Sauvignon Blanc 3L Box",
    "producer": "Robertson Winery",
    "cultivar": "Sauvignon Blanc",
    "type": "Boxed",
    "region": "Robertson",
    "volumeMl": 3000,
    "abv": 12.5,
    "vivino": 3.7,
    "vivinoCount": 1690,
    "platters": 3.0,
    "notes": "Crisp tropical melon, green apple and refreshing dry finish on tap in the fridge (4 bottles).",
    "pairing": "Poolside lunches, fish braai, summer salads",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 139.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Robertson%20Sauvignon%20Blanc%203L"
      }
    ]
  },
  {
    "id": "sa-53",
    "name": "Two Oceans Sauvignon Blanc 3L Box",
    "producer": "Two Oceans",
    "cultivar": "Sauvignon Blanc",
    "type": "Boxed",
    "region": "Western Cape",
    "volumeMl": 3000,
    "abv": 12.5,
    "vivino": 3.7,
    "vivinoCount": 2150,
    "platters": 3.0,
    "notes": "Bright passionfruit, green fig and zesty lime freshness in a 4-bottle stay-fresh cask.",
    "pairing": "Grilled hake, chicken sosaties, picnic platters",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 189.99,
        "singlePromoPrice": 159.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Two%20Oceans%203L"
      }
    ]
  },
  {
    "id": "sa-54",
    "name": "KWV Classic Collection Sauvignon Blanc 2L Box",
    "producer": "KWV",
    "cultivar": "Sauvignon Blanc",
    "type": "Boxed",
    "region": "Western Cape",
    "volumeMl": 2000,
    "abv": 13.0,
    "vivino": 3.8,
    "vivinoCount": 890,
    "platters": 3.5,
    "notes": "Estate-grade KWV Classic Sauvignon packed in a sleek 2L (2.67-bottle) fridge box.",
    "pairing": "Seafood pasta, grilled chicken salad, feta & olives",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 169.99,
        "singlePromoPrice": 149.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=KWV%20Classic%202L"
      }
    ]
  },
  {
    "id": "sa-55",
    "name": "Drostdy-Hof Claret Select 5L Box",
    "producer": "Drostdy-Hof",
    "cultivar": "Red Blend",
    "type": "Boxed",
    "region": "Western Cape",
    "volumeMl": 5000,
    "abv": 13.0,
    "vivino": 3.5,
    "vivinoCount": 940,
    "platters": 3.0,
    "notes": "Medium-bodied ruby red berry blend in an ultra-economical 5L (6.67-bottle) party cask.",
    "pairing": "Large crowd braais, beef stew, pizza nights",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 229.99,
        "singlePromoPrice": 199.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Drostdy%20Hof%205L"
      }
    ]
  },
  {
    "id": "sa-56",
    "name": "Du Toitskloof Sauvignon Blanc 3L Box",
    "producer": "Du Toitskloof",
    "cultivar": "Sauvignon Blanc",
    "type": "Boxed",
    "region": "Breedekloof",
    "volumeMl": 3000,
    "abv": 13.0,
    "vivino": 3.8,
    "vivinoCount": 760,
    "platters": 3.5,
    "notes": "Punchy tropical guava, cut grass and crisp acidity\u2014one of SA's highest-rated boxed whites.",
    "pairing": "Snoek on the coals, prawn curry, summer salads",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 199.99,
        "singlePromoPrice": 169.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R30",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Du%20Toitskloof%203L"
      }
    ]
  },
  {
    "id": "sa-57",
    "name": "Woolworths Dry Red Blend 3L Box",
    "producer": "Woolworths Wines",
    "cultivar": "Cabernet / Shiraz",
    "type": "Boxed",
    "region": "Western Cape",
    "volumeMl": 3000,
    "abv": 13.5,
    "vivino": 3.7,
    "vivinoCount": 510,
    "platters": 3.0,
    "notes": "Clean, vegan-friendly dark berry & spice house red in a 3L fridge-door cask.",
    "pairing": "Midweek pasta, lamb chops, cheddar platters",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths House",
        "regPrice": 199.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 149.99,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=3L%20Box%20Wine&Dy=1"
      }
    ]
  },
  {
    "id": "sa-58",
    "name": "Woolworths Crisp Dry White 3L Box",
    "producer": "Woolworths Wines",
    "cultivar": "Chenin / Sauvignon",
    "type": "Boxed",
    "region": "Western Cape",
    "volumeMl": 3000,
    "abv": 12.5,
    "vivino": 3.7,
    "vivinoCount": 590,
    "platters": 3.0,
    "notes": "Zesty Chenin-Sauvignon blend bursting with white peach and lime peel (4-bottle equivalent).",
    "pairing": "Roast chicken, grilled calamari, mezze",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths House",
        "regPrice": 194.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 146.24,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Dry%20White%203L&Dy=1"
      }
    ]
  },
  {
    "id": "sa-59",
    "name": "Lautus De-Alcoholised Savvy White",
    "producer": "Lautus",
    "cultivar": "Sauvignon Blanc",
    "type": "De-alcoholised",
    "region": "Stellenbosch",
    "volumeMl": 750,
    "abv": 0.3,
    "vivino": 3.8,
    "vivinoCount": 680,
    "platters": 3.5,
    "notes": "Crafted by winemaker Reg Holder: genuine lime blossom, passionfruit and dry wine-like acidity (<0.5% ABV).",
    "pairing": "Fresh sushi, grilled linefish, weekday lunches",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 119.99,
        "singlePromoPrice": 99.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Lautus"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 124.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 93.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Lautus&Dy=1"
      }
    ]
  },
  {
    "id": "sa-60",
    "name": "Lautus De-Alcoholised Sparkling",
    "producer": "Lautus",
    "cultivar": "Sparkling White",
    "type": "De-alcoholised",
    "region": "Western Cape",
    "volumeMl": 750,
    "abv": 0.3,
    "vivino": 3.9,
    "vivinoCount": 590,
    "platters": 3.5,
    "notes": "Crisp green apple, pear blossom and delicate fine mousse without the alcohol.",
    "pairing": "Baby showers, Sunday brunch, oysters",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 139.99,
        "singlePromoPrice": 119.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R20",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Lautus%20Sparkling"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 144.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 108.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Lautus%20Sparkling&Dy=1"
      }
    ]
  },
  {
    "id": "sa-61",
    "name": "Lautus De-Alcoholised Savvy Red",
    "producer": "Lautus",
    "cultivar": "Shiraz / Pinotage",
    "type": "De-alcoholised",
    "region": "Paarl",
    "volumeMl": 750,
    "abv": 0.3,
    "vivino": 3.6,
    "vivinoCount": 410,
    "platters": 3.0,
    "notes": "Red plum, rooibos tea leaf, gentle oak tannin and savoury dry finish (<0.5% ABV).",
    "pairing": "Roast lamb, mushroom burgers, charcuterie",
    "stores": [
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 124.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 93.74,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Lautus%20Red&Dy=1"
      }
    ]
  },
  {
    "id": "sa-62",
    "name": "Leopard's Leap Natura De-Alcoholised Classic White",
    "producer": "Leopard's Leap",
    "cultivar": "Chenin / Muscat",
    "type": "De-alcoholised",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 0.4,
    "vivino": 3.7,
    "vivinoCount": 720,
    "platters": 3.0,
    "notes": "Lively tropical fruit, white blossom and crisp low-calorie finish.",
    "pairing": "Chicken salad, light pasta, summer picnics",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 84.99,
        "singlePromoPrice": 69.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Leopards%20Leap%20Natura"
      },
      {
        "store": "Woolworths",
        "line": "Woolworths WCellar",
        "regPrice": 89.99,
        "singlePromoPrice": null,
        "multiBuyPrice": 67.49,
        "promoText": "Buy Any 2 Save 25%",
        "promoRequiresMulti": true,
        "url": "https://www.woolworths.co.za/cat?Ntt=Natura&Dy=1"
      }
    ]
  },
  {
    "id": "sa-63",
    "name": "Leopard's Leap Natura De-Alcoholised Classic Red",
    "producer": "Leopard's Leap",
    "cultivar": "Cinsault / Shiraz",
    "type": "De-alcoholised",
    "region": "Franschhoek",
    "volumeMl": 750,
    "abv": 0.4,
    "vivino": 3.6,
    "vivinoCount": 530,
    "platters": 3.0,
    "notes": "Sweet red berries, subtle spice and light refreshing structure served slightly chilled.",
    "pairing": "Wood-fired pizza, sosaties, tomato pasta",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 84.99,
        "singlePromoPrice": 69.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Leopards%20Leap%20Natura%20Red"
      }
    ]
  },
  {
    "id": "sa-64",
    "name": "Van Loveren Almost Zero Radiant Red",
    "producer": "Van Loveren",
    "cultivar": "Red Blend",
    "type": "De-alcoholised",
    "region": "Robertson",
    "volumeMl": 750,
    "abv": 0.4,
    "vivino": 3.5,
    "vivinoCount": 460,
    "platters": 3.0,
    "notes": "Juicy mulberry and ripe cherry flavours with minimal calories and <0.5% ABV.",
    "pairing": "Midweek braai, burgers, roast chicken",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 79.99,
        "singlePromoPrice": 64.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=Van%20Loveren%20Almost%20Zero"
      }
    ]
  },
  {
    "id": "sa-65",
    "name": "Norah's Vale De-Alcoholised Sparkling Rose",
    "producer": "Norah's Vale",
    "cultivar": "Sparkling Rose",
    "type": "De-alcoholised",
    "region": "Robertson",
    "volumeMl": 750,
    "abv": 0.2,
    "vivino": 3.8,
    "vivinoCount": 340,
    "platters": 3.0,
    "notes": "Delicate wild strawberry, rose petal and lively dry bubbles for alcohol-free toasts.",
    "pairing": "Berry pavlova, smoked salmon canapes, high tea",
    "stores": [
      {
        "store": "Checkers",
        "line": "Checkers LiquorShop",
        "regPrice": 99.99,
        "singlePromoPrice": 84.99,
        "multiBuyPrice": null,
        "promoText": "Xtra Savings Save R15",
        "promoRequiresMulti": false,
        "url": "https://www.checkers.co.za/search?q=De-Alcoholised%20Sparkling%20Rose"
      }
    ]
  }
];

const TYPE_META = {
  Red: { color: "#be123c", bg: "bg-rose-50", text: "text-rose-800", border: "border-rose-200" },
  White: { color: "#d97706", bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200" },
  "Rosé": { color: "#ec4899", bg: "bg-pink-50", text: "text-pink-800", border: "border-pink-200" },
  Sparkling: { color: "#0284c7", bg: "bg-sky-50", text: "text-sky-800", border: "border-sky-200" },
  Boxed: { color: "#7c3aed", bg: "bg-violet-50", text: "text-violet-800", border: "border-violet-200" },
  "De-alcoholised": { color: "#059669", bg: "bg-emerald-50", text: "text-emerald-800", border: "border-emerald-200" },
};

const WINE_TYPES = ["All", "Red", "White", "Rosé", "Sparkling", "Boxed", "De-alcoholised"];

function formatZar(val) {
  if (val == null || Number.isNaN(val)) return "—";
  return `R${val.toFixed(2)}`;
}

function computeCombinedScore(vivino, platters) {
  const vivino100 = Math.min(99, Math.max(68, 52 + (vivino - 2.5) * 18.5));
  if (platters && platters > 0) {
    const platters100 = Math.min(98, Math.max(72, 60 + platters * 7.6));
    return Math.round((vivino100 * 0.62 + platters100 * 0.38) * 10) / 10;
  }
  return Math.round(vivino100 * 10) / 10;
}

/**
 * Ordinary Least Squares (OLS) logarithmic regression: y = alpha + beta * ln(price)
 * Guarantees the trendline passes directly through the average of the scatter plot
 * (sum of vertical residuals = 0).
 */
function fitLogRegression(items, getPrice, getY, minStd = 0.8) {
  if (!items || items.length === 0) {
    return {
      alpha: 75,
      beta: 0,
      stdResidual: minStd,
      predict: () => 75,
    };
  }
  if (items.length === 1) {
    const onlyY = getY(items[0]);
    return {
      alpha: onlyY,
      beta: 0,
      stdResidual: minStd,
      predict: () => onlyY,
    };
  }

  const xs = items.map((item) => Math.log(Math.max(15, getPrice(item))));
  const ys = items.map((item) => getY(item));
  const n = items.length;

  const meanX = xs.reduce((acc, v) => acc + v, 0) / n;
  const meanY = ys.reduce((acc, v) => acc + v, 0) / n;

  let covXY = 0;
  let varX = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    covXY += dx * (ys[i] - meanY);
    varX += dx * dx;
  }

  const beta = varX > 1e-6 ? covXY / varX : 0;
  const alpha = meanY - beta * meanX;
  const predict = (price) => alpha + beta * Math.log(Math.max(15, price));

  let sumSqErr = 0;
  for (let i = 0; i < n; i++) {
    const err = ys[i] - (alpha + beta * xs[i]);
    sumSqErr += err * err;
  }
  const stdResidual = Math.max(minStd, Math.sqrt(sumSqErr / n));

  return { alpha, beta, stdResidual, predict };
}

function evaluateStoreOffer(storeObj, applyPromos, allowMultiBuy) {
  let activePrice = storeObj.regPrice;
  let activePromo = null;
  let isDiscounted = false;

  if (applyPromos) {
    const candidates = [{ price: storeObj.regPrice, label: null }];
    if (storeObj.singlePromoPrice && storeObj.singlePromoPrice < storeObj.regPrice) {
      candidates.push({ price: storeObj.singlePromoPrice, label: storeObj.promoText || "Promo" });
    }
    if (allowMultiBuy && storeObj.multiBuyPrice && storeObj.multiBuyPrice < storeObj.regPrice) {
      candidates.push({ price: storeObj.multiBuyPrice, label: storeObj.promoText || "Multi-Buy" });
    }
    candidates.sort((a, b) => a.price - b.price);
    activePrice = candidates[0].price;
    activePromo = candidates[0].label;
    isDiscounted = activePrice < storeObj.regPrice - 0.01;
  }

  return {
    ...storeObj,
    activePrice,
    activePromo,
    isDiscounted,
  };
}

function getBfbBadgeClasses(bfb) {
  if (bfb >= 60) return "bg-emerald-50 text-emerald-800 border-emerald-200";
  if (bfb >= 45) return "bg-stone-100 text-stone-700 border-stone-200";
  return "bg-rose-50 text-rose-800 border-rose-200";
}

export default function App() {
  const [rawWines, setRawWines] = useState(INITIAL_WINES);
  const [lastUpdated, setLastUpdated] = useState("29 Nov 2026");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [storeFilter, setStoreFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(600);
  const [minScore, setMinScore] = useState(70);

  const [applyPromos, setApplyPromos] = useState(true);
  const [allowMultiBuy, setAllowMultiBuy] = useState(true);
  const [normalizeBoxed, setNormalizeBoxed] = useState(true);
  const [under250Focus, setUnder250Focus] = useState(false);
  const [yMetric, setYMetric] = useState("combined");
  const [sortBy, setSortBy] = useState("bangForBuck");
  const [sortDir, setSortDir] = useState("desc");

  const [selectedWineId, setSelectedWineId] = useState("sa-1");
  const [hoveredWineId, setHoveredWineId] = useState(null);

  useEffect(() => {
    fetch(`./wines.json?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.wines) && data.wines.length > 0) {
          setRawWines(data.wines);
          setSelectedWineId(data.wines[0].id);
          if (data.updatedAt) {
            const dt = new Date(data.updatedAt);
            if (!Number.isNaN(dt.getTime())) {
              setLastUpdated(
                dt.toLocaleDateString("en-ZA", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              );
            }
          }
        }
      })
      .catch(() => {});
  }, []);

  // Step 1: Compute active prices and base quality scores
  const baseWines = useMemo(() => {
    return rawWines.map((wine) => {
      const storeOptions = wine.stores.map((s) =>
        evaluateStoreOffer(s, applyPromos, allowMultiBuy)
      );

      const filteredStoreOptions =
        storeFilter === "All"
          ? storeOptions
          : storeOptions.filter((s) => s.store === storeFilter);

      const pool = filteredStoreOptions.length > 0 ? filteredStoreOptions : storeOptions;
      const sortedPool = [...pool].sort((a, b) => a.activePrice - b.activePrice);
      const bestOption = sortedPool[0];

      const bottlesEq = wine.volumeMl / 750;
      const effectivePlotPrice =
        normalizeBoxed && wine.volumeMl !== 750
          ? Math.round((bestOption.activePrice / bottlesEq) * 100) / 100
          : bestOption.activePrice;

      const combinedScore = computeCombinedScore(wine.vivino, wine.platters);

      return {
        ...wine,
        storeOptions,
        bestOption,
        bestRegPrice: bestOption.regPrice,
        effectivePlotPrice,
        bottlesEq,
        combinedScore,
        hasCheckers: wine.stores.some((s) => s.store === "Checkers"),
        hasWoolworths: wine.stores.some((s) => s.store === "Woolworths"),
      };
    });
  }, [rawWines, applyPromos, allowMultiBuy, normalizeBoxed, storeFilter]);

  // Step 2: Filter cohort by Store, Style, Price cap, and Score floor (excluding text search so typing a wine name doesn't alter its score)
  const scatterCohort = useMemo(() => {
    const effectiveCap = under250Focus ? Math.min(maxPrice, 250) : maxPrice;
    const subset = baseWines.filter((w) => {
      if (selectedType !== "All" && w.type !== selectedType) return false;
      if (storeFilter === "Checkers" && !w.hasCheckers) return false;
      if (storeFilter === "Woolworths" && !w.hasWoolworths) return false;
      if (w.effectivePlotPrice > effectiveCap) return false;
      if (w.combinedScore < minScore) return false;
      return true;
    });
    return subset.length >= 3 ? subset : baseWines;
  }, [baseWines, selectedType, storeFilter, maxPrice, under250Focus, minScore]);

  // Step 3: Fit dynamic OLS logarithmic trendlines through the scatter plot average
  const combinedTrendModel = useMemo(() => {
    return fitLogRegression(
      scatterCohort,
      (w) => w.effectivePlotPrice,
      (w) => w.combinedScore,
      0.9
    );
  }, [scatterCohort]);

  const vivinoTrendModel = useMemo(() => {
    return fitLogRegression(
      scatterCohort,
      (w) => w.effectivePlotPrice,
      (w) => w.vivino,
      0.08
    );
  }, [scatterCohort]);

  // Step 4: Calculate Bang-for-Buck directly from each wine's vertical residual vs. the fitted average trendline (50.0 = exact trendline average)
  const enrichedWines = useMemo(() => {
    return baseWines.map((w) => {
      const expectedCombined = combinedTrendModel.predict(w.effectivePlotPrice);
      const scoreDelta = Math.round((w.combinedScore - expectedCombined) * 10) / 10;
      const zScore = (w.combinedScore - expectedCombined) / combinedTrendModel.stdResidual;
      const bangForBuck =
        Math.round(Math.max(5, Math.min(99, 50 + zScore * 22)) * 10) / 10;

      return {
        ...w,
        expectedCombined: Math.round(expectedCombined * 10) / 10,
        scoreDelta,
        bangForBuck,
      };
    });
  }, [baseWines, combinedTrendModel]);

  // Step 5: Apply text search and user sorting
  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const effectiveCap = under250Focus ? Math.min(maxPrice, 250) : maxPrice;

    return enrichedWines
      .filter((w) => {
        if (selectedType !== "All" && w.type !== selectedType) return false;
        if (storeFilter === "Checkers" && !w.hasCheckers) return false;
        if (storeFilter === "Woolworths" && !w.hasWoolworths) return false;
        if (w.effectivePlotPrice > effectiveCap) return false;
        if (w.combinedScore < minScore) return false;
        if (q) {
          const hay = `${w.name} ${w.producer} ${w.cultivar} ${w.region} ${w.type}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        let av = a[sortBy];
        let bv = b[sortBy];
        if (sortBy === "price") {
          av = a.effectivePlotPrice;
          bv = b.effectivePlotPrice;
        } else if (sortBy === "name") {
          return sortDir === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
        }
        return sortDir === "asc" ? av - bv : bv - av;
      });
  }, [enrichedWines, selectedType, storeFilter, maxPrice, under250Focus, minScore, searchQuery, sortBy, sortDir]);

  const activeWine = useMemo(() => {
    return (
      filteredWines.find((w) => w.id === selectedWineId) ||
      enrichedWines.find((w) => w.id === selectedWineId) ||
      filteredWines[0] ||
      enrichedWines[0]
    );
  }, [filteredWines, enrichedWines, selectedWineId]);

  const topGems = useMemo(() => {
    return [...filteredWines].sort((a, b) => b.bangForBuck - a.bangForBuck).slice(0, 3);
  }, [filteredWines]);

  const aboveBelowStats = useMemo(() => {
    const above = filteredWines.filter((w) => w.scoreDelta >= 0).length;
    return { above, below: filteredWines.length - above };
  }, [filteredWines]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortDir(field === "price" ? "asc" : "desc");
    }
  };

  // SVG Scatter Chart Geometry
  const svgWidth = 760;
  const svgHeight = 430;
  const pad = { top: 26, right: 28, bottom: 48, left: 56 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const xMax = useMemo(() => {
    if (under250Focus) return 260;
    const highest = filteredWines.reduce((m, w) => Math.max(m, w.effectivePlotPrice), 180);
    return Math.min(650, Math.ceil((highest + 25) / 50) * 50);
  }, [filteredWines, under250Focus]);

  const xMin = 25;

  const yBounds = useMemo(() => {
    if (yMetric === "vivino") return { min: 3.3, max: 4.5, label: "Vivino Crowd Rating (★)" };
    if (yMetric === "bangForBuck") return { min: 5, max: 98, label: "Bang-for-Buck Score (50 = Average)" };
    return { min: 73, max: 94, label: "Combined Score (Vivino + Platter's)" };
  }, [yMetric]);

  const toX = (price) => {
    const clamped = Math.max(xMin, Math.min(xMax, price));
    return pad.left + ((clamped - xMin) / (xMax - xMin)) * plotW;
  };

  const toY = (val) => {
    const clamped = Math.max(yBounds.min, Math.min(yBounds.max, val));
    return pad.top + plotH - ((clamped - yBounds.min) / (yBounds.max - yBounds.min)) * plotH;
  };

  const getYValue = (w) => {
    if (yMetric === "vivino") return w.vivino;
    if (yMetric === "bangForBuck") return w.bangForBuck;
    return w.combinedScore;
  };

  const getTrendYAtPrice = (price) => {
    if (yMetric === "vivino") return vivinoTrendModel.predict(price);
    if (yMetric === "bangForBuck") return 50;
    return combinedTrendModel.predict(price);
  };

  const curvePath = useMemo(() => {
    const pts = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const p = xMin + ((xMax - xMin) * i) / steps;
      const s = getTrendYAtPrice(p);
      pts.push(`${i === 0 ? "M" : "L"} ${toX(p).toFixed(1)} ${toY(s).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [xMin, xMax, yMetric, combinedTrendModel, vivinoTrendModel]);

  const xTicks = useMemo(() => {
    const step = xMax <= 260 ? 40 : 100;
    const arr = [];
    for (let v = step; v <= xMax; v += step) arr.push(v);
    return arr;
  }, [xMax]);

  const yTicks = useMemo(() => {
    if (yMetric === "vivino") return [3.4, 3.6, 3.8, 4.0, 4.2, 4.4];
    if (yMetric === "bangForBuck") return [15, 30, 50, 70, 85];
    return [75, 79, 83, 87, 91];
  }, [yMetric]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-900 text-white flex items-center justify-center shadow-sm">
              <Wine className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-stone-900">
                  SA Wine Explorer
                </h1>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-200">
                  Checkers &amp; Woolworths
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Unified Price vs. Score value map • Dynamic OLS Average Trendline (50 = Market Avg)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
              <RefreshCw className="w-3.5 h-3.5" />
              Prices: {lastUpdated}
            </span>
            <button
              type="button"
              onClick={() => setApplyPromos((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition ${
                applyPromos
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-white border-stone-200 text-stone-600"
              }`}
            >
              Promos &amp; Xtra Savings: {applyPromos ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setAllowMultiBuy((v) => !v)}
              disabled={!applyPromos}
              className={`px-3 py-1.5 rounded-lg border font-medium transition ${
                applyPromos && allowMultiBuy
                  ? "bg-teal-50 border-teal-300 text-teal-900"
                  : "bg-white border-stone-200 text-stone-500"
              }`}
            >
              2+ Multi-Buy Deals: {applyPromos && allowMultiBuy ? "ON" : "1-Bottle"}
            </button>
            <button
              type="button"
              onClick={() => setNormalizeBoxed((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition ${
                normalizeBoxed
                  ? "bg-violet-50 border-violet-300 text-violet-900"
                  : "bg-white border-stone-200 text-stone-600"
              }`}
            >
              Boxed: {normalizeBoxed ? "Per 750ml Eq." : "Full Pack Price"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Bang-for-Buck Banner */}
        {topGems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {topGems.map((gem, idx) => (
              <button
                key={gem.id}
                type="button"
                onClick={() => setSelectedWineId(gem.id)}
                className={`text-left p-3.5 rounded-xl bg-white border transition shadow-xs hover:border-rose-300 ${
                  activeWine?.id === gem.id ? "border-rose-600 ring-2 ring-rose-100" : "border-stone-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                    <Sparkles className="w-3.5 h-3.5" />
                    #{idx + 1} Value Outperformer
                  </span>
                  <span className="font-bold text-emerald-700">
                    {gem.bangForBuck} BfB ({gem.scoreDelta >= 0 ? `+${gem.scoreDelta}` : gem.scoreDelta} vs avg)
                  </span>
                </div>
                <div className="font-semibold text-sm text-stone-900 truncate">{gem.name}</div>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="text-stone-600">
                    Score <strong>{gem.combinedScore}</strong> (Avg @ price: {gem.expectedCombined})
                  </span>
                  <span className="font-bold text-stone-900">
                    {formatZar(gem.effectivePlotPrice)}
                    {normalizeBoxed && gem.volumeMl !== 750 ? " /750ml" : ""}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Filter Controls */}
        <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search estate, cultivar, Odd Bins, Lautus..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-stone-200 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl">
              {["All", "Checkers", "Woolworths"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStoreFilter(st)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition ${
                    storeFilter === st
                      ? "bg-white text-stone-900 shadow-xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {st === "All" ? "All Stores" : st}
                </button>
              ))}
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <span className="text-xs text-stone-500 whitespace-nowrap">
                Max: <strong>R{under250Focus ? Math.min(maxPrice, 250) : maxPrice}</strong>
              </span>
              <input
                type="range"
                min={60}
                max={600}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-rose-800"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => setUnder250Focus((v) => !v)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                  under250Focus
                    ? "bg-rose-900 text-white border-rose-900"
                    : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                }`}
              >
                {under250Focus ? "✓ Under R250 Zoom" : "Under R250 Focus"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-100">
            <div className="flex flex-wrap items-center gap-1.5">
              {WINE_TYPES.map((t) => {
                const active = selectedType === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                      active
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                    }`}
                  >
                    {t !== "All" && (
                      <span
                        className="inline-block w-2 h-2 rounded-full mr-1.5"
                        style={{ backgroundColor: TYPE_META[t]?.color }}
                      />
                    )}
                    {t}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-600">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-400" />
              <span>Y-Axis:</span>
              <select
                value={yMetric}
                onChange={(e) => setYMetric(e.target.value)}
                className="border border-stone-200 rounded-lg px-2 py-1 bg-white text-xs font-medium"
              >
                <option value="combined">Combined Score (0–100)</option>
                <option value="vivino">Vivino Stars (★)</option>
                <option value="bangForBuck">Bang-for-Buck (50 = Avg)</option>
              </select>
              <span className="text-stone-400">|</span>
              <span>
                <strong>{aboveBelowStats.above}</strong> above avg • 
                <strong>{aboveBelowStats.below}</strong> below
              </span>
            </div>
          </div>
        </section>

        {/* Scatter Plot + Inspector Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scatter Plot */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="text-base font-bold text-stone-900 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-rose-800" />
                  Price vs. Quality Value Map
                </h2>
                <p className="text-xs text-stone-500">
                  Dashed regression line passes through the true average of the scatter plot (Bang-for-Buck = 50 on the line, &gt;50 above, &lt;50 below).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-600">
                {Object.entries(TYPE_META).map(([k, meta]) => (
                  <span key={k} className="inline-flex items-center gap-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: meta.color }}
                    />
                    {k}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto select-none"
              >
                {/* Grid lines */}
                {xTicks.map((tick) => (
                  <g key={`x-${tick}`}>
                    <line
                      x1={toX(tick)}
                      y1={pad.top}
                      x2={toX(tick)}
                      y2={pad.top + plotH}
                      stroke="#f5f5f4"
                      strokeWidth="1"
                    />
                    <text
                      x={toX(tick)}
                      y={pad.top + plotH + 18}
                      textAnchor="middle"
                      className="fill-stone-400 text-[11px]"
                    >
                      R{tick}
                    </text>
                  </g>
                ))}

                {yTicks.map((tick) => (
                  <g key={`y-${tick}`}>
                    <line
                      x1={pad.left}
                      y1={toY(tick)}
                      x2={pad.left + plotW}
                      y2={toY(tick)}
                      stroke="#f5f5f4"
                      strokeWidth="1"
                    />
                    <text
                      x={pad.left - 10}
                      y={toY(tick) + 4}
                      textAnchor="end"
                      className="fill-stone-400 text-[11px]"
                    >
                      {tick}
                    </text>
                  </g>
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={pad.top + plotH}
                  x2={pad.left + plotW}
                  y2={pad.top + plotH}
                  stroke="#d6d3d1"
                />
                <line
                  x1={pad.left}
                  y1={pad.top}
                  x2={pad.left}
                  y2={pad.top + plotH}
                  stroke="#d6d3d1"
                />

                {/* Fitted Average Trendline */}
                {curvePath && (
                  <g>
                    <path
                      d={curvePath}
                      fill="none"
                      stroke="#44403c"
                      strokeWidth="2.2"
                      strokeDasharray="6 5"
                      strokeOpacity="0.7"
                    />
                    <text
                      x={pad.left + plotW - 8}
                      y={Math.max(pad.top + 14, toY(getTrendYAtPrice(xMax)) - 8)}
                      textAnchor="end"
                      className="fill-stone-600 text-[10px] font-semibold"
                    >
                      Scatter Average Trendline (50 BfB)
                    </text>
                  </g>
                )}

                {/* Vertical Residual Connector for Selected Wine */}
                {activeWine && filteredWines.some((w) => w.id === activeWine.id) && (
                  <line
                    x1={toX(activeWine.effectivePlotPrice)}
                    y1={toY(getYValue(activeWine))}
                    x2={toX(activeWine.effectivePlotPrice)}
                    y2={toY(getTrendYAtPrice(activeWine.effectivePlotPrice))}
                    stroke={activeWine.scoreDelta >= 0 ? "#059669" : "#e11d48"}
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Axis Labels */}
                <text
                  x={pad.left + plotW / 2}
                  y={svgHeight - 8}
                  textAnchor="middle"
                  className="fill-stone-500 text-xs font-medium"
                >
                  {normalizeBoxed
                    ? "Best Active Price in ZAR (Boxed Wines Normalized per 750ml)"
                    : "Best Active Pack / Bottle Price in ZAR"}
                </text>
                <text
                  x={16}
                  y={pad.top + plotH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
                  className="fill-stone-500 text-xs font-medium"
                >
                  {yBounds.label}
                </text>

                {/* Wine Dots */}
                {filteredWines.map((w) => {
                  const cx = toX(w.effectivePlotPrice);
                  const cy = toY(getYValue(w));
                  const isSelected = activeWine?.id === w.id;
                  const isHovered = hoveredWineId === w.id;
                  const dotColor = TYPE_META[w.type]?.color || "#57534e";

                  return (
                    <g
                      key={w.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedWineId(w.id)}
                      onMouseEnter={() => setHoveredWineId(w.id)}
                      onMouseLeave={() => setHoveredWineId(null)}
                    >
                      {(isSelected || isHovered) && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={12}
                          fill={dotColor}
                          fillOpacity="0.18"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 7.5 : isHovered ? 6.5 : 5.2}
                        fill={dotColor}
                        stroke={isSelected ? "#1c1917" : "#ffffff"}
                        strokeWidth={isSelected ? 2.2 : 1.4}
                      />
                    </g>
                  );
                })}

                {/* Floating Tooltip inside SVG */}
                {(() => {
                  const focusWine =
                    filteredWines.find((w) => w.id === hoveredWineId) || activeWine;
                  if (!focusWine) return null;
                  const cx = toX(focusWine.effectivePlotPrice);
                  const cy = toY(getYValue(focusWine));
                  const boxW = 246;
                  const boxH = 56;
                  const tx = cx + boxW + 16 > svgWidth ? cx - boxW - 12 : cx + 12;
                  const ty = Math.max(pad.top + 4, Math.min(pad.top + plotH - boxH - 4, cy - boxH / 2));
                  const sign = focusWine.scoreDelta >= 0 ? "+" : "";

                  return (
                    <g pointerEvents="none">
                      <rect
                        x={tx}
                        y={ty}
                        width={boxW}
                        height={boxH}
                        rx="8"
                        fill="#1c1917"
                        fillOpacity="0.93"
                      />
                      <text
                        x={tx + 10}
                        y={ty + 19}
                        className="fill-white text-[11px] font-semibold"
                      >
                        {focusWine.name.length > 32
                          ? `${focusWine.name.slice(0, 32)}…`
                          : focusWine.name}
                      </text>
                      <text
                        x={tx + 10}
                        y={ty + 38}
                        className="fill-stone-300 text-[10px]"
                      >
                        {formatZar(focusWine.effectivePlotPrice)} • Score {focusWine.combinedScore} ({sign}{focusWine.scoreDelta} vs avg) • BfB {focusWine.bangForBuck}
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Wine Inspector Panel */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
            {activeWine ? (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          TYPE_META[activeWine.type]?.bg
                        } ${TYPE_META[activeWine.type]?.text} ${
                          TYPE_META[activeWine.type]?.border
                        }`}
                      >
                        {activeWine.type}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                        {activeWine.volumeMl >= 1000
                          ? `${activeWine.volumeMl / 1000}L (${activeWine.bottlesEq.toFixed(1)}x 750ml)`
                          : `${activeWine.volumeMl}ml`}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                        {activeWine.abv}% ABV
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 leading-snug">
                      {activeWine.name}
                    </h3>
                    <p className="text-xs text-stone-500">
                      {activeWine.producer} • {activeWine.cultivar} • {activeWine.region}
                    </p>
                  </div>
                </div>

                {/* Rating Cards */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                    <div className="text-[11px] text-stone-500">Combined</div>
                    <div className="text-lg font-bold text-stone-900">
                      {activeWine.combinedScore}
                    </div>
                    <div className="text-[10px] text-stone-400">
                      Avg @ price: {activeWine.expectedCombined}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                    <div className="text-[11px] text-stone-500">Vivino</div>
                    <div className="text-lg font-bold text-amber-700">
                      {activeWine.vivino} ★
                    </div>
                    <div className="text-[10px] text-stone-400">
                      {activeWine.vivinoCount.toLocaleString()} ratings
                    </div>
                  </div>
                  <div
                    className={`p-2.5 rounded-xl border text-center ${getBfbBadgeClasses(
                      activeWine.bangForBuck
                    )}`}
                  >
                    <div className="text-[11px] opacity-85">Bang-for-Buck</div>
                    <div className="text-lg font-bold">
                      {activeWine.bangForBuck}
                    </div>
                    <div className="text-[10px] opacity-80">
                      {activeWine.scoreDelta >= 0
                        ? `+${activeWine.scoreDelta} pts above line`
                        : `${activeWine.scoreDelta} pts below line`}
                    </div>
                  </div>
                </div>

                {/* Tasting & Braai Pairing */}
                <div className="space-y-2 text-xs bg-stone-50 p-3.5 rounded-xl border border-stone-200/80">
                  <div>
                    <span className="font-semibold text-stone-800">Tasting Profile: </span>
                    <span className="text-stone-600">{activeWine.notes}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-stone-800">SA Food &amp; Braai Pairing: </span>
                    <span className="text-stone-600">{activeWine.pairing}</span>
                  </div>
                </div>

                {/* Unified Retailer Availability */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Available Retailers ({activeWine.storeOptions.length})
                  </div>

                  {activeWine.storeOptions.map((st) => (
                    <div
                      key={`${activeWine.id}-${st.store}`}
                      className="p-3 rounded-xl border border-stone-200 bg-white flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                              st.store === "Checkers"
                                ? "bg-teal-50 text-teal-800 border border-teal-200"
                                : "bg-stone-900 text-white"
                            }`}
                          >
                            {st.store}
                          </span>
                          <span className="text-xs text-stone-500 truncate">
                            {st.line}
                          </span>
                        </div>
                        {st.activePromo && (
                          <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-amber-800">
                            <Tag className="w-3 h-3" />
                            {st.activePromo}
                          </div>
                        )}
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-base font-bold text-stone-900">
                          {formatZar(st.activePrice)}
                        </div>
                        {st.isDiscounted && (
                          <div className="text-[11px] line-through text-stone-400">
                            {formatZar(st.regPrice)}
                          </div>
                        )}
                        <a
                          href={st.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-800 hover:underline"
                        >
                          View store <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-sm text-stone-500 py-8 text-center">
                No wines match the current filter criteria.
              </div>
            )}
          </aside>
        </section>

        {/* Sortable Unified Catalog Table */}
        <section className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-stone-900">
                Combined Checkers &amp; Woolworths Wine Catalog
              </h2>
              <p className="text-xs text-stone-500">
                Bang-for-Buck is centered at 50.0 on the scatter average trendline (&gt;50 outperforms for its price, &lt;50 sits below the line).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                  <th className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort("name")}
                      className="inline-flex items-center gap-1 hover:text-stone-900"
                    >
                      Wine &amp; Cultivar <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">Style</th>
                  <th className="py-3 px-3">Available At</th>
                  <th className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => handleSort("price")}
                      className="inline-flex items-center gap-1 hover:text-stone-900"
                    >
                      Best Price <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => handleSort("vivino")}
                      className="inline-flex items-center gap-1 hover:text-stone-900"
                    >
                      Vivino <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => handleSort("combinedScore")}
                      className="inline-flex items-center gap-1 hover:text-stone-900"
                    >
                      Combined (vs Avg) <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort("bangForBuck")}
                      className="inline-flex items-center gap-1 hover:text-stone-900"
                    >
                      Bang-for-Buck <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredWines.map((w) => {
                  const selected = activeWine?.id === w.id;
                  return (
                    <tr
                      key={w.id}
                      onClick={() => setSelectedWineId(w.id)}
                      className={`cursor-pointer transition ${
                        selected ? "bg-rose-50/60" : "hover:bg-stone-50"
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-stone-900">{w.name}</div>
                        <div className="text-xs text-stone-500">
                          {w.producer} • {w.cultivar} • {w.region}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                            TYPE_META[w.type]?.bg
                          } ${TYPE_META[w.type]?.text} ${TYPE_META[w.type]?.border}`}
                        >
                          {w.type}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap gap-1">
                          {w.hasCheckers && (
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                              Checkers
                            </span>
                          )}
                          {w.hasWoolworths && (
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-stone-900 text-white">
                              Woolworths
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-stone-900">
                          {formatZar(w.effectivePlotPrice)}
                          {normalizeBoxed && w.volumeMl !== 750 && (
                            <span className="text-[11px] font-normal text-violet-700 ml-1">
                              /750ml
                            </span>
                          )}
                        </div>
                        {w.bestOption.isDiscounted && (
                          <div className="text-[11px] text-amber-800">
                            <span className="line-through text-stone-400 mr-1">
                              {formatZar(w.bestRegPrice)}
                            </span>
                            {w.bestOption.activePromo}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 font-medium text-amber-800">
                        {w.vivino} ★
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-bold text-stone-900">{w.combinedScore}</span>
                        <span
                          className={`ml-1.5 text-xs font-medium ${
                            w.scoreDelta >= 0 ? "text-emerald-700" : "text-rose-700"
                          }`}
                        >
                          ({w.scoreDelta >= 0 ? `+${w.scoreDelta}` : w.scoreDelta})
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg border font-bold text-xs ${getBfbBadgeClasses(
                            w.bangForBuck
                          )}`}
                        >
                          {w.bangForBuck}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
