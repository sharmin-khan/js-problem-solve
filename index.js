// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // Output: "olleh"

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
} 
console.log(countVowels("programming")); // Output: 3 

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
} 
console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false    

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

function findMaxNumber(arr) {
  return Math.max(...arr);
} 
console.log(findMaxNumber([5, 1, 9, 3])); // Output: 9

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

function removeDuplicates(arr) {
  return [...new Set(arr)];
} 
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // Output: [1, 2, 3, 4]

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

function sumOfArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
} 
console.log(sumOfArray([1, 2, 3, 4])); // Output: 10

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

function findEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
} 
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]  

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

function capitalizeFirstLetter(str) {
  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
} 
console.log(capitalizeFirstLetter("hello world")); // Output: "Hello World"

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}   
console.log(factorial(5)); // Output: 120


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

function pingPongChallenge() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}   

pingPongChallenge(); // Output: 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16, 17, Ping, 19, Pong

// Problem 11: Find the Second Largest Number in an Array
//  Ekta function likho ja ekta array er moddhe theke second largest number ber korbe.

// Input: [10, 5, 8, 20, 15]
// Output: 15

function secondLargest(arr) {
  let uniqueArr = [...new Set(arr)];

  uniqueArr.sort((a, b) => a - b);

  return uniqueArr[uniqueArr.length - 2];
}

console.log(secondLargest([10, 5, 8, 20, 15])); // Output: 15

// Problem 12: Merge Two Arrays and Remove Duplicates
// Input: [1, 2, 3], [2, 3, 4, 5]
// Output: [1, 2, 3, 4, 5]
function mergeAndRemoveDuplicates(arr1, arr2) {
  let mergedArray = [...arr1, ...arr2];
  return [...new Set(mergedArray)];
}      
console.log(mergeAndRemoveDuplicates([1, 2, 3], [2, 3, 4, 5])); // Output: [1, 2, 3, 4, 5]