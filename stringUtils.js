// Capitalize first letter of a string
function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) {
    return "";
  }
  return str[0].toUpperCase() + str.slice(1);
}

// Reverse a string
function reverse(str) {
  if (typeof str !== "string") {
    return "";
  }
  return str.split("").reverse().join("");
}

// Check if a substring exists inside a string
function contains(str, substr) {
  if (typeof str !== "string" || typeof substr !== "string") {
    return false;
  }
  return str.includes(substr);
}

// Export all functions
module.exports = { capitalize, reverse, contains };
