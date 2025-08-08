// --- JAVASCRIPT LOGIC ---

// Get the display element from the DOM
const display = document.getElementById('display');

/**
 * Appends a given value to the calculator's display screen.
 * @param {string} value - The character or number to add to the display.
 */
function appendToDisplay(value) {
    // Concatenate the new value to the existing value in the display
    display.value += value;
}

/**
 * Clears the entire display screen.
 */
function clearDisplay() {
    display.value = '';
}

/**
 * Deletes the last character from the display.
 * Useful for correcting mistakes.
 */
function deleteLast() {
    // Use slice to get a substring from the beginning to the second-to-last character
    display.value = display.value.slice(0, -1);
}

/**
 * Calculates the mathematical expression currently in the display.
 * Uses the eval() function for simplicity.
 */
function calculateResult() {
    try {
        // The eval() function evaluates a string as JavaScript code.
        // For a simple calculator, it's a quick way to compute the result.
        // Note: eval() can be a security risk in complex applications if it
        // can execute arbitrary user-provided code, but it's safe here.
        const result = eval(display.value.replace(/--/g, '+'));

        // Check if the result is a valid number before displaying
        if (isNaN(result) || !isFinite(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        // If eval() fails (e.g., "5++2" or "5/0"), display an error message.
        display.value = 'Error';
    }
}

// --- KEYBOARD SUPPORT ---
// Add an event listener to the document to handle keyboard inputs.
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent default form submission on Enter
        calculateResult();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});
