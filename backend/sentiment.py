from transformers import pipeline

sentiment_model = pipeline(
    "sentiment-analysis",
    model="cardiffnlp/twitter-roberta-base-sentiment"
)

def analyze_sentiment(text):

    result = sentiment_model(text)[0]

    label = result['label']
    

    if label == "LABEL_0":
        return "NEGATIVE"
    elif label == "LABEL_1":
        return "NEUTRAL"
    else:
        return "POSITIVE"