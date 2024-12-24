from flask import Flask, request, jsonify, render_template
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="arnav",
    database="jee"
)
cursor = db.cursor()

@app.route('/secret')
def secret_page():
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

@app.route('/get_marks', methods=['GET'])
def get_marks():
    cursor.execute("SELECT name, marks, exam_date FROM marks")
    results = cursor.fetchall()
    data = [{"name": row[0], "marks": row[1], "exam_date": row[2].strftime('%Y-%m-%d')} for row in results]
    return jsonify(data)


if __name__ == '__main__':
    app.run(debug=True)
