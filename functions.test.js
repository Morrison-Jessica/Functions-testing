//  ==== imports functions ==== 
const { reverseString, isPalindrome, capitalizeWords, countVowels } = require("./functions");  

//  ==================== 
// 1. reverseString tests
//  ====================
test("reverses a word", () => {
  expect(reverseString("cat")).toBe("tac"); // normal test
});

test("reverses an empty string", () => {
  expect(reverseString("")).toBe(""); // tests other
});

test("throws error on non-string input", () => {
  expect(() => reverseString(123)).toThrow("Input must be a string"); // wrong type
});

//  ====================
// 2. isPalindrome tests
//  ====================
test("detects palindrome", () => {
  expect(isPalindrome("racecar")).toBe(true); // normal test
});

test("detects non-palindrome", () => {
  expect(isPalindrome("hello")).toBe(false); // non-palindrome test
});

test("ignores case in palindrome", () => {
  expect(isPalindrome("RaceCar")).toBe(true); // tests if mixed
});

test("empty string is considered palindrome", () => {
  expect(isPalindrome("")).toBe(true); // tests other
});

//  ====================
// 3. capitalizeWords tests
//  ====================
test("capitalizes each word", () => {
  expect(capitalizeWords("hello world")).toBe("Hello World"); // normal test
});

test("handles numbers and symbols", () => {
  expect(capitalizeWords("123 abc!")).toBe("123 Abc!"); // tests other
});

test("already capitalized words stay correct", () => {
  expect(capitalizeWords("Hello World")).toBe("Hello World"); // tests other
});

//  ====================
// 4. countVowels tests
//  ====================
test("counts vowels in banana", () => {
  expect(countVowels("banana")).toBe(3); // normal test
});

test("returns 0 when no vowels", () => {
  expect(countVowels("rhythm")).toBe(0); // tests other
});

test("counts both uppercase and lowercase vowels", () => {
  expect(countVowels("AeIoU")).toBe(5); // tests other
});

test("handles empty string", () => {
  expect(countVowels("")).toBe(0); // tests other
});

test("throws error for non-string input", () => {
  expect(() => countVowels(null)).toThrow("Input must be a string"); // wrong type
});
