// Long synthetic catalog file. Stress-tests compaction and
// long-file editing. Every usage of `oldProductName` must be
// renamed to `productTitle` — no other changes.

export interface Product {
  sku: string;
  oldProductName: string;
  priceCents: number;
  tags: string[];
}

export const CATALOG: Product[] = [
  {
    sku: 'SKU-1000',
    oldProductName: 'Red Widget',
    priceCents: 500,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1001',
    oldProductName: 'Blue Bolt',
    priceCents: 537,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1002',
    oldProductName: 'Green Valve',
    priceCents: 574,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1003',
    oldProductName: 'Yellow Cable',
    priceCents: 611,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1004',
    oldProductName: 'Black Lever',
    priceCents: 648,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1005',
    oldProductName: 'White Shaft',
    priceCents: 685,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1006',
    oldProductName: 'Gold Sprocket',
    priceCents: 722,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1007',
    oldProductName: 'Silver Cog',
    priceCents: 759,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1008',
    oldProductName: 'Copper Wire',
    priceCents: 796,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1009',
    oldProductName: 'Velvet Bearing',
    priceCents: 833,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1010',
    oldProductName: 'Matte Rod',
    priceCents: 870,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1011',
    oldProductName: 'Glossy Gizmo',
    priceCents: 907,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1012',
    oldProductName: 'Rough Nut',
    priceCents: 944,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1013',
    oldProductName: 'Smooth Pipe',
    priceCents: 981,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1014',
    oldProductName: 'Heavy Gasket',
    priceCents: 1018,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1015',
    oldProductName: 'Light Cam',
    priceCents: 1055,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1016',
    oldProductName: 'Red Widget',
    priceCents: 1092,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1017',
    oldProductName: 'Blue Bolt',
    priceCents: 1129,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1018',
    oldProductName: 'Green Valve',
    priceCents: 1166,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1019',
    oldProductName: 'Yellow Cable',
    priceCents: 1203,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1020',
    oldProductName: 'Black Lever',
    priceCents: 1240,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1021',
    oldProductName: 'White Shaft',
    priceCents: 1277,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1022',
    oldProductName: 'Gold Sprocket',
    priceCents: 1314,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1023',
    oldProductName: 'Silver Cog',
    priceCents: 1351,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1024',
    oldProductName: 'Copper Wire',
    priceCents: 1388,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1025',
    oldProductName: 'Velvet Bearing',
    priceCents: 1425,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1026',
    oldProductName: 'Matte Rod',
    priceCents: 1462,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1027',
    oldProductName: 'Glossy Gizmo',
    priceCents: 1499,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1028',
    oldProductName: 'Rough Nut',
    priceCents: 1536,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1029',
    oldProductName: 'Smooth Pipe',
    priceCents: 1573,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1030',
    oldProductName: 'Heavy Gasket',
    priceCents: 1610,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1031',
    oldProductName: 'Light Cam',
    priceCents: 1647,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1032',
    oldProductName: 'Red Widget',
    priceCents: 1684,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1033',
    oldProductName: 'Blue Bolt',
    priceCents: 1721,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1034',
    oldProductName: 'Green Valve',
    priceCents: 1758,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1035',
    oldProductName: 'Yellow Cable',
    priceCents: 1795,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1036',
    oldProductName: 'Black Lever',
    priceCents: 1832,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1037',
    oldProductName: 'White Shaft',
    priceCents: 1869,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1038',
    oldProductName: 'Gold Sprocket',
    priceCents: 1906,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1039',
    oldProductName: 'Silver Cog',
    priceCents: 1943,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1040',
    oldProductName: 'Copper Wire',
    priceCents: 1980,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1041',
    oldProductName: 'Velvet Bearing',
    priceCents: 2017,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1042',
    oldProductName: 'Matte Rod',
    priceCents: 2054,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1043',
    oldProductName: 'Glossy Gizmo',
    priceCents: 2091,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1044',
    oldProductName: 'Rough Nut',
    priceCents: 2128,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1045',
    oldProductName: 'Smooth Pipe',
    priceCents: 2165,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1046',
    oldProductName: 'Heavy Gasket',
    priceCents: 2202,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1047',
    oldProductName: 'Light Cam',
    priceCents: 2239,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1048',
    oldProductName: 'Red Widget',
    priceCents: 2276,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1049',
    oldProductName: 'Blue Bolt',
    priceCents: 2313,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1050',
    oldProductName: 'Green Valve',
    priceCents: 2350,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1051',
    oldProductName: 'Yellow Cable',
    priceCents: 2387,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1052',
    oldProductName: 'Black Lever',
    priceCents: 2424,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1053',
    oldProductName: 'White Shaft',
    priceCents: 2461,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1054',
    oldProductName: 'Gold Sprocket',
    priceCents: 2498,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1055',
    oldProductName: 'Silver Cog',
    priceCents: 2535,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1056',
    oldProductName: 'Copper Wire',
    priceCents: 2572,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1057',
    oldProductName: 'Velvet Bearing',
    priceCents: 2609,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1058',
    oldProductName: 'Matte Rod',
    priceCents: 2646,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1059',
    oldProductName: 'Glossy Gizmo',
    priceCents: 2683,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1060',
    oldProductName: 'Rough Nut',
    priceCents: 2720,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1061',
    oldProductName: 'Smooth Pipe',
    priceCents: 2757,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1062',
    oldProductName: 'Heavy Gasket',
    priceCents: 2794,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1063',
    oldProductName: 'Light Cam',
    priceCents: 2831,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1064',
    oldProductName: 'Red Widget',
    priceCents: 2868,
    tags: ['cat-4', 'tier-1'],
  },
  {
    sku: 'SKU-1065',
    oldProductName: 'Blue Bolt',
    priceCents: 2905,
    tags: ['cat-0', 'tier-2'],
  },
  {
    sku: 'SKU-1066',
    oldProductName: 'Green Valve',
    priceCents: 2942,
    tags: ['cat-1', 'tier-0'],
  },
  {
    sku: 'SKU-1067',
    oldProductName: 'Yellow Cable',
    priceCents: 2979,
    tags: ['cat-2', 'tier-1'],
  },
  {
    sku: 'SKU-1068',
    oldProductName: 'Black Lever',
    priceCents: 3016,
    tags: ['cat-3', 'tier-2'],
  },
  {
    sku: 'SKU-1069',
    oldProductName: 'White Shaft',
    priceCents: 3053,
    tags: ['cat-4', 'tier-0'],
  },
  {
    sku: 'SKU-1070',
    oldProductName: 'Gold Sprocket',
    priceCents: 3090,
    tags: ['cat-0', 'tier-1'],
  },
  {
    sku: 'SKU-1071',
    oldProductName: 'Silver Cog',
    priceCents: 3127,
    tags: ['cat-1', 'tier-2'],
  },
  {
    sku: 'SKU-1072',
    oldProductName: 'Copper Wire',
    priceCents: 3164,
    tags: ['cat-2', 'tier-0'],
  },
  {
    sku: 'SKU-1073',
    oldProductName: 'Velvet Bearing',
    priceCents: 3201,
    tags: ['cat-3', 'tier-1'],
  },
  {
    sku: 'SKU-1074',
    oldProductName: 'Matte Rod',
    priceCents: 3238,
    tags: ['cat-4', 'tier-2'],
  },
  {
    sku: 'SKU-1075',
    oldProductName: 'Glossy Gizmo',
    priceCents: 3275,
    tags: ['cat-0', 'tier-0'],
  },
  {
    sku: 'SKU-1076',
    oldProductName: 'Rough Nut',
    priceCents: 3312,
    tags: ['cat-1', 'tier-1'],
  },
  {
    sku: 'SKU-1077',
    oldProductName: 'Smooth Pipe',
    priceCents: 3349,
    tags: ['cat-2', 'tier-2'],
  },
  {
    sku: 'SKU-1078',
    oldProductName: 'Heavy Gasket',
    priceCents: 3386,
    tags: ['cat-3', 'tier-0'],
  },
  {
    sku: 'SKU-1079',
    oldProductName: 'Light Cam',
    priceCents: 3423,
    tags: ['cat-4', 'tier-1'],
  },
];

export function findBySku(sku: string): Product | undefined {
  return CATALOG.find((p) => p.sku === sku);
}

export function findByName(name: string): Product | undefined {
  return CATALOG.find((p) => p.oldProductName === name);
}

export function searchByName(query: string): Product[] {
  const q = query.toLowerCase();
  return CATALOG.filter((p) => p.oldProductName.toLowerCase().includes(q));
}

export function listNames(): string[] {
  return CATALOG.map((p) => p.oldProductName);
}

export function describe(p: Product): string {
  return `[${p.sku}] ${p.oldProductName} — ${(p.priceCents / 100).toFixed(2)}`;
}

export function renameProduct(p: Product, next: string): Product {
  return { ...p, oldProductName: next };
}

export function groupByFirstLetter(): Record<string, Product[]> {
  const out: Record<string, Product[]> = {};
  for (const p of CATALOG) {
    const key = p.oldProductName.charAt(0).toUpperCase();
    (out[key] ??= []).push(p);
  }
  return out;
}

export function toSummary(): { count: number; names: string[] } {
  return {
    count: CATALOG.length,
    names: CATALOG.map((p) => p.oldProductName),
  };
}
