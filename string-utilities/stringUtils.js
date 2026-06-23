/*
Create the stringUtils.js Module:
○ Define and export the following functions:
■ capitalize(str): Converts the first letter of a string to
uppercase.
■ reverse(str): Reverses the characters in a string.
■ contains(str, substr): Checks if a substring exists within a
string and returns true or false.
*/
// 3. Ensure Reusability:
// ○ Design the module functions to handle edge cases, such as empty
// strings or undefined inputs.

function capitalize(str) {
    if (typeof (str) !== 'string' || str.length === 0) {
        throw new Error("Invalid input please enter a valid string");
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
};
function reverse(str) {
    if (typeof (str) !== 'string' || str.length === 0) {
        throw new Error("Invalid input please enter a valid string");
    }
    return str.split("").reverse().join("");

};
function contains(str, substr) {
    if (typeof (str) != 'string' || typeof (substr) !== 'string') {
        throw new Error("Invalid input please enter a valid string");
    }
    return str.includes(substr);
};
module.exports = {
    capitalize: capitalize,
    reverse: reverse,
    contains: contains
};


