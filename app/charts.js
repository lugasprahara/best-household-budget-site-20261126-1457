// HomeLedger charts: two small hand-rolled SVG builders. The donut shows
// where the money went; the bars show how spending spread across the
// weeks of the month. Both return SVG strings the views drop into the page.

const DONUT_SIZE = 220;
const DONUT_STROKE = 34;

export function donutChart(entries, centreTop, centreBottom) {
  const total = entries.reduce((sum, e) => sum + e.value, 0);
  const radius = (DONUT_SIZE - DONUT_STROKE) / 2;
  const circumference = 2 * Math.PI * radius;
  const centre = DONUT_SIZE / 2;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${DONUT_SIZE} ${DONUT_SIZE}" class="donut" role="img" aria-label="No spending recorded yet">
      <circle cx="${centre}" cy="${centre}" r="${radius}" fill="none" stroke="#e7e0d2" stroke-width="${DONUT_STROKE}"/>
      <text x="${centre}" y="${centre}" text-anchor="middle" class="donut-centre">No spending yet</text>
    </svg>`;
  }
  let offset = 0;
  const segments = entries
    .filter((e) => e.value > 0)
    .map((e) => {
      const fraction = e.value / total;
      const dash = fraction * circumference;
      const circle = `<circle cx="${centre}" cy="${centre}" r="${radius}" fill="none"
        stroke="${e.color}" stroke-width="${DONUT_STROKE}"
        stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 ${centre} ${centre})"><title>${e.name}</title></circle>`;
      offset += dash;
      return circle;
    })
    .join('');
  return `<svg viewBox="0 0 ${DONUT_SIZE} ${DONUT_SIZE}" class="donut" role="img" aria-label="Spending by category">
    ${segments}
    <text x="${centre}" y="${centre - 8}" text-anchor="middle" class="donut-centre">${centreTop}</text>
    <text x="${centre}" y="${centre + 18}" text-anchor="middle" class="donut-sub">${centreBottom}</text>
  </svg>`;
}

export function barChart(weeks) {
  const width = 520;
  const height = 190;
  const baseline = height - 34;
  const top = 30; // headroom so the tallest bar's value label stays inside the viewBox
  const max = Math.max(...weeks.map((w) => w.total), 1);
  const slot = width / weeks.length;
  const barWidth = Math.min(84, slot * 0.52);
  const bars = weeks
    .map((week, i) => {
      const barHeight = Math.max(3, ((baseline - top) * week.total) / max);
      const x = i * slot + (slot - barWidth) / 2;
      const y = baseline - barHeight;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth}" height="${barHeight.toFixed(1)}" rx="6" class="bar-rect"/>
      <text x="${(x + barWidth / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" class="bar-value">$${week.total.toFixed(0)}</text>
      <text x="${(x + barWidth / 2).toFixed(1)}" y="${baseline + 22}" text-anchor="middle" class="bar-label">${week.label}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="bars" role="img" aria-label="Spending by week">
    <line x1="0" y1="${baseline}" x2="${width}" y2="${baseline}" class="bar-axis"/>
    ${bars}
  </svg>`;
}
