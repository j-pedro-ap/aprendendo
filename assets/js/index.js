let trilho = document.getElementById("trilho");
let previaBorder = document.getElementById("previaBorder");
let body = document.querySelector("body");
let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let p = document.querySelector("p");

trilho.addEventListener("click", () => {
  trilho.classList.toggle("dark");
  body.classList.toggle("dark");
  h1.classList.toggle("dark");
  h2.classList.toggle("dark");
  p.classList.toggle("dark");
  previaBorder.classList.toggle("dark");
});
