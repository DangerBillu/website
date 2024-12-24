const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

// Initialize the app
const app = express();
const port = 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors()); // To allow cross-origin requests from the frontend

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',    // Your MySQL host
  user: 'root',         // Your MySQL username
  password: '',         // Your MySQL password
  database: 'jee_marks' // Your database name
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
  } else {
    console.log('Connected to the MySQL database');
  }
});

// Create table if it doesn't exist
db.query(`
  CREATE TABLE IF NOT EXISTS marks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    year INT,
    exam_date DATE,
    shift ENUM('Morning', 'Evening'),
    marks INT
  )
`, (err, result) => {
  if (err) {
    console.error('Error creating table:', err);
  } else {
    console.log('Table created or already exists');
  }
});

// Endpoint to fetch all records
app.get('/marks', (req, res) => {
  const sql = 'SELECT * FROM marks';
  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).send('Error fetching records');
    } else {
      res.json(results);
    }
  });
});

// Endpoint to add a new record
app.post('/marks', (req, res) => {
  const { name, year, exam_date, shift, marks } = req.body;
  const sql = 'INSERT INTO marks (name, year, exam_date, shift, marks) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name, year, exam_date, shift, marks], (err, result) => {
    if (err) {
      res.status(500).send('Error adding record');
    } else {
      res.json({ message: 'Record added successfully!' });
    }
  });
});

// Endpoint to update a record
app.put('/marks/:id', (req, res) => {
  const { name, year, exam_date, shift, marks } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE marks SET name = ?, year = ?, exam_date = ?, shift = ?, marks = ? WHERE id = ?';
  db.query(sql, [name, year, exam_date, shift, marks, id], (err, result) => {
    if (err) {
      res.status(500).send('Error updating record');
    } else {
      res.json({ message: 'Record updated successfully!' });
    }
  });
});

// Endpoint to delete a record
app.delete('/marks/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM marks WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).send('Error deleting record');
    } else {
      res.json({ message: 'Record deleted successfully!' });
    }
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
