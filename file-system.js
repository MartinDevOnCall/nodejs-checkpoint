const fs = require('fs');

const FILE_NAME = 'welcome.txt';

// The brief's step 2 says to read from "hello.txt", but step 1 has us create
// "welcome.txt" — reading back the file this script just wrote, since
// reading a file nothing ever created would just throw ENOENT.
fs.writeFileSync(FILE_NAME, 'Hello Node\n');

const content = fs.readFileSync(FILE_NAME, 'utf8');
console.log(content);
