from flask import Flask, request
from flask_cors import CORS
from models import db, Interaction
from sentiment import analyze_sentiment

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# ROUTES
@app.route("/")
def home():
    return {"message": "CX Analytics Backend Running"}




#TO ADD AN INTERACTION

@app.route("/add-interaction", methods=["POST"])
def add_interaction():

    data = request.json

    sentiment = analyze_sentiment(data["message"])

    interaction = Interaction(
        customer_id=data["customer_id"],
        channel=data["channel"],
        message=data["message"],
        sentiment=sentiment
    )

    db.session.add(interaction)
    db.session.commit()

    return {"message": "Interaction saved", "sentiment": sentiment}



#TO GET ALL INTERACTIONS

@app.route("/interactions", methods=["GET"])
def get_interactions():

    interactions = Interaction.query.all()

    result = []

    for i in interactions:
        result.append({
            "id": i.id,
            "customer_id": i.customer_id,
            "channel": i.channel,
            "message": i.message,
            "sentiment": i.sentiment
        })

    return {"interactions": result}




#TO GET INTERACTIONS BY CUSTOMER ID
@app.route("/customer-interactions/<customer_id>", methods=["GET"])
def get_customer_interactions(customer_id):

    interactions = Interaction.query.filter_by(customer_id=customer_id).all()

    result = []

    for i in interactions:
        result.append({
            "id": i.id,
            "customer_id": i.customer_id,
            "channel": i.channel,
            "message": i.message,
            "sentiment": i.sentiment
        })

    return {"interactions": result}




#TO GET INTERACTIONS BY SENTIMENT


@app.route("/interactions/sentiment/<sentiment>", methods=["GET"])
def get_by_sentiment(sentiment):

    interactions = Interaction.query.filter_by(sentiment=sentiment).all()

    result = []

    for i in interactions:
        result.append({
            "id": i.id,
            "customer_id": i.customer_id,
            "channel": i.channel,
            "message": i.message,
            "sentiment": i.sentiment
        })

    return {"interactions": result}



#TO GET CHANNEL ANALYTICS

@app.route("/channel-analytics", methods=["GET"])
def channel_analytics():

    chat = Interaction.query.filter_by(channel="chat").count()
    email = Interaction.query.filter_by(channel="email").count()
    social = Interaction.query.filter_by(channel="social media").count()

    return {
        "chat": chat,
        "email": email,
        "social": social
    }




#TO DELETE AN INTERACTION

@app.route("/delete-interaction/<int:id>", methods=["DELETE"])
def delete_interaction(id):

    interaction = Interaction.query.get(id)

    if not interaction:
        return {"error": "Interaction not found"}, 404

    db.session.delete(interaction)
    db.session.commit()

    return {"message": "Interaction deleted successfully"}




#TO DELETE ALL INTERACTIONS
@app.route("/delete-all-interactions", methods=["DELETE"])
def delete_all_interactions():

    interactions = Interaction.query.all()

    for interaction in interactions:
        db.session.delete(interaction)

    db.session.commit()

    return {"message": "All interactions deleted successfully"}





#TO GET ANALYTICS

@app.route("/analytics", methods=["GET"])
def analytics():

    interactions = Interaction.query.all()

    total = len(interactions)
    positive = 0
    negative = 0
    neutral = 0

    for i in interactions:
        if i.sentiment == "POSITIVE":
            positive += 1
        elif i.sentiment == "NEGATIVE":
            negative += 1
        elif i.sentiment == "NEUTRAL":
            neutral += 1

    return {
        "total_interactions": total,
        "positive": positive,
        "negative": negative,
        "neutral": neutral
    }


if __name__ == "__main__":
    with app.app_context():
        db.create_all()

    app.run(debug=True)