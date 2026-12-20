const toggleBtn = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  toggleBtn.setAttribute("aria-checked", String(isDark));
  statusText.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);

toggleBtn.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
