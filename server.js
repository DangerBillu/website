const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Enable CORS
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",  // Replace with your MySQL username
  password: "arnav",  // Replace with your MySQL password
  database: "jee_marks", // Replace with your database name
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
  } else {
    console.log("Connected to the database.");
  }
});

// Route to add a new marks record
app.post("/marks", (req, res) => {
  const { name, year, exam_date, shift, marks } = req.body;
  const query = "INSERT INTO marks (name, year, exam_date, shift, marks) VALUES (?, ?, ?, ?, ?)";
  db.query(query, [name, year, exam_date, shift, marks], (err, result) => {
    if (err) {
      console.error("Error inserting record:", err);
      return res.status(500).send("Error inserting record");
    }
    res.json({ message: "Record added successfully!" });
  });
});

// Route to get all marks records
app.get("/marks", (req, res) => {
  const query = "SELECT * FROM marks";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error retrieving records:", err);
      return res.status(500).send("Error retrieving records");
    }
    res.json(results);
  });
});

// Route to edit a marks record
app.put("/marks/:id", (req, res) => {
  const { name, year, exam_date, shift, marks } = req.body;
  const { id } = req.params;
  const query = "UPDATE marks SET name = ?, year = ?, exam_date = ?, shift = ?, marks = ? WHERE id = ?";
  db.query(query, [name, year, exam_date, shift, marks, id], (err, result) => {
    if (err) {
      console.error("Error updating record:", err);
      return res.status(500).send("Error updating record");
    }
    res.json({ message: "Record updated successfully!" });
  });
});

// Route to delete a marks record
app.delete("/marks/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM marks WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting record:", err);
      return res.status(500).send("Error deleting record");
    }
    res.json({ message: "Record deleted successfully!" });
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
