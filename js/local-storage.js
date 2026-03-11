const addnumbertols = () => {
  const number = Math.ceil(Math.random() * 100);
  console.log(number);
  localStorage.setItem("number", number);
};
const setobjtols = () => {
  const costomer = { name: "jubayer", product: 3, price: 57 };
  const costomerJSON = JSON.stringify(costomer);
  localStorage.setItem("costomer", costomerJSON);
};
const readobjfromls = () => {
  const costomerJSON = localStorage.getItem("costomer");
  const costomer = JSON.parse(costomerJSON);
  console.log(costomer.name);
};
