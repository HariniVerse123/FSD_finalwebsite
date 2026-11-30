(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function totalInBillions(value) { return (value / 1e9).toFixed(2) + ' B'; }
  function groupTotals(rows, field) {
    const totals = new Map();
    rows.forEach(row => {
      if (Number.isFinite(row.Production)) totals.set(String(row[field]), (totals.get(String(row[field])) || 0) + row.Production);
    });
    return Array.from(totals, ([label, value]) => ({label, value}));
  }
  function renderHorizontal(id, data) {
    const host = document.getElementById(id);
    if (!host || !data.length) return;
    const width = 720, rowHeight = 38, top = 20, height = top + data.length * rowHeight + 30;
    const plotX = 225, plotWidth = 385, max = Math.max(...data.map(item => item.value), 1) * 1.08;
    const graph = svg('svg', {viewBox: `0 0 ${width} ${height}`, role: 'presentation'});
    for (let tick = 0; tick <= 4; tick++) {
      const x = plotX + plotWidth * tick / 4;
      graph.append(svg('line', {x1:x, y1:top-7, x2:x, y2:height-25, class:'chart-gridline'}));
      graph.append(svg('text', {x, y:height-8, 'text-anchor':'middle', class:'chart-axis'}, totalInBillions(max * tick / 4)));
    }
    data.forEach((item, index) => {
      const y = top + index * rowHeight;
      const barWidth = Math.max(1, item.value / max * plotWidth);
      graph.append(svg('text', {x:plotX-12, y:y+12, 'text-anchor':'end', class:'chart-label'}, item.label));
      const bar = svg('rect', {x:plotX, y, width:barWidth, height:19, rx:2, class:index === 0 ? 'chart-bar chart-bar-primary' : 'chart-bar'});
      bar.append(svg('title', {}, `${item.label}: ${item.value.toLocaleString()} (units not documented)`));
      graph.append(bar);
      graph.append(svg('text', {x:Math.min(plotX+barWidth+7,width-8), y:y+13, class:'chart-value'}, totalInBillions(item.value)));
    });
    host.replaceChildren(graph);
  }
  function renderAnnual(id, data) {
    const host = document.getElementById(id);
    if (!host || !data.length) return;
    const width = 720, height = 325, left = 48, right = 12, top = 15, bottom = 72;
    const plotWidth = width-left-right, plotHeight = height-top-bottom;
    const max = Math.max(...data.map(item => item.value), 1) * 1.08;
    const graph = svg('svg', {viewBox:`0 0 ${width} ${height}`, role:'presentation'});
    for (let tick = 0; tick <= 4; tick++) {
      const value = max * tick / 4, y = top + plotHeight - value / max * plotHeight;
      graph.append(svg('line', {x1:left, y1:y, x2:width-right, y2:y, class:'chart-gridline'}));
      graph.append(svg('text', {x:left-7, y:y+4, 'text-anchor':'end', class:'chart-axis'}, (value/1e9).toFixed(1)));
    }
    const step = plotWidth / data.length, barWidth = Math.min(22, step * .66);
    const peak = Math.max(...data.map(item => item.value));
    data.forEach((item, index) => {
      const x = left + index * step + (step-barWidth)/2;
      const barHeight = item.value / max * plotHeight;
      const bar = svg('rect', {x, y:top+plotHeight-barHeight, width:barWidth, height:barHeight, rx:1, class:item.value === peak ? 'chart-bar chart-bar-primary' : 'chart-bar'});
      bar.append(svg('title', {}, `${item.label}: ${item.value.toLocaleString()} (units not documented)`));
      graph.append(bar);
      graph.append(svg('text', {x:x+barWidth/2, y:top+plotHeight+15, transform:`rotate(-52 ${x+barWidth/2} ${top+plotHeight+15})`, 'text-anchor':'end', class:'chart-axis'}, item.label));
    });
    graph.append(svg('text', {x:left, y:height-4, class:'chart-axis'}, 'Billion units'));
    host.replaceChildren(graph);
  }
  function draw(rows) {
    const crops = groupTotals(rows, 'Crop').sort((a,b) => b.value-a.value).slice(0,5);
    const seasons = groupTotals(rows, 'Season').sort((a,b) => b.value-a.value);
    const states = groupTotals(rows, 'State_Name').sort((a,b) => b.value-a.value);
    const years = groupTotals(rows, 'Crop_Year').sort((a,b) => Number(a.label)-Number(b.label));
    renderHorizontal('crop-chart', crops);
    renderHorizontal('season-chart', seasons);
    renderHorizontal('state-chart', states);
    renderAnnual('year-chart', years);
  }
  function showError() { document.querySelectorAll('.quant-plot').forEach(node => { if (!node.querySelector('svg')) node.textContent = 'Chart data are unavailable.'; }); }
  if (window.cropRecords) draw(window.cropRecords);
  else {
    window.addEventListener('crop-data-ready', event => draw(event.detail), {once:true});
    window.addEventListener('crop-data-error', showError, {once:true});
  }
})();
