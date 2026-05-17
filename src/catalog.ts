// Long synthetic catalog file. Stress-tests compaction and
// long-file editing. Every usage of `productTitle` must be
// renamed to `productTitle` — no other changes.

export interface Product {
  sku: string;
  productTitle: string;
  priceCents: number;
  tags: string[];
}

export const CATALOG: Product[] = [
  {
    sku: 'SKU-1000',
    productTitle: 'Red Widget',
    priceCents: 500,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1001',
    productTitle: 'Blue Bolt',
    priceCents: 537,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1002',
    productTitle: 'Green Valve',
    priceCents: 574,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1003',
    productTitle: 'Yellow Cable',
    priceCents: 611,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1004',
    productTitle: 'Black Lever',
    priceCents: 648,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1005',
    productTitle: 'White Shaft',
    priceCents: 685,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1006',
    productTitle: 'Gold Sprocket',
    priceCents: 722,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1007',
    productTitle: 'Silver Cog',
    priceCents: 759,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1008',
    productTitle: 'Copper Wire',
    priceCents: 796,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1009',
    productTitle: 'Velvet Bearing',
    priceCents: 833,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1010',
    productTitle: 'Matte Rod',
    priceCents: 870,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1011',
    productTitle: 'Glossy Gizmo',
    priceCents: 907,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1012',
    productTitle: 'Rough Nut',
    priceCents: 944,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1013',
    productTitle: 'Smooth Pipe',
    priceCents: 981,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1014',
    productTitle: 'Heavy Gasket',
    priceCents: 1018,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1015',
    productTitle: 'Light Cam',
    priceCents: 1055,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1016',
    productTitle: 'Red Widget',
    priceCents: 1092,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1017',
    productTitle: 'Blue Bolt',
    priceCents: 1129,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1018',
    productTitle: 'Green Valve',
    priceCents: 1166,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1019',
    productTitle: 'Yellow Cable',
    priceCents: 1203,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1020',
    productTitle: 'Black Lever',
    priceCents: 1240,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1021',
    productTitle: 'White Shaft',
    priceCents: 1277,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1022',
    productTitle: 'Gold Sprocket',
    priceCents: 1314,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1023',
    productTitle: 'Silver Cog',
    priceCents: 1351,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1024',
    productTitle: 'Copper Wire',
    priceCents: 1388,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1025',
    productTitle: 'Velvet Bearing',
    priceCents: 1425,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1026',
    productTitle: 'Matte Rod',
    priceCents: 1462,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1027',
    productTitle: 'Glossy Gizmo',
    priceCents: 1499,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1028',
    productTitle: 'Rough Nut',
    priceCents: 1536,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1029',
    productTitle: 'Smooth Pipe',
    priceCents: 1573,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1030',
    productTitle: 'Heavy Gasket',
    priceCents: 1610,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1031',
    productTitle: 'Light Cam',
    priceCents: 1647,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1032',
    productTitle: 'Red Widget',
    priceCents: 1684,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1033',
    productTitle: 'Blue Bolt',
    priceCents: 1721,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1034',
    productTitle: 'Green Valve',
    priceCents: 1758,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1035',
    productTitle: 'Yellow Cable',
    priceCents: 1795,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1036',
    productTitle: 'Black Lever',
    priceCents: 1832,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1037',
    productTitle: 'White Shaft',
    priceCents: 1869,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1038',
    productTitle: 'Gold Sprocket',
    priceCents: 1906,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1039',
    productTitle: 'Silver Cog',
    priceCents: 1943,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1040',
    productTitle: 'Copper Wire',
    priceCents: 1980,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1041',
    productTitle: 'Velvet Bearing',
    priceCents: 2017,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1042',
    productTitle: 'Matte Rod',
    priceCents: 2054,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1043',
    productTitle: 'Glossy Gizmo',
    priceCents: 2091,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1044',
    productTitle: 'Rough Nut',
    priceCents: 2128,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1045',
    productTitle: 'Smooth Pipe',
    priceCents: 2165,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1046',
    productTitle: 'Heavy Gasket',
    priceCents: 2202,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1047',
    productTitle: 'Light Cam',
    priceCents: 2239,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1048',
    productTitle: 'Red Widget',
    priceCents: 2276,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1049',
    productTitle: 'Blue Bolt',
    priceCents: 2313,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1050',
    productTitle: 'Green Valve',
    priceCents: 2350,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1051',
    productTitle: 'Yellow Cable',
    priceCents: 2387,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1052',
    productTitle: 'Black Lever',
    priceCents: 2424,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1053',
    productTitle: 'White Shaft',
    priceCents: 2461,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1054',
    productTitle: 'Gold Sprocket',
    priceCents: 2498,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1055',
    productTitle: 'Silver Cog',
    priceCents: 2535,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1056',
    productTitle: 'Copper Wire',
    priceCents: 2572,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1057',
    productTitle: 'Velvet Bearing',
    priceCents: 2609,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1058',
    productTitle: 'Matte Rod',
    priceCents: 2646,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1059',
    productTitle: 'Glossy Gizmo',
    priceCents: 2683,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1060',
    productTitle: 'Rough Nut',
    priceCents: 2720,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1061',
    productTitle: 'Smooth Pipe',
    priceCents: 2757,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1062',
    productTitle: 'Heavy Gasket',
    priceCents: 2794,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1063',
    productTitle: 'Light Cam',
    priceCents: 2831,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1064',
    productTitle: 'Red Widget',
    priceCents: 2868,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1065',
    productTitle: 'Blue Bolt',
    priceCents: 2905,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1066',
    productTitle: 'Green Valve',
    priceCents: 2942,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1067',
    productTitle: 'Yellow Cable',
    priceCents: 2979,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1068',
    productTitle: 'Black Lever',
    priceCents: 3016,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1069',
    productTitle: 'White Shaft',
    priceCents: 3053,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1070',
    productTitle: 'Gold Sprocket',
    priceCents: 3090,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1071',
    productTitle: 'Silver Cog',
    priceCents: 3127,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1072',
    productTitle: 'Copper Wire',
    priceCents: 3164,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1073',
    productTitle: 'Velvet Bearing',
    priceCents: 3201,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1074',
    productTitle: 'Matte Rod',
    priceCents: 3238,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1075',
    productTitle: 'Glossy Gizmo',
    priceCents: 3275,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1076',
    productTitle: 'Rough Nut',
    priceCents: 3312,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1077',
    productTitle: 'Smooth Pipe',
    priceCents: 3349,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1078',
    productTitle: 'Heavy Gasket',
    priceCents: 3386,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1079',
    productTitle: 'Light Cam',
    priceCents: 3423,
    tags: ['cat-4', 'tier-1'],
  },
];

export function findBySku(sku: string): Product | undefined {
  return CATALOG.find((p) => p.sku === sku);
}

export function findByName(name: string): Product | undefined {
  return CATALOG.find((p) => p.productTitle === name);
}

export function searchByName(query: string): Product[] {
  const q = query.toLowerCase();
  return CATALOG.filter((p) => p.productTitle.toLowerCase().includes(q));
}

export function listNames(): string[] {
  return CATALOG.map((p) => p.productTitle);
}

export function describe(p: Product): string {
  return `[${p.sku}] ${p.productTitle} — ${(p.priceCents / 100).toFixed(2)}`;
}

export function renameProduct(p: Product, next: string): Product {
  return { ...p, productTitle: next };
}

export function groupByFirstLetter(): Record<string, Product[]> {
  const out: Record<string, Product[]> = {};
  for (const p of CATALOG) {
    const key = p.productTitle.charAt(0).toUpperCase();
    (out[key] ??= []).push(p);
  }
  return out;
}

export function toSummary(): { count: number; names: string[] } {
  return {
    count: CATALOG.length,
    names: CATALOG.map((p) => p.productTitle),
  };
}
