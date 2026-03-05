const ratingDiv = document.querySelector(".rating");
const successDiv = document.querySelector(".success");
const list = ratingDiv.querySelectorAll("ul li");
const submitButton = ratingDiv.querySelector("button[type='submit']");
const selected = successDiv.querySelector(".selected");
let storeSelected;
function handleToggle(e) {
  list.forEach((ls) => ls.classList.remove("active"));
  e.target.classList.add("active");

  const num = parseInt(e.target.textContent);
  storeSelected = num;
}
function handleSubmit() {
  if (storeSelected) {
    ratingDiv.classList.add("hide");
    successDiv.classList.remove("hide");
    selected.textContent = storeSelected;
  }
}
submitButton.addEventListener("click", handleSubmit);
list.forEach((ls) => ls.addEventListener("click", handleToggle));
