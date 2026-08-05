// ==========================
// JavaScript Calculator
// ==========================

// Stores all calculations
const calculationHistory = [];

/**
 * Saves calculations to history.
 */
function saveCalculation(operation, num1, num2, result) {
    calculationHistory.push({
        operation,
        firstNumber: num1,
        secondNumber: num2,
        result
    });
}

/**
 * Addition
 */
function add(num1, num2) {
    const result = num1 + num2;
    saveCalculation("Addition", num1, num2, result);
    return result;
}

/**
 * Subtraction
 */
function subtract(num1, num2) {
    const result = num1 - num2;
    saveCalculation("Subtraction", num1, num2, result);
    return result;
}

/**
 * Multiplication
 */
function multiply(num1, num2) {
    const result = num1 * num2;
    saveCalculation("Multiplication", num1, num2, result);
    return result;
}

/**
 * Division
 */
function divide(num1, num2) {

    if (num2 === 0) {
        const message = "Error: Cannot divide by zero.";
        saveCalculation("Division", num1, num2, message);
        return message;
    }

    const result = num1 / num2;
    saveCalculation("Division", num1, num2, result);

    return result;
}

/**
 * Displays calculation history.
 */
function displayHistory() {

    console.log("\n===== CALCULATION HISTORY =====");

    if (calculationHistory.length === 0) {
        console.log("No calculations performed.");
        return;
    }

    calculationHistory.forEach((calculation, index) => {
        console.log(
            `${index + 1}. ${calculation.operation}: ${calculation.firstNumber} and ${calculation.secondNumber} = ${calculation.result}`
        );
    });

}

// ==========================
// Test Calculations
// ==========================

console.log("Addition:", add(12, 8));
console.log("Subtraction:", subtract(20, 5));
console.log("Multiplication:", multiply(9, 4));
console.log("Division:", divide(45, 5));
console.log("Division:", divide(8, 0));

displayHistory();