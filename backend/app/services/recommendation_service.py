
import os
import ast
import pickle
import numpy as np
import pandas as pd

# Find the project root directory
BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "../../..")
)

# Define paths for the dataset and saved ML artifacts
DATA_PATH = os.path.join(
    BASE_DIR, "data", "processed", "ted_processed.csv"
)

SIMILARITY_PATH = os.path.join(
    BASE_DIR, "models", "cosine_similarity_matrix.npy"
)

VECTORIZER_PATH = os.path.join(
    BASE_DIR, "models", "tfidf_vectorizer.pkl"
)

TFIDF_PATH = os.path.join(
    BASE_DIR, "models", "tfidf_matrix.npz"
)

# Load the dataset
talks_df = pd.read_csv(DATA_PATH)

# Load the saved cosine similarity matrix
similarity_matrix = np.load(SIMILARITY_PATH)

# Load the TF-IDF vectorizer
with open(VECTORIZER_PATH, "rb") as file:
    tfidf_vectorizer = pickle.load(file)


# Supported frontend topics and their matching dataset tags
TOPIC_KEYWORDS = {
    "Education": ["education", "teaching", "learning", "schools", "children"],
    "Creativity": ["creativity", "art", "design", "imagination", "innovation"],
    "Psychology": ["psychology", "brain", "behavior", "cognitive science"],
    "Leadership": ["leadership", "management", "teamwork"],
    "Business": ["business", "economics", "entrepreneurship", "marketing"],
    "Communication": ["communication", "language", "storytelling"],
    "Happiness": ["happiness", "joy", "love", "relationships"],
    "Health": ["health", "medicine", "cancer", "wellness"],
    "Science": ["science", "biology", "chemistry", "physics", "astronomy"],
    "Technology": ["technology", "computers", "software", "blockchain", "AI"],
    "AI": ["artificial intelligence", "machine learning", "robots", "AI"],
    "Data": ["data", "statistics", "visualization", "math"],
    "Society": ["society", "culture", "politics", "community", "equality"],
    "Climate": ["climate", "environment", "sustainability", "conservation"],
    "Productivity": ["productivity", "time", "motivation", "work"]
}

THUMB_TONES = ["red", "ink", "ochre", "clay", "sage", "sky"]


def convert_talk_to_frontend(index):
    talk = talks_df.iloc[index]

    # Convert stored tag text into a Python list
    try:
        tags = ast.literal_eval(str(talk["tags"]))
        if not isinstance(tags, list):
            tags = []
    except (ValueError, SyntaxError):
        tags = []

    # Map dataset tags to supported frontend topics
    normalized_tags = [str(tag).lower() for tag in tags]
    topics = []

    for topic, keywords in TOPIC_KEYWORDS.items():
        if any(
            keyword in tag
            for keyword in keywords
            for tag in normalized_tags
        ):
            topics.append(topic)

    # Convert Unix timestamp into calendar year
    year = int(pd.to_datetime(talk["film_date"], unit="s").year)

    # Convert duration from seconds into minutes
    duration_minutes = round(float(talk["duration"]) / 60)

    # Handle missing speaker occupation
    speaker_role = talk["speaker_occupation"]
    if pd.isna(speaker_role):
        speaker_role = "TED Speaker"

    # Use the clean TED URL
    ted_url = str(talk["url_key"]).strip()

    return {
        "id": str(index),
        "title": str(talk["title"]),
        "speaker": str(talk["main_speaker"]),
        "speakerRole": str(speaker_role),
        "year": year,
        "durationMinutes": duration_minutes,
        "topics": topics,
        "description": str(talk["description"]),
        "tedUrl": ted_url,
        "tone": THUMB_TONES[index % len(THUMB_TONES)]
    }

# Return a list of recommended TED Talks
def get_recommendations(talk_index: int, top_n: int = 5):

    # Validate the requested talk index
    if talk_index < 0 or talk_index >= len(talks_df):
        raise ValueError("Invalid TED Talk index")

    # Get similarity scores for the selected talk
    similarity_scores = list(enumerate(similarity_matrix[talk_index]))

    # Sort talks by similarity score in descending order
    similarity_scores = sorted(
        similarity_scores,
        key=lambda item: item[1],
        reverse=True
    )

    # Exclude the selected talk itself
    similarity_scores = [
        item for item in similarity_scores
        if item[0] != talk_index
    ]

    # Select the top recommendations
    top_recommendations = similarity_scores[:top_n]

    # Prepare recommendation results
    recommendations = []

    for index, score in top_recommendations:
        talk = talks_df.iloc[index]

        recommendations.append({
            "talk_id": int(index),
            "title": str(talk["title"]),
            "speaker": str(talk["main_speaker"]),
            "description": str(talk["description"]),
            "duration": int(talk["duration"]),
            "views": int(talk["views"]),
            "url": str(talk["url"]),
            "similarity_score": round(float(score), 4)
        })

    return recommendations
