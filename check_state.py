import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_FILE = os.path.join(BASE_DIR, 'dev_gurukul_report_cards.db')
import sqlite3
import json

conn = sqlite3.connect(DB_FILE)
cursor = conn.cursor()
cursor.execute('SELECT payload FROM app_state WHERE id=1')
row = cursor.fetchone()
if row:
    data = json.loads(row[0])
    print('Keys in state:', list(data.keys()))
    if 'exams' in data:
        print('Number of exams:', len(data['exams']))
        for i, exam in enumerate(data['exams']):
            print('  Exam', i+1, ':', exam.get('name', 'N/A'), '- Class:', exam.get('cls', 'N/A'), '- Students:', len(exam.get('students', [])))
    if 'config' in data:
        print('Config keys:', list(data['config'].keys()))
    if 'studentMaster' in data:
        print('Student Master count:', len(data['studentMaster']))
    if 'school' in data:
        print('School info keys:', list(data['school'].keys()))
conn.close()