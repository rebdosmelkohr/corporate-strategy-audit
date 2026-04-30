import { verticals, roi, allocationShare, idealAllocationShare } from "./data.js";

const COLORS = {
  star:       "#16a34a",
  "cash-cow": "#0284c7",
  question:   "#d97706",
  dog:        "#dc2626",
};

export function renderBCGScatter(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const datasets = ["star", "cash-cow", "question", "dog"].map((cls) => ({
    label: cls.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    data: verticals
      .filter((v) => v.classification === cls)
      .map((v) => ({
        x: v.relative_market_share,
        y: v.growth_rate * 100,
        r: Math.sqrt((v.capex + v.opex) / 80000),
        label: v.name,
      })),
    backgroundColor: COLORS[cls] + "66",
    borderColor: COLORS[cls],
    borderWidth: 2,
  }));

  new Chart(ctx, {
    type: "bubble",
    data: { datasets },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            label: (item) => {
              const d = item.raw;
              return `${d.label}: RMS ${d.x.toFixed(1)}, Growth ${d.y.toFixed(0)}%`;
            },
          },
        },
      },
      scales: {
        x: {
          title: { display: true, text: "Relative Market Share" },
          reverse: true,
          grid: { color: "#e2e8f0" },
        },
        y: {
          title: { display: true, text: "Revenue Growth Rate (%)" },
          grid: { color: "#e2e8f0" },
        },
      },
    },
  });
}

export function renderAllocationBar(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: verticals.map((v) => v.name),
      datasets: [
        {
          label: "Actual Allocation",
          data: verticals.map((v) => (allocationShare(v) * 100).toFixed(1)),
          backgroundColor: verticals.map((v) => COLORS[v.classification] + "99"),
          borderColor: verticals.map((v) => COLORS[v.classification]),
          borderWidth: 2,
        },
        {
          label: "Ideal Allocation",
          data: verticals.map((v) => (idealAllocationShare(v) * 100).toFixed(1)),
          backgroundColor: "#94a3b833",
          borderColor: "#64748b",
          borderWidth: 2,
          borderDash: [4, 4],
          type: "bar",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: { grid: { display: false } },
        y: { title: { display: true, text: "% of Total Capital" }, grid: { color: "#e2e8f0" } },
      },
    },
  });
}

export function renderROIWaterfall(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const sorted = [...verticals].sort((a, b) => roi(b) - roi(a));

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: sorted.map((v) => v.name),
      datasets: [
        {
          label: "ROI",
          data: sorted.map((v) => (roi(v) * 100).toFixed(1)),
          backgroundColor: sorted.map((v) =>
            roi(v) >= 0 ? COLORS[v.classification] + "cc" : "#dc262699"
          ),
          borderColor: sorted.map((v) => COLORS[v.classification]),
          borderWidth: 2,
          borderRadius: 4,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { title: { display: true, text: "ROI (%)" }, grid: { color: "#e2e8f0" } },
        y: { grid: { display: false } },
      },
    },
  });
}
