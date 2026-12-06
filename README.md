# 🎤 Personalized TED Talks Recommendation System

### Discover ideas worth spreading, personalized around your interests.

A machine learning-powered TED Talks discovery platform that recommends relevant talks using **Natural Language Processing (NLP), TF-IDF vectorization, and cosine similarity**.

Explore thousands of TED Talks, discover related ideas, and find your next inspiring talk through an interactive web application.

<p align="center">

  <a href="https://ted-talk-recommendation-project.vercel.app/"><strong>🌐 Live Demo</strong></a> •
  <a href="https://ted-talk-recommendation-project.onrender.com/docs"><strong>📚 API Documentation</strong></a> •
  <a href="https://github.com/subhasis-456/TED_talk_recommendation_project"><strong>💻 GitHub Repository</strong></a>

</p>

---

## ✨ Project Highlights

- **2,550 TED Talks** available for discovery.
- **Content-based recommendations** powered by TF-IDF and cosine similarity.
- **Natural Language Processing** to understand and represent talk content.
- **Dynamic recommendations** based on the selected TED Talk.
- **Search and topic filtering** to explore the catalogue.
- **Pagination** for convenient browsing.
- **Full-stack architecture** using FastAPI and React.
- **Cloud deployment** using Render and Vercel.

## 🖥️ Application Preview

**Explore TED Discover**

[![TED Discover Application](https://ted-talk-recommendation-project.vercel.app/)](https://ted-talk-recommendation-project.vercel.app/)

🔗 **Live Application:** https://ted-talk-recommendation-project.vercel.app/

---

## 🧠 About the Project

The Personalized TED Talks Recommendation System aims to make discovering meaningful TED Talks easier.

With thousands of talks covering science, technology, psychology, education, business, creativity, and other subjects, finding relevant content can be challenging.

This project addresses that problem through a content-based recommendation approach.

The recommendation engine analyzes textual information such as:

- Talk titles
- Descriptions
- Tags
- Transcripts

The extracted textual features are converted into numerical representations using **TF-IDF**, and cosine similarity is used to identify talks with similar content.

When a user selects a TED Talk, the system ranks other talks based on their content similarity and returns the top recommendations.

---

## 🚀 Live Deployment

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Open Application](https://ted-talk-recommendation-project.vercel.app/) |
| Backend | Render | [Open API](https://ted-talk-recommendation-project.onrender.com/) |
| API Documentation | FastAPI | [Swagger UI](https://ted-talk-recommendation-project.onrender.com/docs) |
| Health Check | FastAPI | [Check API Status](https://ted-talk-recommendation-project.onrender.com/api/health) |

**Deployment architecture:**

- Frontend hosted on Vercel.
- Backend hosted on Render.
- Frontend communicates with backend through REST APIs.
- CORS configured to allow production frontend requests.

*Note: The Render free instance may sleep after inactivity, resulting in a delay on the first request.*

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, TypeScript, JavaScript |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| NLP | TF-IDF |
| Similarity Algorithm | Cosine Similarity |
| Data Visualization | Matplotlib, Seaborn |
| Backend | FastAPI, Uvicorn |
| Frontend | React, TypeScript |
| Frontend Framework | TanStack Start, Vite |
| Styling | Tailwind CSS |
| API Communication | REST API |
| Version Control | Git, GitHub |
| Backend Deployment | Render |
| Frontend Deployment | Vercel |

---

## 📊 Dataset Overview

The project uses TED Talks metadata and transcript datasets.

**Dataset files:**

- `ted_main.csv` — TED Talk metadata, including titles, descriptions, speakers, tags, views, duration, and other information.
- `transcripts.csv` — TED Talk transcripts.

The datasets are combined using their corresponding URLs to create a unified dataset for analysis and recommendation.

### Dataset Statistics

| Description | Value |
|---|---:|
| Total TED Talks | 2,550 |
| Metadata columns | 17 |
| Transcript records | 2,467 |
| Combined dataset shape | 2,550 × 21 |
| Transcript coverage | 96.63% |

**Processed dataset:** `data/processed/ted_processed.csv`

---

## ⚙️ How the Recommendation Engine Works

The project follows a **Content-Based Filtering** approach.

### 1. Data Collection

Collected TED Talks metadata and transcript datasets.

### 2. Exploratory Data Analysis (EDA)

- Examined dataset structure and data quality.
- Identified missing values and duplicate records.
- Analyzed talk duration, views, and textual information.
- Explored patterns in TED Talks content.

### 3. Data Preprocessing

- Cleaned and prepared textual information.
- Selected relevant textual features.
- Combined meaningful text attributes for recommendation.

### 4. TF-IDF Vectorization

TF-IDF (Term Frequency–Inverse Document Frequency) converts textual information into numerical feature vectors.

It assigns importance to words based on their frequency within a document and across the collection.

The resulting feature matrix represents each TED Talk numerically.

### 5. Cosine Similarity

Cosine similarity measures the similarity between the TF-IDF representations of TED Talks.

The system uses these similarity scores to identify talks with related content.

### 6. Recommendation Generation

- Takes a selected TED Talk as input.
- Retrieves its similarity scores.
- Excludes the selected talk from its own recommendations.
- Ranks other talks by similarity.
- Returns the top five recommendations.

---

## 📈 Model Evaluation

The recommendation engine was evaluated using the available `related_talks` metadata as a relevance proxy.

Evaluation was performed across **510 queries**.

### Evaluation Results

| Metric | Score |
|---|---:|
| Precision@5 | 0.460392 |
| Recall@5 | 0.385621 |
| NDCG@5 | 0.780406 |
| MAP@5 | 0.384878 |

### Understanding the Metrics

- **Precision@5:** Measures the proportion of relevant talks among the top five recommendations.
- **Recall@5:** Measures how many relevant talks are retrieved within the top five.
- **NDCG@5:** Evaluates the quality of the recommendation ranking.
- **MAP@5:** Measures ranking performance based on average precision.

**Evaluation note:** These scores are based on the dataset's `related_talks` metadata as a proxy for relevance. They are not results from an independent conventional 80/20 train-test split or direct measurements of user satisfaction.

---

## 🏗️ System Architecture

The application consists of two major components.

### Backend — FastAPI

Responsible for:

- Loading processed TED Talks data.
- Loading saved machine learning artifacts.
- Generating content-based recommendations.
- Providing REST API endpoints.
- Handling frontend API requests.

### Frontend — React and TypeScript

Responsible for:

- Displaying the TED Discover homepage.
- Browsing the TED Talks catalogue.
- Searching and filtering talks by topic.
- Paginating the catalogue.
- Displaying individual talk details.
- Showing dynamically generated recommendations.

### Recommendation Pipeline

```text
       TED Talks Dataset
               |
               v
       Data Preprocessing
               |
               v
       Text Feature Engineering
               |
               v
         TF-IDF Vectorization
               |
               v
        Cosine Similarity
               |
               v
       Recommendation Ranking
               |
               v
          Top 5 Talks
               |
               v
          FastAPI Backend
               |
               v
       React Frontend
               |
               v
          User Interface
```

---

## 📦 Model Artifacts

The trained and processed machine learning artifacts are stored in the `models/` directory.

| File | Description |
|---|---|
| `tfidf_vectorizer.pkl` | Fitted TF-IDF vectorizer |
| `tfidf_matrix.npz` | Sparse TF-IDF feature matrix |
| `cosine_similarity_matrix.npy` | Precomputed cosine similarity matrix |

**Matrix dimensions:**

- TF-IDF matrix: `(2550, 10000)`
- Cosine similarity matrix: `(2550, 2550)`

---

## 🔌 API Endpoints

The backend exposes the following REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/talks/` | Retrieve TED Talks catalogue |
| GET | `/talks/{talk_id}` | Retrieve individual talk details |
| GET | `/recommendations/{talk_id}?k=5` | Generate top five recommendations |

### Interactive API Documentation

Explore and test the API using FastAPI Swagger UI:

[Open API Documentation](https://ted-talk-recommendation-project.onrender.com/docs)

---

## 📁 Project Structure

```text
personalized-ted-talks-recommender/
│
├── backend/
│   └── app/
│       ├── api/
│       │   └── routes/
│       │       ├── recommendations.py
│       │       └── talks.py
│       │
│       ├── schemas/
│       │   └── recommendation.py
│       │
│       ├── services/
│       │   └── recommendation_service.py
│       │
│       └── main.py
│
├── data/
│   ├── raw/
│   │   ├── ted_main.csv
│   │   └── transcripts.csv
│   │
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
│   │   └── routes/
│   │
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
├── requirements.txt
└── requirements-render.txt
```

---

## 💻 Installation and Local Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/subhasis-456/TED_talk_recommendation_project.git
```

### 2. Navigate to the Project

```bash
cd TED_talk_recommendation_project
```

### 3. Create a Python Virtual Environment

```powershell
python -m venv .venv
```

Activate it using Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 4. Install Backend Dependencies

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 5. Configure the Frontend Environment

Create a `.env` file inside the `frontend/` directory.

Add:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 6. Install Frontend Dependencies

```powershell
cd frontend
npm ci
```

### 7. Start the Backend

Open a terminal in the project root and execute:

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 8. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm run dev
```

Frontend URL:

`http://localhost:8080`

The frontend and backend must both be running to use the application with live recommendation data.

---

## ⚠️ Dataset Limitations

The available dataset contains aggregate audience reaction counts and total views, but does not include individual user IDs or user–talk interaction records.

Therefore:

- A genuine user–item interaction matrix cannot be constructed.
- Traditional collaborative filtering cannot be implemented using the current dataset.
- The project uses content-based filtering rather than claiming a collaborative or hybrid recommendation model.

---

## 🔮 Future Improvements

Potential areas for further development include:

- Exploring transformer-based embeddings for improved semantic similarity.
- Improving recommendation quality through additional NLP techniques.
- Incorporating user interaction data if it becomes available.
- Introducing user preference-based personalization.
- Expanding recommendation evaluation with additional relevance measures.

---

## 🎓 Project Information

| Detail | Information |
|---|---|
| Project | Personalized TED Talks Recommendation System Using Machine Learning |
| Program | Infosys Springboard Internship Program |
| Domain | Machine Learning, NLP, Full-Stack Development |
| Recommendation Approach | Content-Based Filtering |
| Deployment | Vercel + Render |
| Status | Implemented, deployed, and tested |

---

## 👨‍💻 Author

**Subhasis Dey**

B.Tech — Computer Science / Information Technology

[![GitHub](https://img.shields.io/badge/GitHub-subhasis--456-181717?style=for-the-badge&logo=github)](https://github.com/subhasis-456)

---

<p align="center">
  <strong>Discover ideas. Explore perspectives. Keep learning.</strong>
  <br/>
  Built with ❤️ using Machine Learning, NLP, and Full-Stack Development.
</p>