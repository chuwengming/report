/**
 * Chart.js configuration — ui-ux-pro-max: Line Chart for trends, distinct colors, 20% fill opacity
 */
(function (global) {
  const CHART_COLORS = {
    primary: '#0080FF',
    secondary: '#22D3EE',
    tertiary: '#818CF8',
    grid: 'rgba(148, 163, 184, 0.12)',
    text: '#94A3B8',
  };

  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        labels: {
          color: CHART_COLORS.text,
          font: { family: "'Open Sans', sans-serif", size: 11 },
          boxWidth: 12,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: 'rgba(255,255,255,0.12)',
        borderWidth: 1,
        titleFont: { family: "'Poppins', sans-serif" },
        bodyFont: { family: "'Open Sans', sans-serif" },
      },
    },
    scales: {
      x: {
        grid: { color: CHART_COLORS.grid },
        ticks: { color: CHART_COLORS.text, maxRotation: 0 },
      },
      y: {
        grid: { color: CHART_COLORS.grid },
        ticks: { color: CHART_COLORS.text },
        beginAtZero: true,
      },
    },
  };

  function lineDataset(label, data, color, fill = true) {
    return {
      label,
      data,
      borderColor: color,
      backgroundColor: fill ? color.replace(')', ', 0.2)').replace('rgb', 'rgba').replace('#', '') : 'transparent',
      borderWidth: 2,
      tension: 0.35,
      fill,
      pointRadius: 3,
      pointHoverRadius: 5,
    };
  }

  function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function buildLineChart(canvas, labels, datasets) {
    return new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: datasets.map((ds, i) => ({
          label: ds.label,
          data: ds.data,
          borderColor: [CHART_COLORS.primary, CHART_COLORS.secondary, CHART_COLORS.tertiary][i % 3],
          backgroundColor: hexToRgba(
            [CHART_COLORS.primary, CHART_COLORS.secondary, CHART_COLORS.tertiary][i % 3],
            0.2
          ),
          borderWidth: 2,
          tension: 0.35,
          fill: true,
          pointRadius: 3,
        })),
      },
      options: defaultOptions,
    });
  }

  function buildBarChart(canvas, labels, data, label) {
    return new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label,
            data,
            backgroundColor: hexToRgba(CHART_COLORS.primary, 0.7),
            borderColor: CHART_COLORS.primary,
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: defaultOptions,
    });
  }

  function buildDualLineChart(canvas, labels, seriesA, seriesB, labelA, labelB) {
    return new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: labelA,
            data: seriesA,
            borderColor: CHART_COLORS.primary,
            backgroundColor: hexToRgba(CHART_COLORS.primary, 0.2),
            borderWidth: 2,
            tension: 0.35,
            fill: true,
          },
          {
            label: labelB,
            data: seriesB,
            borderColor: CHART_COLORS.secondary,
            backgroundColor: hexToRgba(CHART_COLORS.secondary, 0.2),
            borderWidth: 2,
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: defaultOptions,
    });
  }

  function buildUptimeChart(canvas, labels, uptime, reconnect) {
    return new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: '系統可用率 (%)',
            data: uptime,
            borderColor: '#22C55E',
            backgroundColor: 'rgba(34, 197, 94, 0.15)',
            yAxisID: 'y',
            tension: 0.35,
            fill: true,
          },
          {
            label: 'WS 重連次數',
            data: reconnect,
            borderColor: CHART_COLORS.tertiary,
            backgroundColor: hexToRgba(CHART_COLORS.tertiary, 0.15),
            yAxisID: 'y1',
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        ...defaultOptions,
        scales: {
          x: defaultOptions.scales.x,
          y: {
            ...defaultOptions.scales.y,
            position: 'left',
            max: 100,
            title: { display: true, text: '%', color: CHART_COLORS.text },
          },
          y1: {
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: { color: CHART_COLORS.text },
            title: { display: true, text: '次', color: CHART_COLORS.text },
          },
        },
      },
    });
  }

  global.ReportCharts = {
    init(metrics) {
      const t = metrics.temperatureTrend;
      buildLineChart(
        document.getElementById('chart-temperature'),
        t.labels,
        t.datasets
      );

      const r = metrics.relayUsage;
      buildBarChart(
        document.getElementById('chart-relay'),
        r.labels,
        r.data,
        '每日切換次數'
      );

      const m = metrics.mqttTraffic;
      buildDualLineChart(
        document.getElementById('chart-mqtt'),
        m.labels,
        m.publish,
        m.subscribe,
        'Publish',
        'Subscribe'
      );

      const h = metrics.systemHealth;
      buildUptimeChart(
        document.getElementById('chart-health'),
        h.labels,
        h.uptime,
        h.wsReconnect
      );
    },
  };
})(window);
