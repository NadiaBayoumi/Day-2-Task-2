// Step 1: Ask the user
var name = prompt("What is your name?");
var birthYear = prompt("What is your birth year?");
var isStudent = confirm("Are you a student?");

// Step 2: Process the input
var currentYear = new Date().getFullYear();
var age = currentYear - Number(birthYear);
var category = "";

if (age < 13) {
  category = "Kid";
} else if (age >= 13 && age <= 17) {
  category = "Teen";
} else if (age >= 18 && age <= 59) {
  category = "Adult";
} else {
  category = "Senior";
}

var message = `Hello ${name}, you are ${age} years old 
Category: ${category}.`;

if (isStudent) {
  message += "\nDon't forget to study hard!";
}

// Step 3: Show output
console.log(message);           // Console
alert(message);                 // Alert

// Check if element with id="result" exists before updating
var resultElement = document.getElementById("result");
if (resultElement) {
  resultElement.innerText = message;
}