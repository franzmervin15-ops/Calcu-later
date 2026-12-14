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

function evaluateExpression(expression) {
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        throw new Error("Invalid input");
    }

    let index = 0;

    function skipWhitespace() {
        while (/\s/.test(expression[index])) index += 1;
    }

    function parseNumber() {
        skipWhitespace();
        const match = expression.slice(index).match(/^(?:\d+\.?\d*|\.\d+)/);
        if (!match) throw new Error("Invalid number");
        index += match[0].length;
        return Number(match[0]);
    }

    function parseFactor() {
        skipWhitespace();
        if (expression[index] === "+") {
            index += 1;
            return parseFactor();
        }
        if (expression[index] === "-") {
            index += 1;
            return -parseFactor();
        }
        if (expression[index] === "(") {
            index += 1;
            const value = parseExpression();
            skipWhitespace();
            if (expression[index] !== ")") throw new Error("Missing parenthesis");
            index += 1;
            return value;
        }
        return parseNumber();
    }

    function parseTerm() {
        skipWhitespace();
        let value = parseFactor();
        while (expression[index] === "*" || expression[index] === "/") {
            const operator = expression[index++];
            const next = parseFactor();
            value = operator === "*" ? value * next : value / next;
        }
        return value;
    }

    function parseExpression() {
        skipWhitespace();
        let value = parseTerm();
        while (expression[index] === "+" || expression[index] === "-") {
            const operator = expression[index++];
            const next = parseTerm();
            value = operator === "+" ? value + next : value - next;
        }
        return value;
    }

    const result = parseExpression();
    skipWhitespace();
    if (index !== expression.length) throw new Error("Invalid expression");
    if (!Number.isFinite(result)) throw new Error("Invalid calculation");
    return result;
}

function calculate() {
    if (!display.value) return;

    try {
        const expression = display.value;
        const result = evaluateExpression(expression);
        display.value = String(Number.isInteger(result) ? result : Number(result.toFixed(10)));
        history.unshift({ expression, result: display.value });
        history = history.slice(0, 10);
        localStorage.setItem("calcuLaterHistory", JSON.stringify(history));
        renderHistory();
    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", (event) => {
    if (/^[0-9.+\-*/()]$/.test(event.key)) {
        appendValue(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteLast();
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});

function renderHistory() {
    historyList.replaceChildren();

    history.forEach((item) => {
        const entry = document.createElement("li");
        entry.textContent = `${item.expression} = ${item.result}`;
        historyList.appendChild(entry);
    });
}

clearHistoryButton.addEventListener("click", () => {
    history = [];
    localStorage.removeItem("calcuLaterHistory");
    renderHistory();

    const savedTheme = localStorage.getItem("calcuLaterTheme");
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
        localStorage.setItem("calcuLaterTheme", theme);
    });
});

renderHistory();
