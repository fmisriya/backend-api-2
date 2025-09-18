const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(bodyParser.json());

const DATA_FILE = './data/students.json';

// GET all students
app.get('/api/students', (req, res) => {
  fs.readFile(DATA_FILE, (err, data) => {
    if (err) return res.status(500).json({ error: 'Cannot read data' });
    const students = JSON.parse(data || '[]');
    res.json(students);
  });
});

// POST a new student
app.post('/api/students', (req, res) => {
  const { name, age, course, year, status } = req.body;
  if (!name || !course || !year || !age || age <= 0) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  fs.readFile(DATA_FILE, (err, data) => {
    const students = JSON.parse(data || '[]');
    const newStudent = {
      id: Date.now(),
      name,
      age,
      course,
      year,
      status: status || 'active',
    };
    students.push(newStudent);
    fs.writeFile(DATA_FILE, JSON.stringify(students, null, 2), (err) => {
      if (err) return res.status(500).json({ error: 'Cannot save data' });
      res.json(newStudent);
    });
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
