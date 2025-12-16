const fs = require('fs');

// Create the file
fs.writeFileSync('welcome.txt', 'Hello Node');

// Read and console.log
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);