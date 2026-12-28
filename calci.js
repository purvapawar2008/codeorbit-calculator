
/* Get calculator elements */
const display = document.getElementById("display");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll(".btn");

/* Calculator Variables */
let currentInput = "0";
let previousInput = null;
let currentOperator = null;
let waitingForNextInput = false;
let hasError = false;

/* Update calculator display */
function updateDisplay() {
    display.value = currentInput;
}

/* Update the small expression text */
function updateExpression(text) {
    expression.textContent = text;
}

/* Reset calculator after an error */
function resetError() {
    if (hasError) {
        currentInput = "0";
        previousInput = null;
        currentOperator = null;
        waitingForNextInput = false;
        hasError = false;
        updateExpression("Ready to calculate");
    }
}

/* Handle number button clicks */
function inputNumber(number) {
    resetError();

    if (waitingForNextInput) {
        currentInput = number;
        waitingForNextInput = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else if (currentInput.length < 15) {
        currentInput += number;
    }

    updateDisplay();
}

/* Handle decimal point */
function inputDecimal() {
    resetError();

    if (waitingForNextInput) {
        currentInput = "0.";
        waitingForNextInput = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

/* Select mathematical operator */
function chooseOperator(operator) {
    if (hasError) return;

    if (currentOperator && !waitingForNextInput) {
        calculateResult();

        if (hasError) return;
    }

    previousInput = parseFloat(currentInput);
    currentOperator = operator;
    waitingForNextInput = true;

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    updateExpression(previousInput + " " + symbols[operator]);
}

/* Perform the selected calculation */
function calculateResult() {
    if (currentOperator === null || previousInput === null) {
        return;
    }

    const secondInput = parseFloat(currentInput);
    let result;

    // Perform addition
    if (currentOperator === "+") {
        result = previousInput + secondInput;
    }

    // Perform subtraction
    else if (currentOperator === "-") {
        result = previousInput - secondInput;
    }

    // Perform multiplication
    else if (currentOperator === "*") {
        result = previousInput * secondInput;
    }

    // Perform division and prevent division by zero
    else if (currentOperator === "/") {
        if (secondInput === 0) {
            showError("Cannot divide by 0");
            return;
        }

        result = previousInput / secondInput;
    }

    // Check for invalid calculation results
    if (!Number.isFinite(result)) {
        showError("Invalid calculation");
        return;
    }

    // Round the result to avoid floating-point display issues
    result = Number(result.toPrecision(12));

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    updateExpression(
        previousInput + " " +
        symbols[currentOperator] + " " +
        secondInput + " ="
    );

    currentInput = String(result);
    previousInput = null;
    currentOperator = null;
    waitingForNextInput = true;

    updateDisplay();
}

/* Display an error message */
function showError(message) {
    currentInput = message;
    previousInput = null;
    currentOperator = null;
    waitingForNextInput = true;
    hasError = true;

    updateDisplay();
    updateExpression("Please try again");
}

/* Clear all calculator values */
function clearCalculator() {
    currentInput = "0";
    previousInput = null;
    currentOperator = null;
    waitingForNextInput = false;
    hasError = false;

    updateDisplay();
    updateExpression("Ready to calculate");
}

/* Delete the last entered digit */
function deleteLastDigit() {
    if (hasError) {
        clearCalculator();
        return;
    }

    if (waitingForNextInput) return;

    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }

    if (currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

/* Convert the current number into percentage */
function calculatePercentage() {
    resetError();

    currentInput = String(
        Number(currentInput) / 100
    );

    waitingForNextInput = true;
    updateDisplay();
    updateExpression("Percentage");
}

/* Change positive number to negative and vice versa */
function toggleSign() {
    resetError();

    if (Number(currentInput) !== 0) {
        currentInput = String(Number(currentInput) * -1);
    }

    updateDisplay();
}

/* Handle all calculator button clicks */
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === "number") {
            inputNumber(value);
        }

        else if (action === "decimal") {
            inputDecimal();
        }

        else if (action === "operator") {
            chooseOperator(value);
        }

        else if (action === "equals") {
            calculateResult();
        }

        else if (action === "clear") {
            clearCalculator();
        }

        else if (action === "delete") {
            deleteLastDigit();
        }

        else if (action === "percent") {
            calculatePercentage();
        }

        else if (action === "sign") {
            toggleSign();
        }

    });

});

/* Support keyboard input */
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
    }

    else if (key === ".") {
        inputDecimal();
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        calculateResult();
    }

    else if (key === "Backspace") {
        deleteLastDigit();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

    else if (key === "%") {
        calculatePercentage();
    }

    else {
        return;
    }

    event.preventDefault();

});

/* Initialize calculator */
updateDisplay();
