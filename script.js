const langSelect = document.getElementById("langSelect");

langSelect.addEventListener("change", () => {
  const lang = langSelect.value;
  if (lang === "ru") {
    document.querySelector(".hero h2").textContent = "Найдите лучшие игровые товары здесь!";
    document.querySelector(".categories h2").textContent = "Категории";
    document.querySelector(".products h2").textContent = "Популярные товары";
  } else if (lang === "en") {
    document.querySelector(".hero h2").textContent = "Find the best gaming items here!";
    document.querySelector(".categories h2").textContent = "Categories";
    document.querySelector(".products h2").textContent = "Popular Products";
  } else {
    document.querySelector(".hero h2").textContent = "Eng mashhur o‘yin tovarlari shu yerda!";
    document.querySelector(".categories h2").textContent = "Kategoriyalar";
    document.querySelector(".products h2").textContent = "Mashhur mahsulotlar";
  }
});
