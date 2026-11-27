// Small inline SVG charts: category bars, a monthly trend, and a daily spend strip.
export function categoryBars(rows) {
  const max = Math.max(...rows.map((r) => r.used), 1);
  const bars = rows
    .map((r) => {
      const width = Math.round((r.used / max) * 100);
      return `<div class="bar-row"><span class="bar-label">${r.name}</span><span class="bar-track"><span class="bar-fill" style="width:${width}%;background:${r.color}"></span></span><span class="bar-value">$${r.used.toFixed(0)}</span></div>`;
    })
    .join("");
  return `<div class="bars">${bars}</div>`;
}

export function trendChart(history, current) {
  const points = [...history, current];
  const max = Math.max(...points.map((p) => p.income), 1);
  const width = 560;
  const height = 180;
  const step = width / points.length;
  const barW = Math.floor(step * 0.32);
  let svg = `<svg viewBox="0 0 ${width} ${height + 28}" role="img" aria-label="Income versus spending by month">`;
  points.forEach((p, i) => {
    const x = Math.round(i * step + step * 0.18);
    const incomeH = Math.round((p.income / max) * height);
    const spentH = Math.round((p.spent / max) * height);
    svg += `<rect x="${x}" y="${height - incomeH}" width="${barW}" height="${incomeH}" rx="3" fill="#2563eb"></rect>`;
    svg += `<rect x="${x + barW + 3}" y="${height - spentH}" width="${barW}" height="${spentH}" rx="3" fill="#f59e0b"></rect>`;
    svg += `<text x="${x + barW}" y="${height + 20}" text-anchor="middle" font-size="13" fill="#475569">${p.month}</text>`;
  });
  svg += `</svg><p class="legend"><span class="swatch blue"></span> Income <span class="swatch amber"></span> Spent</p>`;
  return svg;
}

export function dailyStrip(byDay) {
  const max = Math.max(...Object.values(byDay), 1);
  let cells = "";
  for (let day = 1; day <= 30; day += 1) {
    const value = byDay[day] || 0;
    const intensity = value === 0 ? 0.06 : 0.25 + (value / max) * 0.75;
    cells += `<span class="day-cell" title="Nov ${day}: $${value.toFixed(2)}" style="background:rgba(37,99,235,${intensity.toFixed(2)})">${day}</span>`;
  }
  return `<div class="day-strip">${cells}</div>`;
}
