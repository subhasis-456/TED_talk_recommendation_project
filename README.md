# Personalized TED Talks Recommendation System Using Machine Learning

A content-based recommendation system that helps users discover relevant TED Talks by analyzing talk titles, descriptions, tags, and transcripts.

## Project Overview

The Personalized TED Talks Recommendation System uses Natural Language Processing (NLP) and machine learning techniques to recommend TED Talks based on content similarity.

The system processes TED Talk metadata and transcripts, converts textual information into numerical representations using **TF-IDF (Term Frequency–Inverse Document Frequency)**, and calculates similarity using **cosine similarity**.

Users can explore the TED Talks catalogue, select a talk, and receive five recommendations based on its content through a web application.

The project was developed as part of the **Infosys Springboard Internship Program**.

## Objectives

- Collect and preprocess TED Talks metadata and transcripts.
- Explore and analyze the dataset using Exploratory Data Analysis (EDA).
- Extract meaningful textual features from TED Talks.
- Convert textual information into numerical representations using TF-IDF.
- Calculate content similarity using cosine similarity.
- Develop a content-based recommendation engine.
- Evaluate recommendation quality using standard ranking metrics.
- Integrate the recommendation engine with a web application.

## Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| NLP | TF-IDF |
| Similarity Measurement | Cosine Similarity |
| Data Visualization | Matplotlib, Seaborn |
| Model Development | Jupyter Notebook |
| Backend | FastAPI, Uvicorn |
| Frontend | React, TypeScript |
| Frontend Framework | TanStack Start, Vite |
| API Integration | REST API |
| Version Control | Git, GitHub |

## Dataset

The project uses two datasets:

- **ted_main.csv:** Contains TED Talk metadata, including titles, descriptions, speakers, tags, views, duration, and other information.
- **transcripts.csv:** Contains the transcripts of TED Talks.

The datasets are merged using their corresponding URLs to create a combined dataset.

**Dataset statistics:**

| Description | Value |
|---|---:|
| TED Talks | 2,550 |
| Metadata columns | 17 |
| Transcript records | 2,467 |
| Combined dataset shape | 2,550 × 21 |
| Transcript coverage | 96.63% |

The processed dataset is saved as:

`data/processed/ted_processed.csv`

## Recommendation Methodology

The project follows a content-based filtering approach.

### 1. Data Collection

Collected TED Talk metadata and transcript datasets.

### 2. Data Exploration and Preprocessing

- Examined dataset structure and data quality.
- Analyzed missing values and duplicate records.
- Explored talk duration, views, and textual information.
- Prepared and combined relevant textual features.

### 3. Feature Engineering and Vectorization

- Selected relevant textual features.
- Combined textual information for recommendation.
- Applied TF-IDF vectorization.
- Generated numerical representations of TED Talks.

### 4. Recommendation Engine

- Calculated cosine similarity between TED Talks.
- Excluded the selected talk from its own recommendations.
- Ranked other talks based on similarity.
- Returned the top five recommendations.

### 5. Evaluation

Evaluated recommendation quality using:

- Precision@5
- Recall@5
- Normalized Discounted Cumulative Gain (NDCG@5)
- Mean Average Precision (MAP@5)

### 6. Web Application

Integrated the recommendation engine with a FastAPI backend and a React frontend.

Users can explore talks, search and filter the catalogue, select a TED Talk, and view dynamically generated recommendations.

## Content-Based Recommendation Engine

The recommendation engine uses:

**TF-IDF Vectorization**

Converts textual information into numerical feature vectors based on the importance of terms within the talks.

**Cosine Similarity**

Measures the similarity between the numerical representations of TED Talks.

**Recommendation Ranking**

Ranks candidate talks according to their cosine similarity scores and returns the top five results.

### Model Artifacts

The following artifacts are generated and saved in the `models/` directory:

| Artifact | Description |
|---|---|
| `tfidf_vectorizer.pkl` | Fitted TF-IDF vectorizer |
| `tfidf_matrix.npz` | Sparse TF-IDF feature matrix |
| `cosine_similarity_matrix.npy` | Precomputed similarity matrix |

**Matrix dimensions:**

- TF-IDF matrix: `(2550, 10000)`
- Cosine similarity matrix: `(2550, 2550)`

## Model Evaluation

The recommendation engine was evaluated using `related_talks` metadata as a proxy for relevance.

The evaluation was performed across 510 queries.

| Evaluation Metric | Score |
|---|---:|
| Precision@5 | 0.460392 |
| Recall@5 | 0.385621 |
| NDCG@5 | 0.780406 |
| MAP@5 | 0.384878 |

**Evaluation note:** These results measure recommendation performance against the available `related_talks` relevance proxy. They should not be interpreted as results from an independent conventional 80/20 train-test split or as direct measurements of user satisfaction.

## Dataset Limitation

The available dataset contains aggregate audience reaction counts and total views, but does not contain individual user IDs or user–talk interaction records.

Therefore, a genuine user–item interaction matrix cannot be constructed, and traditional collaborative filtering cannot be implemented using the current dataset.

The project consequently uses content-based filtering rather than claiming a collaborative or hybrid recommendation model.

## Web Application Architecture

The application consists of two main components.

### Backend — FastAPI

The backend provides REST API endpoints to:

- Retrieve the TED Talks catalogue.
- Retrieve details of an individual talk.
- Generate recommendations for a selected talk.
- Provide a health-check endpoint.

### Frontend — React and TypeScript

The frontend provides:

- Homepage and project information.
- TED Talks catalogue containing 2,550 talks.
- Search and topic filtering.
- Paginated talk browsing.
- Individual talk details.
- Dynamic recommendations based on the selected talk.

## API Endpoints

The backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/talks/` | Retrieve TED Talks catalogue |
| GET | `/talks/{talk_id}` | Retrieve an individual talk |
| GET | `/recommendations/{talk_id}?k=5` | Retrieve top five recommendations |

Interactive API documentation is available at:

`http://127.0.0.1:8000/docs`

## Project Structure

```text
personalized-ted-talks-recommender/
│
├── backend/
│   └── app/
│       ├── api/
│       │   └── routes/
│       │       ├── recommendations.py
│       │       └── talks.py
│       ├── schemas/
│       │   └── recommendation.py
│       ├── services/
│       │   └── recommendation_service.py
│       └── main.py
│
├── data/
│   ├── raw/
│   │   ├── ted_main.csv
│   │   └── transcripts.csv
│   └── processed/
│       └── ted_processed.csv
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   └── api/
│   │   └── routes/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
├── models/
│   ├── tfidf_vectorizer.pkl
│   ├── tfidf_matrix.npz
│   └── cosine_similarity_matrix.npy
│
├── notebooks/
│   ├── 01_eda_and_preprocessing.ipynb
│   ├── 02_feature_engineering_and_vectorization.ipynb
│   ├── 03_recommendation_engine.ipynb
│   └── 04_evaluation_metrics.ipynb
│
├── .gitignore
├── README.md
└── requirements.txt
```

## Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone -b student/subhasis-456 https://github.com/springboardmentor620-ai/personalized-ted-talks-recommender.git
```

### 2. Navigate to the project directory

```bash
cd personalized-ted-talks-recommender
```

### 3. Create and activate a Python virtual environment

Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 4. Install Python dependencies

```bash
pip install -r requirements.txt
pip install fastapi uvicorn
```

### 5. Install frontend dependencies

```powershell
cd frontend
npm ci
```

### 6. Configure the frontend API URL

Create a `.env` file inside the `frontend/` directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 7. Run the backend

Open a terminal at the project root and execute:

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

### 8. Run the frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Frontend URL:

`http://localhost:8080`

The backend and frontend must both be running to use the application with live recommendation data.

## Future Scope

- Explore embedding-based representations for improved semantic similarity.
- Incorporate user interaction data if it becomes available.
- Deploy the application for public access.

## Project Information

**Project:** Personalized TED Talks Recommendation System Using Machine Learning

**Program:** Infosys Springboard Internship Program

**Status:** Core recommendation engine, evaluation, and web application implemented and tested.
