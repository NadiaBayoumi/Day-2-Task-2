// Step 1: Gather data
var name = prompt("Enter your name:");
var age = Number(prompt("Enter your age:"));
var experience = Number(prompt("Enter your years of experience:"));
var selfRating = Number(prompt("Rate yourself from 1 to 10:"));

// Step 2: Determine job category
var jobCategory = "";

if (experience < 2) {
  jobCategory = "Junior";
} else if (experience >= 2 && experience <= 5) {
  jobCategory = "Mid-Level";
} else if (experience > 5 && experience <= 10) {
  jobCategory = "Senior";
} else {
  jobCategory = "Expert";
}

// Step 3: Check performance 
var performance = "";

switch (true) {
  case (selfRating >= 9):
    performance = "Excellent";
    break;
  case (selfRating >= 7 && selfRating <= 8):
    performance = "Good";
    break;
  case (selfRating >= 5 && selfRating <= 6):
    performance = "Average";
    break;
  default:
    performance = "Needs Improvement";
}

// Step 4: Salary calculation
var baseSalary = 10000;
var bonusPercent = 0;

if (experience < 2) {
  bonusPercent = 0.10;
} else if (experience >= 3 && experience <= 5) {
  bonusPercent = 0.15;
} else if (experience > 5) {
  bonusPercent = 0.20;
}

var bonusAmount = baseSalary * bonusPercent;
var finalSalary = baseSalary + bonusAmount;

// Step 5: Work shift
let currentHour = new Date().getHours();
let shift = (currentHour >= 9 && currentHour < 18) ? "Day Shift" : "Night Shift";

// Step 6: Display result
var report = `
Name: ${name}
Age: ${age}
Experience: ${experience} years
Job Category: ${jobCategory}
Performance: ${performance}
Base Salary: ${baseSalary}
Bonus: ${bonusAmount}
Final Salary: ${finalSalary}
Shift: ${shift}
`;

console.log(report);
alert(report);

let resultEl = document.getElementById("result");
if (resultEl) {
  resultEl.innerText = report;
}