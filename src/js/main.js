import {
  verticals,
  totalCapital,
  roi,
  allocationShare,
  idealAllocationShare,
  allocationMismatch,
} from "./data.js";
import { renderBCGScatter, renderAllocationBar, renderROIWaterfall } from "./charts.js";

const fmt = {
  currency: (n) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 }).format(n),
  pct: (n) => `${(n * 100).toFixed(1)}%`,
  signed: (n) => `${n >= 0 ? "+" : ""}${(n * 100).toFixed(1)}pp`,
};

function renderKPIs() {
  const stars     = verticals.filter((v) => v.classification === "star");
  const dogs      = verticals.filter((v) => v.classification === "dog");
  const avgROI    = verticals.reduce((a, v) => a + roi(v), 0) / verticals.length;
  const mismatch  = verticals.reduce((a, v) => a + Math.abs(allocationMismatch(v)), 0) / 2;

  const kpis = [
    {
      label: "Total Capital Deployed",
      value: fmt.currency(totalCapital),
      delta: null,
      cls: "",
    },
    {
      label: "Portfolio Avg ROI",
      value: fmt.pct(avgROI),
      delta: avgROI >= 0 ? "up" : "down",
      deltaText: avgROI >= 0 ? "Positive return" : "Below breakeven",
      cls: "",
    },
    {
      label: "Stars (↑ Invest)",
      value: stars.length,
      delta: "up",
      deltaText: `${fmt.currency(stars.reduce((a, v) => a + v.capex + v.opex, 0))} allocated`,
      cls: "kpi-card--star",
    },
    {
      label: "Dogs (↓ Divest)",
      value: dogs.length,
      delta: "down",
      deltaText: `${fmt.currency(dogs.reduce((a, v) => a + v.capex + v.opex, 0))} at risk`,
      cls: "kpi-card--dog",
    },
    {
      label: "Allocation Mismatch",
      value: fmt.pct(mismatch),
      delta: mismatch > 0.1 ? "down" : "up",
      deltaText: mismatch > 0.1 ? "Reallocation needed" : "Well balanced",
      cls: "",
    },
  ];

  document.getElementById("kpi-grid").innerHTML = kpis
    .map(
      (k) => `
    <div class="kpi-card ${k.cls}">
      <div class="kpi-card__label">${k.label}</div>
      <div class="kpi-card__value">${k.value}</div>
      ${
        k.delta
          ? `<div class="kpi-card__delta kpi-card__delta--${k.delta}">
          ${k.delta === "up" ? "▲" : "▼"}
          <span class="kpi-card__delta-label">${k.deltaText}</span>
        </div>`
          : ""
      }
    </div>`
    )
    .join("");
}

function renderTable() {
  const sorted = [...verticals].sort((a, b) => roi(b) - roi(a));

  document.getElementById("verticals-tbody").innerHTML = sorted
    .map((v) => {
      const r = roi(v);
      const mm = allocationMismatch(v);
      const mmClass = mm > 0.02 ? "over" : mm < -0.02 ? "under" : "";
      return `<tr>
      <td><strong>${v.name}</strong></td>
      <td><span class="data-table__badge data-table__badge--${v.classification}">${v.classification.replace("-", " ")}</span></td>
      <td class="data-table__number">${fmt.currency(v.capex)}</td>
      <td class="data-table__number">${fmt.currency(v.opex)}</td>
      <td class="data-table__number">${fmt.currency(v.revenue)}</td>
      <td class="data-table__number">${fmt.pct(v.contribution_margin)}</td>
      <td class="data-table__number" style="color:${r >= 0 ? "var(--color-positive)" : "var(--color-negative)"}"><strong>${fmt.pct(r)}</strong></td>
      <td class="data-table__number">${fmt.pct(allocationShare(v))}</td>
      <td class="data-table__number">${fmt.pct(idealAllocationShare(v))}</td>
      <td class="data-table__number data-table__mismatch--${mmClass}">${fmt.signed(mm)}</td>
    </tr>`;
    })
    .join("");
}

function renderRecommendations() {
  const recs = [
    {
      icon: "🚀",
      title: "Double Down on Stars",
      body: "Digital Platforms and Cloud Infrastructure show >28% growth and >55% contribution margins. Increase CapEx allocation by 15–20% to capture market share before growth matures.",
      cls: "kpi-card--star",
    },
    {
      icon: "💰",
      title: "Harvest Cash Cows",
      body: "Enterprise Software and Consulting Services generate strong cash flows with low growth. Minimize new CapEx; redirect free cash flow to fund Stars and select Question Marks.",
      cls: "kpi-card--cash-cow",
    },
    {
      icon: "❓",
      title: "Selectively Fund Question Marks",
      body: "AI & Analytics shows high growth (58%) and improving margins. Commit strategic CapEx with clear milestones. IoT Solutions requires market validation before scale investment.",
      cls: "kpi-card--question",
    },
    {
      icon: "🐕",
      title: "Divest or Restructure Dogs",
      body: "Legacy Hardware and Print & Media are consuming 14% of capital with negative ROI and shrinking revenue. Set 12-month exit plan or restructure to reduce OpEx below breakeven.",
      cls: "kpi-card--dog",
    },
  ];

  document.getElementById("recommendations-grid").innerHTML = recs
    .map(
      (r) => `
    <div class="kpi-card ${r.cls}" style="gap:var(--space-3); display:flex; flex-direction:column;">
      <div style="font-size:var(--text-2xl)">${r.icon}</div>
      <div class="kpi-card__label">${r.title}</div>
      <p style="font-size:var(--text-sm); color:var(--color-text-muted); line-height:var(--leading-relaxed);">${r.body}</p>
    </div>`
    )
    .join("");
}

// Init
renderKPIs();
renderTable();
renderRecommendations();
renderBCGScatter("bcg-scatter");
renderAllocationBar("allocation-bar");
renderROIWaterfall("roi-waterfall");

// Sidebar active link on scroll
const sections = document.querySelectorAll("section[id], main[id]");
const links = document.querySelectorAll(".sidebar__link");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.remove("sidebar__link--active"));
        const active = document.querySelector(`.sidebar__link[href="#${e.target.id}"]`);
        if (active) active.classList.add("sidebar__link--active");
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => observer.observe(s));
