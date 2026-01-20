import mysql.connector

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="abc123",
    database="stock_project"
)

cursor = conn.cursor()
