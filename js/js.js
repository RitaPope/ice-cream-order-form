const form = document.querySelector("#form");
const form2 = document.querySelector("#form2");
let ordersList = [];
function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  dataObject.toppings = data.getAll("toppings");
  ordersList.push(dataObject);
  console.log(dataObject);
  console.log(ordersList);
  form.reset();
  form.classList.add("hidden");
  form2.classList.remove("hidden");
}

// function onForm2Submit(event) {
// 	event.preventDefault();
// 	const data = new FormData(event.target);
// 	const dataObject = Object.fromEntries(data.entries());
// 	console.log(dataObject);
// 	form.reset();
// }

form.addEventListener("submit", onFormSubmit);
// form2.addEventListener("submit", onFormSubmit);
