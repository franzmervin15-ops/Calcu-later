const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistory");
const themeToggle = document.getElementById("themeToggle");

let history = JSON.parse(localStorage.getItem("calcuLaterHistory") || "[]");

function appendValue(value) {
    if (display.value === "Error" || display.value === "0") {
        display.value = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}
