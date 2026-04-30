export const verticals = [
  {
    id: "v1",
    name: "Digital Platforms",
    capex: 4200000,
    opex: 1800000,
    revenue: 18500000,
    contribution_margin: 0.62,
    growth_rate: 0.34,
    relative_market_share: 1.8,
    classification: "star",
  },
  {
    id: "v2",
    name: "Cloud Infrastructure",
    capex: 3100000,
    opex: 2200000,
    revenue: 14200000,
    contribution_margin: 0.55,
    growth_rate: 0.28,
    relative_market_share: 1.4,
    classification: "star",
  },
  {
    id: "v3",
    name: "Enterprise Software",
    capex: 2800000,
    opex: 3400000,
    revenue: 22000000,
    contribution_margin: 0.48,
    growth_rate: 0.05,
    relative_market_share: 2.1,
    classification: "cash-cow",
  },
  {
    id: "v4",
    name: "Consulting Services",
    capex: 1200000,
    opex: 4100000,
    revenue: 16800000,
    contribution_margin: 0.35,
    growth_rate: 0.03,
    relative_market_share: 1.6,
    classification: "cash-cow",
  },
  {
    id: "v5",
    name: "AI & Analytics",
    capex: 5500000,
    opex: 2900000,
    revenue: 7200000,
    contribution_margin: 0.41,
    growth_rate: 0.58,
    relative_market_share: 0.6,
    classification: "question",
  },
  {
    id: "v6",
    name: "IoT Solutions",
    capex: 2100000,
    opex: 1600000,
    revenue: 4100000,
    contribution_margin: 0.29,
    growth_rate: 0.42,
    relative_market_share: 0.4,
    classification: "question",
  },
  {
    id: "v7",
    name: "Legacy Hardware",
    capex: 3800000,
    opex: 5200000,
    revenue: 9400000,
    contribution_margin: 0.12,
    growth_rate: -0.08,
    relative_market_share: 0.7,
    classification: "dog",
  },
  {
    id: "v8",
    name: "Print & Physical Media",
    capex: 2600000,
    opex: 3800000,
    revenue: 5100000,
    contribution_margin: 0.08,
    growth_rate: -0.15,
    relative_market_share: 0.5,
    classification: "dog",
  },
];

export const totalCapital = verticals.reduce(
  (acc, v) => acc + v.capex + v.opex,
  0
);

export function roi(v) {
  const totalCost = v.capex + v.opex;
  return (v.revenue * v.contribution_margin - totalCost) / totalCost;
}

export function allocationShare(v) {
  return (v.capex + v.opex) / totalCapital;
}

export function idealAllocationShare(v) {
  const positiveROIs = verticals.filter((x) => roi(x) > 0);
  const totalROI = positiveROIs.reduce((acc, x) => acc + Math.max(roi(x), 0), 0);
  return roi(v) > 0 ? roi(v) / totalROI : 0;
}

export function allocationMismatch(v) {
  return allocationShare(v) - idealAllocationShare(v);
}
