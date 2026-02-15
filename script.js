const button = document.getElementById("toggleButton");
const fact = document.getElementById("origin");

button.addEventListener("click", function () {
  fact.classList.toggle("hidden");
});
