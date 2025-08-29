const numberInput = document.getElementById('numberInput');
const sendBtn = document.getElementById('send');
const valueSpan = document.getElementById('value');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const colorPicker = document.getElementById('colorPicker');

// Устанавливаем стили через JS
document.body.style.backgroundColor = "black";
document.body.style.fontFamily = "Georgia, serif";
document.body.style.color = "white";
document.body.style.textAlign = "center";
document.body.style.marginTop = "40px";

// input + send
const inputArea = document.querySelector(".input-area");
inputArea.style.marginBottom = "20px";

numberInput.style.padding = "10px";
numberInput.style.borderRadius = "15px";
numberInput.style.border = "1px solid white";
numberInput.style.backgroundColor = "#d3d3d3";
numberInput.style.color = "black";
numberInput.style.fontSize = "16px";
numberInput.style.width = "200px";

sendBtn.style.padding = "10px 20px";
sendBtn.style.marginLeft = "10px";
sendBtn.style.borderRadius = "15px";
sendBtn.style.border = "none";
sendBtn.style.backgroundColor = "#8e7b7bff";
sendBtn.style.color = "white";
sendBtn.style.fontWeight = "bold";
sendBtn.style.cursor = "pointer";

// counter box
const counterBox = document.querySelector(".counter-box");
counterBox.style.backgroundColor = "#2a2a2a";
counterBox.style.borderRadius = "25px";
counterBox.style.display = "inline-flex";
counterBox.style.alignItems = "center";
counterBox.style.justifyContent = "space-between";
counterBox.style.padding = "20px";
counterBox.style.width = "300px";
counterBox.style.marginBottom = "30px";

minusBtn.style.background = "none";
plusBtn.style.background = "none";
minusBtn.style.border = "none";
plusBtn.style.border = "none";
minusBtn.style.color = "white";
plusBtn.style.color = "white";
minusBtn.style.fontSize = "30px";
plusBtn.style.fontSize = "30px";
minusBtn.style.cursor = "pointer";
plusBtn.style.cursor = "pointer";

valueSpan.style.fontSize = "32px";
valueSpan.style.margin = "0 20px";


const colorSection = document.querySelector(".color-section");
colorSection.style.marginTop = "20px";

colorPicker.style.width = "150px";
colorPicker.style.height = "50px";
colorPicker.style.border = "none";
colorPicker.style.cursor = "pointer";

// Логика
let current = 0;

sendBtn.onclick = () => {
  const num = parseInt(numberInput.value);
  if (!isNaN(num)) {
    current = num;
    valueSpan.textContent = current;
  } else {
    alert("Please enter a valid number.");
  }
};

plusBtn.onclick = () => {
  current++;
  valueSpan.textContent = current;
};

minusBtn.onclick = () => {
  current--;
  valueSpan.textContent = current;
};

colorPicker.oninput = () => {
  valueSpan.style.color = colorPicker.value;
};
