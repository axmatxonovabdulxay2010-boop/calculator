let display = document.getElementById("display");

/* Mode switch */
function toggleMode() {
    let body = document.body;
    body.classList.toggle("dark");
    body.classList.toggle("light");
}

/* Hisoblash funksiyalari */
function press(num) {
    display.value += num;
}

function clearDisplay() {
    display.value = "";
}

function delChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Xato!";
    }
}
