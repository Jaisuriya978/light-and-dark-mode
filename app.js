
const body = document.body;
const themeSwitch = document.getElementById("themeSwitch");
const themeStatus = document.getElementById("themeStatus");
const colorTheme = document.getElementById("colorTheme");


const savedMode = localStorage.getItem("theme-mode");
const savedColor = localStorage.getItem("color-theme");

if (savedMode === "dark") {
  body.classList.add("dark-mode");
  themeSwitch.checked = true;
}


if (savedColor) {
  body.classList.add(`theme-${savedColor}`);
  colorTheme.value = savedColor;
} else {
  body.classList.add("theme-blue");
}

updateStatus();


themeSwitch.addEventListener("change", () => {
  body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme-mode",
    body.classList.contains("dark-mode") ? "dark" : "light"
  );
  updateStatus();
});


colorTheme.addEventListener("change", () => {
  body.classList.remove("theme-blue", "theme-green", "theme-purple", "theme-red");

  const selectedTheme = colorTheme.value;
  body.classList.add(`theme-${selectedTheme}`);
  localStorage.setItem("color-theme", selectedTheme);
});


document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key.toLowerCase() === "d") {
    e.preventDefault();
    themeSwitch.click();
  }
});


function updateStatus() {
  const isDark = body.classList.contains("dark-mode");
  themeStatus.textContent = isDark ? "Dark" : "Light";
  themeStatus.className = `badge ${isDark ? "bg-dark" : "bg-secondary"}`;
}
