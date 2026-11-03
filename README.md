# Personalized TED Talks Recommendation System Using Machine Learning

## Project Overview

The Personalized TED Talks Recommendation System is a machine learning project that recommends TED Talks based on the similarity of their textual content.

The system uses Natural Language Processing (NLP) techniques to process TED Talk titles, descriptions, tags, and transcripts. TF-IDF vectorization converts the text into numerical representations, and cosine similarity identifies talks with similar content.

The objective is to help users discover relevant TED Talks based on the content of a talk they are interested in.

## Objectives

- Explore and preprocess TED Talks metadata and transcripts.
- Extract meaningful textual features from TED Talks.
- Convert textual information into numerical representations using TF-IDF.
- Calculate similarity between talks using cosine similarity.
- Develop a content-based recommendation engine.
- Investigate collaborative and hybrid recommendation approaches based on available data.
- Evaluate the recommendation system and document its performance.

## Technologies Used

- Python
- Pandas
- NumPy
- Scikit-learn
- Matplotlib
- Seaborn
- Jupyter Notebook
- Natural Language Processing (NLP)
- TF-IDF
- Cosine Similarity

## Dataset

The project uses two datasets:

- `ted_main.csv` – TED Talk metadata, including titles, descriptions, speakers, tags, views, and other information.
- `transcripts.csv` – TED Talk transcripts.

The datasets are merged and preprocessed to create the combined dataset:

`data/processed/ted_processed.csv`

The combined dataset contains 2,550 TED Talks and 21 columns.

## Recommendation Methodology

The current recommendation engine follows a content-based filtering approach.

1. **Data Collection:** Collect TED Talk metadata and transcripts.
2. **Data Exploration and Preprocessing:** Explore the datasets, examine missing values, clean and combine textual information.
3. **Feature Engineering and Vectorization:** Use TF-IDF to convert combined TED Talk text into numerical vectors.
4. **Recommendation Engine:** Calculate cosine similarity between TED Talks and recommend the most similar talks.
5. **Evaluation:** Assess recommendation performance using suitable evaluation methods.
6. **Deployment:** Develop a Streamlit application.
7. **Documentation:** Document the project and its findings.

## Content-Based Recommendation Engine

The system uses:

- **TF-IDF Vectorization:** Converts TED Talk text into numerical feature vectors.
- **Cosine Similarity:** Measures similarity between the numerical representations of talks.
- **Ranking:** Sorts candidate talks by similarity and returns the top recommendations.

The current TF-IDF matrix has a shape of `(2550, 10000)`, and the cosine similarity matrix has a shape of `(2550, 2550)`.

## Dataset Limitation

The available dataset contains aggregate audience reaction counts and total views. It does not contain individual user IDs or user–talk interaction records.

Therefore, a genuine user–item interaction matrix cannot be constructed, and traditional collaborative filtering cannot be implemented using the current dataset.

A true hybrid approach combining content-based and collaborative filtering is consequently not feasible with the available data.

The project currently proceeds with content-based filtering.

## Project Structure

```text
personalized-ted-talks-recommender/
│
├── data/
│   ├── raw/
│   │   ├── ted_main.csv
│   │   └── transcripts.csv
│   └── processed/
│       └── ted_processed.csv
│
├── models/
│   ├── tfidf_vectorizer.pkl
│   ├── tfidf_matrix.npz
│   └── cosine_similarity_matrix.npy
│
├── notebooks/
│   ├── 01_eda_and_preprocessing.ipynb
│   ├── 02_feature_engineering_and_vectorization.ipynb
│   └── 03_recommendation_engine.ipynb
│
├── src/
├── .gitignore
├── requirements.txt
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone -b student/subhasis-456 https://github.com/springboardmentor620-ai/personalized-ted-talks-recommender.git
```

### 2. Navigate to the project directory

```bash
cd personalized-ted-talks-recommender
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment (Windows PowerShell)

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Open the notebooks

```bash
code .
```

Run the notebooks in numerical order using Jupyter Notebook or VS Code.

## Current Project Progress

- [x] Module 1: Data Collection
- [x] Module 2: Data Exploration and Preprocessing
- [x] Module 3: Feature Engineering and Vectorization
- [x] Module 4: Develop Recommendation Engine
- [ ] Module 5: Evaluation Metrics
- [ ] Module 6: Deployment via Streamlit App
- [ ] Module 7: Presentation and Documentation

## Model Artifacts

The following trained artifacts are saved in the `models/` directory:

- `tfidf_vectorizer.pkl`
- `tfidf_matrix.npz`
- `cosine_similarity_matrix.npy`

These files allow the recommendation engine to reuse the fitted vectorizer and precomputed representations.

## Project Status

The content-based TED Talks recommendation engine has been developed and functionally tested using sample TED Talks. Formal evaluation and application deployment are the next stages of development.

---

**Project:** Personalized TED Talks Recommendation System Using Machine Learning  
**Program:** Infosys Springboard Internship