// Get all buttons and the output div
const buttons = document.getElementsByClassName("btn");
const output = document.getElementsByClassName("entry")[0]; // Get the first element
const clearButton = document.getElementById("clear"); // Assuming a clear button with id="clear"
const equalsButton = document.getElementById("equals"); // Button for "="
// Add click event listener to each button
for (let button of buttons) {
  button.addEventListener("click", function () {
    output.textContent += this.textContent; // Append the button's text to the output div
  });
}

// Add click event listener for the equals button to compute result
if (equalsButton) {
  equalsButton.addEventListener("click", function () {
    try {
      const expression = output.textContent;

     if (expression.includes("+")) {
        // Handle addition
        const [num1, num2] = expression.split("+"). map(Number);
        if (isNaN(num1) || isNaN(num2)) {
          output.textContent = "Error: Invalid numbers";
          return;
        }
        output.textContent = num1 + num2;
      } else if (expression.includes("-")) {
        // Handle addition
        const [num1, num2] = expression.split("-").map(Number);
        if (isNaN(num1) || isNaN(num2)) {
          output.textContent = "Error: Invalid numbers";
          return;
        }
        output.textContent = num1 - num2;
      } else if (expression.includes("*")) {
        // Handle addition
        const [num1, num2] = expression.split("*").map(Number);
        if (isNaN(num1) || isNaN(num2)) {
          output.textContent = "Error: Invalid numbers";
          return;
        }
        output.textContent = num1* num2;
      } else  if (expression.includes("/")) {
        // Handle addition
        const [num1, num2] = expression.split("/").map(Number);
        if (isNaN(num1) || isNaN(num2)) {
          output.textContent = "Error: Invalid numbers";
          return;
        }
        output.textContent = num1 / num2;
      }  else if (expression.includes("%")) {
        // Handle modulus
        const [num1, num2] = expression.split("%").map(Number);
        if (isNaN(num1) || isNaN(num2)) {
          output.textContent = "Error: Invalid numbers";
          return;
        }
        if (num2 === 0) {
          output.textContent = "Error: Cannot divide by zero";
          return;
        }
        output.textContent = num1 % num2;
      }
       else {
        output.textContent = "Error: Use + or %";
      }
    } catch (error) {
      output.textContent = "Error: Invalid input";
    }

  });
}



// Clear the output
if (clearButton) {
  clearButton.addEventListener("click", function () {
    output.textContent = ""; // Reset the output
  });
}

