// JavaScript and DOM Manipulation Project
// This script demonstrates various JavaScript concepts and DOM interactions

// ==========================================
// Part 1: Variable declarations and conditionals
// ==========================================

// Declare variables
let userName = "John Doe";
let userAge = 25;
let isStudent = true;

// Conditional statements
if (userAge >= 18) {
    console.log(`${userName} is an adult.`);
} else {
    console.log(`${userName} is a minor.`);
}

if (isStudent) {
    console.log(`${userName} is a student.`);
} else {
    console.log(`${userName} is not a student.`);
}

// More complex conditional with else if
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// ==========================================
// Part 2: Custom Functions
// ==========================================

// Function 1: Greet user
function greetUser(name) {
    return `Hello, ${name}! Welcome to our website.`;
}

// Function 2: Calculate sum of two numbers
function calculateSum(a, b) {
    return a + b;
}

// ==========================================
// Part 3: Loop Examples
// ==========================================

// Loop 1: For loop to iterate through an array
function displayArrayItems() {
    const fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
    const listElement = document.getElementById("array-list");
    listElement.innerHTML = ""; // Clear previous items

    for (let i = 0; i < fruits.length; i++) {
        const listItem = document.createElement("li");
        listItem.textContent = fruits[i];
        listElement.appendChild(listItem);
    }
}

// Loop 2: While loop for countdown
function countdown() {
    let count = 10;
    const outputElement = document.getElementById("countdown-output");
    outputElement.textContent = "";

    while (count > 0) {
        outputElement.textContent += count + " ";
        count--;
    }
    outputElement.textContent += "Blast off!";
}

// ==========================================
// Part 4: DOM Interactions
// ==========================================

// DOM Interaction 1: Change text content
document.getElementById("change-text-button").addEventListener("click", function() {
    const nameInput = document.getElementById("name-input").value;
    const dynamicText = document.getElementById("dynamic-text");

    if (nameInput.trim() !== "") {
        dynamicText.textContent = `Hello, ${nameInput}! Thanks for visiting.`;
    } else {
        dynamicText.textContent = "Please enter your name first.";
    }
});

// DOM Interaction 2: Toggle visibility
document.getElementById("toggle-visibility-button").addEventListener("click", function() {
    const toggleDiv = document.getElementById("toggle-div");
    if (toggleDiv.style.display === "none") {
        toggleDiv.style.display = "block";
    } else {
        toggleDiv.style.display = "none";
    }
});

// DOM Interaction 3: Add dynamic list item
document.getElementById("add-item-button").addEventListener("click", function() {
    const dynamicList = document.getElementById("dynamic-list");
    const newItem = document.createElement("li");
    newItem.textContent = `Item ${dynamicList.children.length + 1}`;
    dynamicList.appendChild(newItem);
});

// Additional event listeners for Part 2 functions
document.getElementById("greet-button").addEventListener("click", function() {
    const greetOutput = document.getElementById("greet-output");
    greetOutput.textContent = greetUser("Visitor");
});

document.getElementById("calculate-button").addEventListener("click", function() {
    const calculateOutput = document.getElementById("calculate-output");
    const sum = calculateSum(15, 27);
    calculateOutput.textContent = `15 + 27 = ${sum}`;
});

// Initialize loops on page load
window.onload = function() {
    displayArrayItems();
    countdown();
};  