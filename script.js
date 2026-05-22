const API = "http://localhost:3476/v2";

async function fetchJSON(endpoint) {
  const res = await fetch(`${API}${endpoint}`);
  return res.json();
}

async function updateStats() {
  try {
    const cpu = await fetchJSON("/cpu");
    const gpu = await fetchJSON("/gpu");
    const ram = await fetchJSON("/ram");
    const power = await fetchJSON("/power");

    document.getElementById("cpuTemp").textContent =
      Math.round(cpu.temperature) + "°C";
    document.getElementById("cpuUsage").textContent =
      Math.round(cpu.usage) + "%";

    document.getElementById("gpuTemp").textContent =
      Math.round(gpu.temperature) + "°C";
    document.getElementById("gpuUsage").textContent =
      Math.round(gpu.usage) + "%";

    document.getElementById("ramUsage").textContent =
      Math.round(ram.usedPercentage) + "%";

    document.getElementById("vramUsage").textContent =
      Math.round(gpu.memory.usedPercentage) + "%";

    document.getElementById("powerUsage").textContent =
      Math.round(power.total) + " W";

  } catch (e) {
    console.error("NZXT CAM not running?", e);
  }
}

setInterval(updateStats, 1000);
updateStats();