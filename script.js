let input = "";
let history = JSON.parse(localStorage.getItem("history")) || [];

function updateDisplay() {
    document.getElementById("display").innerText = input || "0";
}

function press(value) {
    input += value;
    updateDisplay();
}

function clearAll() {
    input = "";
    updateDisplay();
}

function backspace() {
    input = input.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(input);

        // Save history to localStorage
        const record = `${input} = ${result}`;
        history.push(record);

        localStorage.setItem("history", JSON.stringify(history));
        updateHistory();

        input = result.toString();
        updateDisplay();

    } catch (e) {
        input = "";
        document.getElementById("display").innerText = "Error";
    }
}

function sqrt() {
    if (input !== "") {
        input = Math.sqrt(eval(input)).toString();
        updateDisplay();
    }
}

function square() {
    if (input !== "") {
        input = (eval(input) ** 2).toString();
        updateDisplay();
    }
}

function updateHistory() {
    let list = document.getElementById("historyList");
    list.innerHTML = "";

    history.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}

// Load existing history on page start
updateHistory();

//function to clear history

function clearHistory() {
    history = [];
    localStorage.removeItem("history");
    updateHistory();
}


// KEYBOARD SUPPORT
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key)) press(key);              // Numbers
    if (["+", "-", "*", "/"].includes(key)) press(key);  // Operators
    if (key === "Enter") calculate();
    if (key === "Backspace") backspace();
    if (key === ".") press(".");
});
