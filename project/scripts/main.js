const today = new Date();
const currentYear = today.getFullYear();


document.getElementById("currentyear").textContent = currentYear;


document.getElementById("lastModified").textContent = document.lastModified;

const hamButton = document.querySelector("#menu");
const navigation = document.querySelector("#primary-navigation");


hamButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  hamButton.classList.toggle("open");
  hamButton.setAttribute("aria-expanded", String(navigation.classList.contains("open"))
  );
});