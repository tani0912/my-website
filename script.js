let isShown = false;
let count=0;
function showMessage() {
  const message = document.getElementById("message");

  if (isShown === false) {
    message.textContent = "You are tani's fav 🌸";
    document.body.style.background = "#d8b4fe";
    isShown = true;
    count++;
  document.getElementById("counter").textContent = `You clicked ${count} times`;
  } else {
    message.textContent = "";
    document.body.style.background = "";
    isShown = false;
  }
}