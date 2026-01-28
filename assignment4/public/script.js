let chart;

async function loadData() {
  const field = document.getElementById("field").value;
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  const res = await fetch(
    `/api/measurements?field=${field}&start_date=${start}&end_date=${end}`
  );
  const data = await res.json();

  const labels = data.map(d => new Date(d.timestamp).toLocaleDateString());
  const values = data.map(d => d[field]);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: field,
        data: values
      }]
    }
  });

  const statsRes = await fetch(`/api/measurements/metrics?field=${field}`);
  const stats = await statsRes.json();

  document.getElementById("stats").innerHTML = `
    <p>Average: ${stats.avg.toFixed(2)}</p>
    <p>Min: ${stats.min.toFixed(2)}</p>
    <p>Max: ${stats.max.toFixed(2)}</p>
    <p>Std Dev: ${stats.stdDev.toFixed(2)}</p>
  `;
}
