window.nzxt = {
  v1: {
    onMonitoringDataUpdate: (data) => {
      const { cpus, gpus, ram, kraken } = data;
    }
  }
};

function updateStats(data) {
  try {

    document.getElementById("cpuTemp").textContent =
      Math.round(data.cpus.temperature) + "°C";
    document.getElementById("cpuUsage").textContent =
      Math.round(data.cpus.usedPercentage) + "%";

    document.getElementById("gpuTemp").textContent =
      Math.round(data.gpus.temperature) + "°C";
    document.getElementById("gpuUsage").textContent =
      Math.round(data.gpus.usedPercentage) + "%";

    document.getElementById("ramUsage").textContent =
      Math.round(data.ram.usedPercentage) + "%";

    document.getElementById("vramUsage").textContent =
      Math.round(data.gpus.ram) + "%";

  } catch (e) {
    console.error("NZXT CAM not running?", e);
  }
}

setInterval(updateStats, 1000);
updateStats();