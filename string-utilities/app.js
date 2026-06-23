/*. Test the Module in app.js:
○ Import the stringUtils.js module into app.js.
○ Test each function with different string inputs and log the results to
the console*/

const stringUtils = require('./stringUtils');
console.log(stringUtils.capitalize('apple'));
console.log(stringUtils.reverse('peach'));
console.log(stringUtils.contains('apple', 'le'));
console.log(stringUtils.contains('apple', 'sw'));
