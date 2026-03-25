// Question 4 On button mai text toggle target i.e. ON<=>OFF

import $ from "jquery";

const rootApp = document.getElementById("root");
rootApp.innerHTML = '<button id="toggleBtn">ON</button>';

const button = document.getElementById("toggleBtn");

button.addEventListener("click", function () {
  if (button.textContent === "ON") {
    button.textContent = "OFF";
  } else {
    button.textContent = "ON";
  }
});