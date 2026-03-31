const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteNum() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    display.value = eval(display.value);
}

function validateInput(event) {
    const display = event.target;
    display.value = display.value.replace(/[^0-9]/g, '');
}