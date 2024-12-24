from flask import Flask, request, jsonify, render_template
import mysql.connector

app = Flask(__name__)

# Database connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="arnav",
    database="jee"
)
cursor = db.cursor()

@app.route('/')
def home():
    return render_template('secret.html')

@app.route('/submit', methods=['POST'])
def submit_marks():
    name = request.form['name']
    year = request.form['year']
    exam_date = request.form['exam_date']
    shift = request.form['shift']
    marks = request.form['marks']

    query = "INSERT INTO marks (name, year, exam_date, shift, marks) VALUES (%s, %s, %s, %s, %s)"
    values = (name, year, exam_date, shift, marks)
    cursor.execute(query, values)
    db.commit()

    return jsonify({'status': 'success', 'message': 'Marks submitted successfully!'})

if __name__ == '__main__':
    app.run(debug=True)
