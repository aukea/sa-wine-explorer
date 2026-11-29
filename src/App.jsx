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
