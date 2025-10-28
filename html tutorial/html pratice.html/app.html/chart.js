document.addEventListener("DOMContentLoaded", () => {
  const currentUser = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users")) || {};
  const logs = (users[currentUser] && users[currentUser].logs) || [];

  if (logs.length > 0) {
    const stressData = logs.map(l => l.stress);
    const labels = logs.map(l => l.date);

    const ctx1 = document.getElementById("stressChart");
    if (ctx1) {
      new Chart(ctx1, {
        type: "line",
        data: {
          labels: labels,
          datasets: [{
            label: "Stress Level",
            data: stressData,
            borderColor: "red",
            fill: false
          }]
        }
      });
    }

    let moodCounts = { happy: 0, neutral: 0, sad: 0, angry: 0 };
    logs.forEach(l => moodCounts[l.mood]++);

    const ctx2 = document.getElementById("moodChart");
    if (ctx2) {
      new Chart(ctx2, {
        type: "pie",
        data: {
          labels: Object.keys(moodCounts),
          datasets: [{
            data: Object.values(moodCounts),
            backgroundColor: ["#2d6a4f", "#95d5b2", "#ffd6a5", "#e63946"]
          }]
        }
      });
    }

    const lastLog = logs[logs.length - 1];
    const suggestion = document.getElementById("suggestionText");
    if (suggestion) {
      if (lastLog.stress > 7) {
        suggestion.innerText = "😰 High stress! Try meditation or deep breathing.";
      } else if (lastLog.stress > 4) {
        suggestion.innerText = "🙂 Moderate stress. Take a short walk!";
      } else {
        suggestion.innerText = "😎 Low stress. Keep up the great work!";
      }
    }
  }
});
