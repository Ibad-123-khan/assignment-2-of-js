
// Assignment #2: Data Types & Type Conversion


// Step 1: Create Variables for Different Data Types

// String
let studentName = "Ibad Ullah";

// Number
let age = 18;

// Boolean
let isStudent = true;

// Undefined
let course;

// Null
let emptyValue = null;


// Step 2: Check Data Types Using typeof

console.log("String:", typeof studentName);

console.log("Number:", typeof age);

console.log("Boolean:", typeof isStudent);

console.log("Undefined:", typeof course);

console.log("Null:", typeof emptyValue);


// Step 3: Type Conversion


// Convert String to Number
let stringNumber = "25";

let convertedNumber = Number(stringNumber);

console.log("String to Number:", convertedNumber);

console.log("Type:", typeof convertedNumber);


// Convert Number to String
let myNumber = 100;

let convertedString = String(myNumber);

console.log("Number to String:", convertedString);

console.log("Type:", typeof convertedString);


// Convert String to Boolean
let myString = "true";

let convertedBoolean = Boolean(myString);

console.log("String to Boolean:", convertedBoolean);

console.log("Type:", typeof convertedBoolean);


// Step 4: Print All Converted Values

console.log("Converted Number:", convertedNumber);

console.log("Converted String:", convertedString);

console.log("Converted Boolean:", convertedBoolean);


// Step 5: Convert Non-Numeric String to Number

let text = "abc";

let result = Number(text);

console.log("ABC to Number:", result);

console.log("Type:", typeof result);

// Observation: Number("abc") returns NaN because
// "abc" cannot be converted into a valid number.


// Step 6: Convert 0 and 1 into Boolean

let zero = Boolean(0);

let one = Boolean(1);

console.log("Boolean of 0:", zero);

console.log("Boolean of 1:", one);

// Observation:
// Boolean(0) returns false.
// Boolean(1) returns true.
