import fs from 'fs';

// CREATE
fs.writeFileSync('student.txt', 'Name: Prince\nCourse: B.Tech CSE');
console.log("File created successfully!");

// READ
let data = fs.readFileSync('student.txt', 'utf8');
console.log("File Content:\n" + data);

// UPDATE
fs.appendFileSync('student.txt', '\nCollege: ABESEC');
console.log("File updated successfully!");

// READ UPDATED FILE
data = fs.readFileSync('student.txt', 'utf8');
console.log("Updated Content:\n" + data);

// DELETE
fs.unlinkSync('student.txt');
console.log("File deleted successfully!");

// output

// File created successfully!
// File Content:
// Name: Prince
// Course: B.Tech CSE
// File updated successfully!
// Updated Content:
// Name: Prince
// Course: B.Tech CSE
// College: ABESEC
// File deleted successfully!