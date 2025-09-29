let eleInput = document.querySelector("input[type='text']");
let eleButtons = document.querySelectorAll("button");

let text = "";
eleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (event.target.innerHTML == "=") {
      text = eval(text);
      eleInput.value = text;
    } else if (event.target.innerHTML == "AC") {
      text = "";
      eleInput.value = text;
    } else if (event.target.innerHTML == "DEL") {
      text = text.substring(0, text.length - 1);
      eleInput.value = text;
    } else {
      text += event.target.innerHTML;
      eleInput.value = text;
    }
  });
});
