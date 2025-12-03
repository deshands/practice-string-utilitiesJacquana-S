const stringUtils = require("./stringUtils");

// Test capitalize()
console.log("Capitalize Tests:");
console.log(stringUtils.capitalize("hello"));     // Hello
console.log(stringUtils.capitalize("world"));     // World
console.log(stringUtils.capitalize(""));          // ""
console.log(stringUtils.capitalize(123));         // ""

// Test reverse()
console.log("\nReverse Tests:");
console.log(stringUtils.reverse("hello"));        // olleh
console.log(stringUtils.reverse("JavaScript"));   // tpircSavaJ
console.log(stringUtils.reverse(""));             // ""
console.log(stringUtils.reverse(null));           // ""

// Test contains()
console.log("\nContains Tests:");
console.log(stringUtils.contains("hello", "ell")); // true
console.log(stringUtils.contains("world", "cat")); // false
console.log(stringUtils.contains("JavaScript", "Script")); // true
console.log(stringUtils.contains("test", 123)); // false
