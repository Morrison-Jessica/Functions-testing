// 1. Reverse a string
function reverseString(str) {
    // validate input type, throw error if not
    if (typeof str !== "string") throw new Error("Input must be a string");
    // split string to array of characters, reverse, join back to string
    return str.split("").reverse().join("");
  }
  
// 2. Palindrome check
function isPalindrome(str) {
    // validate input type, throw error if not
    if (typeof str !== "string") throw new Error("Input must be a string");
    // convert all to lowercase
    let normalized = str.toLowerCase();
    // reverse
    let reversed = reverseString(normalized);
    // compare original vs reversed
    return normalized === reversed;
}

// 3. Capitalize words
function capitalizeWords(str) {
    // validate input type, throw error if not
    if (typeof str !== "string") throw new Error("Input must be a string");
    // regex (\b\w) to find 1st char in each word & replace with uppercase 
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

// 4. Count vowels
function countVowels(str) {
    // validate input type, throw error if not
    if (typeof str !== "string") throw new Error("Input must be a string");
    // regex [vowels] & g (global) & i (ignore case) finds all vowels
    let matches = str.match(/[aeiou]/gi);
    // if match, return # of or 0
    return matches ? matches.length : 0;
}

// exports functions for testing
module.exports = { reverseString, isPalindrome, capitalizeWords, countVowels };
