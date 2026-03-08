from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Interaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.String(100))
    channel = db.Column(db. String(50))
    message = db.Column(db.Text)
    sentiment = db.Column(db.String(20))