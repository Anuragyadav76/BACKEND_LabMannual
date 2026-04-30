const fs = require('fs');


fs.writeFileSync('student.txt', 'Student Log Start\n');


fs.appendFileSync('student.txt', 'Anurag logged in\n');


const data = fs.readFileSync('student.txt', 'utf-8');
console.log(data);

