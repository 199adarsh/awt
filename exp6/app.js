/*
  FILE STRUCTURE:
  exp6/
  ├── views/
  │   └── students.ejs
  └── app.js

  INSTALLATION:
  cd "d:\TY\06 AWT\exp6"
  npm init -y
  npm install express ejs

  HOW TO RUN:
  node app.js

  HOW TO TEST:
  1. Open browser: http://localhost:3000/students
  2. Verify: Webpage displays student list.
  3. Verify: Terminal logs request method, URL, and timestamp.
*/

const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

// Custom logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const students = [
  { id: 1, name: 'Aarav Patil', branch: 'AI & DS' },
  { id: 2, name: 'Isha Kulkarni', branch: 'AI & DS' },
  { id: 3, name: 'Rohan Deshmukh', branch: 'AI & DS' }
];

app.get('/students', (req, res) => {
  res.render('students', { students });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
