document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  // Handle login/signup
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!username || !password) {
        alert("Please fill all fields");
        return;
      }

      // Get existing users
      let users = JSON.parse(localStorage.getItem("users")) || {};

      if (!users[username]) {
        // New signup
        users[username] = { password: password, logs: [] };
        alert("Signup successful! Welcome " + username);
      } else {
        // Login check
        if (users[username].password !== password) {
          alert("Invalid password!");
          return;
        }
        alert("Welcome back, " + username + "!");
      }

      // Save users and session
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", username);

      window.location.href = "index.html";
    });
  }

  // Protect pages (index.html, log.html)
  const restrictedPages = ["index.html", "log.html"];
  if (restrictedPages.some(page => window.location.href.includes(page))) {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      alert("Please login first!");
      window.location.href = "login.html";
    }
  }

  // Handle mood form
  const form = document.getElementById("moodForm");
  if (form) {
    let selectedMood = null;

    document.querySelectorAll(".mood-options button").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedMood = btn.getAttribute("data-mood");
        alert("Mood selected: " + selectedMood);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const stress = document.getElementById("stress").value;
      const currentUser = localStorage.getItem("currentUser");

      if (!currentUser) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
      }
      if (!selectedMood) {
        alert("Please select a mood!");
        return;
      }

      const log = {
        date: new Date().toLocaleDateString(),
        mood: selectedMood,
        stress: stress
      };

      let users = JSON.parse(localStorage.getItem("users")) || {};
      users[currentUser].logs.push(log);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Log saved successfully!");
      window.location.href = "index.html";
    });
  }
});
