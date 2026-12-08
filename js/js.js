const form = document.querySelector("#form");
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
}

form.addEventListener("submit", onFormSubmit);
