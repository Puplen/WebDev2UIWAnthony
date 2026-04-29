document.addEventListener("DOMContentLoaded", function () {
  const html = document.documentElement;
  const themeButtons = document.querySelectorAll("[data-bs-theme-value]");
  const themeToggleButton = document.getElementById("bd-theme");
  const themeNames = {
    light: "light",
    dark: "dark",
    auto: "auto",
    ocean: "ocean",
    forest: "forest",
    cyber: "cyber",
    midnight: "midnight",
    sunset: "sunset",
    pastel: "pastel",
    og: "og",
  };

  function setTheme(theme) {
    if (theme === "auto") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      html.setAttribute("data-bs-theme", prefersDark ? "dark" : "light");
    } else {
      html.setAttribute("data-bs-theme", theme);
    }

    localStorage.setItem("theme", theme);
    updateButtonText(theme);
  }

  function updateButtonText(theme) {
    if (!themeToggleButton) return;
    themeToggleButton.textContent = "Theme: " + (themeNames[theme] || theme);
  }

  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const theme = button.getAttribute("data-bs-theme-value");
      setTheme(theme);
    });
  });
});
