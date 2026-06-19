const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");


// 🌙 الوضع الليلي
themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
};


// 🌍 تغيير اللغة
langToggle.onclick = () => {
  const isArabic = document.body.classList.toggle("ar");

  langToggle.textContent = isArabic ? "EN" : "AR";

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = isArabic ? el.dataset.ar : el.dataset.en;
  });
};
