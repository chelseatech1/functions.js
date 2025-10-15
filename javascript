// String Manipulation Functions
// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function CountCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentences) {
  return sentences
    .split("")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

// Array Functions
// Find Maximum Value
function findMax(arr) {
  return Math.max(...arr);
}

// Find Manimum Value
function findMax(...arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduced((total, num) => total + num, 0);
}

// Filter Array (Example: keep only numbers > 10)
function filterArray(arr) {
  return arr.filter((num) => num > 10);
}

// 'Mathematical Functions'
// Factorial
function factorial(n) {
  if (n == 0 || n == 1) return 1;
  return n * factorial(n - 1);
}

//Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}

console.log(reverseString("hello")); // "olleh"
console.log(CountCharacters("Chelsea")); // 7
console.log(capitalizeWords("Welcome to js")); // "Welcome To Js"
console.log(findMax([2, 9, 5, 15, 3])); // 15
console.log(findMin([2, 9, 5, 15, 3])); // 2
console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log(filterArray([3, 12, 8, 25, 9])); // [12, 25]
console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]
