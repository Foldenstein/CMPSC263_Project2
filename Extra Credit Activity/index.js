// Part 1: JavaScript Basics
// Objective: Create variables of different data types and print them
let score = 100;
let temperature = 36.6;
let greeting = "Hello, JavaScript!";
let isLearningFun = true;

console.log("Score:", score);
console.log("Temperature:", temperature);
console.log("Greeting:", greeting);
console.log("Is learning fun?", isLearningFun);

// Objective: Create an object and an array, then access and modify their elements
let student = {
    name: "Kenneth",
    age: 22,
    subjects: ["Math", "Science", "English"]
}

student.isGraduated = false; // Adding a new property

let primeNumbers = [2, 3, 5, 7, 11];
primeNumbers[1] = 4;
console.log(primeNumbers[1], "Mistake detected");
primeNumbers[1] = 3;
console.log(primeNumbers);

// Objective: Perform operations using different operators and understand their results
let x = 3;
let y = 2;

let sum = x + y;
let product = x * y;
let modulus = x % y;

console.log("Sum:", sum);
console.log("Product:", product);
console.log("Modulus:", modulus);

console.log("Is x greater than y?", x > y);
console.log("Is x equal to y?", x == y);
console.log("Is x less than y?", x < y);

console.log("Logical AND:", true && false);
console.log("Logical OR:", true || false);
console.log("Logical NOT:", !true);

// Objective: Write conditional statements and loops using control flow operators
if (score > 50) {
    console.log("Great Job!");
} else {
    console.log("Keep Trying!");
}

for (let i = 0; i < 5; i++) {
    console.log(primeNumbers[i])
}

while (score > 0) {
    score -= 1;
}

// Objective: Understand JS functions
function eventCountdown(eventDate) {
const now = new Date();
const event = new Date(eventDate);
const timeDiff = event - now;
let seconds = Math.floor(timeDiff / 1000);
let minutes = Math.floor(seconds / 60);
let hours = Math.floor(minutes / 60);
let days = Math.floor(hours / 24);
hours %= 24;
minutes %= 60;
seconds %= 60;
return `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds remaining
until the event.`;
}
const countdownMessage = eventCountdown('December 31, 2026 23:59:59');
console.log(countdownMessage); // Outputs the time remaining until New Year's Eve 2026

/* The function of this code is to calculate the time remaining from now to New Year's Eve
2026. It does this by taking the date and time of New Year's Eve 2026. Use the object Date()
on the input to easily calculate the time difference. After calculating the time difference.
The code takes the result which is in milliseconds and divide it by 1000 to get how many 
seconds till New Year's Eve 2026. Do the same for minutes, hours, and days. Then do modulus
to get the remaining time for each to properly display the countdown.*/

function swap(a,b,c){
    let temp1 = a;
    let temp2 = b;
    let temp3 = c;
    a = temp3;
    b = temp1;
    c = temp2;
    return [a,b,c];
}

function findLongestWord(sentence) {
    const words = sentence.split(' '); // words is an array of all the words in the sentence
    result = "";
    while (words.length > 1) {
        let word = words.pop();
        if (result.length < word.length) {
            result = word;
        }
    }
    return result;
}

// Example usage:
console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));
// your function should output the correct longest word