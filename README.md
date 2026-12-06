# Phishing Website Detection System

A machine learning-based web application that analyzes a website URL and predicts whether it is likely legitimate or potentially associated with phishing.

This project combines a React frontend, a Flask REST API, and pretrained scikit-learn model files in a complete end-to-end workflow.
# Phishing Website Detection System

A machine learning-based web application that analyzes a website URL and predicts whether it is likely legitimate or potentially associated with phishing.

This project combines a React frontend, a Flask REST API, and pretrained scikit-learn model files in a complete end-to-end workflow.

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Machine Learning Model](#machine-learning-model)
- [Dataset](#dataset)
- [System Architecture](#system-architecture)
- [Project Folder Structure](#project-folder-structure)
- [How to Run the Project](#how-to-run-the-project)
- [How It Works](#how-it-works)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [Future Scope](#future-scope)
- [Limitations](#limitations)
- [Author](#author)
- [Disclaimer](#disclaimer)

## Project Overview

Phishing is a cybersecurity threat in which attackers create deceptive websites that imitate trusted organizations or services. The goal is often to trick users into revealing passwords, financial details or personal information.

The **Phishing Website Detection System** provides a URL-scanning interface that uses a machine learning model to classify a submitted website address as either:

- **Legitimate**, or
- **Potentially phishing**

The React frontend collects the URL from the user and sends it to a Flask backend. The backend removes common URL prefixes, converts the URL text into a feature vector, and uses a pretrained model to produce the prediction.

This project is intended as an academic and learning-focused demonstration of machine learning integration with a web application.

## Problem Statement

Users frequently receive website links through emails, messages and advertisements. It can be difficult to determine whether an unfamiliar URL belongs to a legitimate organization or is designed to imitate one.

Manual inspection is not always reliable and does not scale for rapid checking. This project addresses the problem by providing an automated, model-based URL classifier that gives an immediate preliminary prediction and helps users decide whether to proceed with caution.

## Project Objectives

- Accept a website URL through a simple web interface.
- Preprocess the submitted URL before classification.
- Use pretrained machine learning artifacts to predict the URL class.
- Expose the prediction through a Flask REST API.
- Display clear legitimate or phishing results on the frontend.
- Demonstrate an end-to-end machine learning application for B.Tech CSE project study.

## Key Features

- URL input field with loading, error and result states
- React-based single-page web interface
- Flask backend endpoint for model prediction
- Cross-origin API support through Flask-CORS
- Automatic removal of `http://`, `https://` and optional `www.` prefixes
- Pretrained vectorizer and classification model loading through Pickle
- Legitimate and potentially phishing result cards
- Jupyter Notebook for model workflow and experimentation
- JSON API response for frontend and external applications

## Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Programming Language | Python | Backend and machine learning implementation |
| Backend Framework | Flask | REST API and web server |
| Backend Extension | Flask-CORS | Enables frontend-to-backend API requests |
| Frontend Framework | React.js | Interactive user interface |
| Frontend Build Tool | Vite | Development server and frontend build process |
| Frontend Languages | JavaScript, TypeScript, HTML and CSS | UI implementation and application logic |
| Machine Learning | Scikit-learn | Model and vectorizer support |
| Data Processing | Pandas and NumPy | Dataset and numerical processing |
| Model Serialization | Pickle | Loading pretrained `.pkl` files |
| Experimentation | Jupyter Notebook | Model development and evaluation workflow |
| Icons | Lucide React | Interface icons |

## Machine Learning Model

The trained model and vectorizer are stored in the repository as serialized Pickle files:

- `phishing.pkl` — pretrained classification model used by `app.py`
- `vectorizer.pkl` — fitted text vectorizer used to transform URL strings
- `phishing_mnb.pkl` — an additional trained model included for experimentation

The notebook `Phishing Website Detection System.ipynb` contains the model development workflow. The available backend implementation performs the following prediction steps:

1. Accept the URL submitted by the user.
2. Remove `http://`, `https://` and an optional `www.` prefix using a regular expression.
3. Pass the cleaned URL to `vectorizer.pkl` through `transform()`.
4. Pass the resulting feature vector to `phishing.pkl` through `predict()`.
5. Interpret the prediction label:
   - `bad` → potentially phishing
   - `good` → legitimate

The exact classifier algorithm and evaluation values should be taken from the Jupyter Notebook rather than guessed because the repository does not expose them in the README or application source. The backend only confirms that `phishing.pkl` is loaded and used for prediction.

## Dataset

The project contains the following dataset files:

```text
Dataset/phishing_site_urls.csv
phishing_site_urls.csv.zip
```

The CSV dataset is used as the URL dataset for model training and experimentation. The available project files indicate that each record represents a website URL associated with a class, but the repository does not document the exact column names, number of records or dataset source. A source or quantitative dataset description should be added only after verifying those details from the notebook or dataset file.

## System Architecture

```text
User
  │
  ▼
React Frontend
  │  POST /predict with JSON: { "url": "..." }
  ▼
Flask Backend API
  │  Preprocessing and URL cleaning
  ▼
Vectorizer (vectorizer.pkl)
  │  Text-to-numeric feature conversion
  ▼
Classification Model (phishing.pkl)
  │
  ▼
Prediction: phishing or legitimate
  │
  ▼
Flask JSON Response
  │
  ▼
React Frontend Result Display
```

The frontend API endpoint is configured in:

```text
Phishing Frontend/project/src/api.js
```

It is currently set to:

```text
http://localhost:5000/predict
```

## Project Folder Structure
- URL input field with loading, error and result states
- React-based single-page web interface
- Flask backend endpoint for model prediction
- Cross-origin API support through Flask-CORS
- Automatic removal of `http://`, `https://` and optional `www.` prefixes
- Pretrained vectorizer and classification model loading through Pickle
- Legitimate and potentially phishing result cards
- Jupyter Notebook for model workflow and experimentation
- JSON API response for frontend and external applications

## Technology Stack

| Category | Technology | Purpose |
|---|---|---|
| Programming Language | Python | Backend and machine learning implementation |
| Backend Framework | Flask | REST API and web server |
| Backend Extension | Flask-CORS | Enables frontend-to-backend API requests |
| Frontend Framework | React.js | Interactive user interface |
| Frontend Build Tool | Vite | Development server and frontend build process |
| Frontend Languages | JavaScript, TypeScript, HTML and CSS | UI implementation and application logic |
| Machine Learning | Scikit-learn | Model and vectorizer support |
| Data Processing | Pandas and NumPy | Dataset and numerical processing |
| Model Serialization | Pickle | Loading pretrained `.pkl` files |
| Experimentation | Jupyter Notebook | Model development and evaluation workflow |
| Icons | Lucide React | Interface icons |

## Machine Learning Model

The trained model and vectorizer are stored in the repository as serialized Pickle files:

- `phishing.pkl` — pretrained classification model used by `app.py`
- `vectorizer.pkl` — fitted text vectorizer used to transform URL strings
- `phishing_mnb.pkl` — an additional trained model included for experimentation

The notebook `Phishing Website Detection System.ipynb` contains the model development workflow. The available backend implementation performs the following prediction steps:

1. Accept the URL submitted by the user.
2. Remove `http://`, `https://` and an optional `www.` prefix using a regular expression.
3. Pass the cleaned URL to `vectorizer.pkl` through `transform()`.
4. Pass the resulting feature vector to `phishing.pkl` through `predict()`.
5. Interpret the prediction label:
   - `bad` → potentially phishing
   - `good` → legitimate

The exact classifier algorithm and evaluation values should be taken from the Jupyter Notebook rather than guessed because the repository does not expose them in the README or application source. The backend only confirms that `phishing.pkl` is loaded and used for prediction.

## Dataset

The project contains the following dataset files:

```text
Dataset/phishing_site_urls.csv
phishing_site_urls.csv.zip
```

The CSV dataset is used as the URL dataset for model training and experimentation. The available project files indicate that each record represents a website URL associated with a class, but the repository does not document the exact column names, number of records or dataset source. A source or quantitative dataset description should be added only after verifying those details from the notebook or dataset file.

## System Architecture

```text
User
  │
  ▼
React Frontend
  │  POST /predict with JSON: { "url": "..." }
  ▼
Flask Backend API
  │  Preprocessing and URL cleaning
  ▼
Vectorizer (vectorizer.pkl)
  │  Text-to-numeric feature conversion
  ▼
Classification Model (phishing.pkl)
  │
  ▼
Prediction: phishing or legitimate
  │
  ▼
Flask JSON Response
  │
  ▼
React Frontend Result Display
```

The frontend API endpoint is configured in:

```text
Phishing Frontend/project/src/api.js
```

It is currently set to:

```text
http://localhost:5000/predict
```

## Project Folder Structure

```text
Phishing-Website-Detection/
├── .ipynb_checkpoints/
├── .ipynb_checkpoints/
├── Dataset/
│   └── phishing_site_urls.csv
├── Phishing Frontend/
│   └── project/
│       ├── src/
│       │   ├── App.css
│       │   ├── App.jsx
│       │   ├── api.js
│       │   ├── index.css
│       │   ├── main.tsx
│       │   └── vite-env.d.ts
│       ├── index.html
│       ├── package.json
│       ├── package-lock.json
│       ├── vite.config.ts
│       ├── tailwind.config.js
│       ├── postcss.config.js
│       ├── tsconfig.json
│       ├── tsconfig.app.json
│       └── tsconfig.node.json
├── Phishing Website Detection System.ipynb
├── app.py
├── phishing.pkl
├── phishing_mnb.pkl
├── vectorizer.pkl
├── phishing_site_urls.csv.zip
├── frontend-sb1-gj4elict.zip
├── package-lock.json
├── frontend-sb1-gj4elict.zip
├── package-lock.json
├── .gitignore
└── README.md
```

## How to Run the Project

### Prerequisites

- Python 3
- Node.js and npm
- VS Code or another code editor
- Internet access for downloading project dependencies

### 1. Clone the Repository
## How to Run the Project

### Prerequisites

- Python 3
- Node.js and npm
- VS Code or another code editor
- Internet access for downloading project dependencies

### 1. Clone the Repository

```bash
git clone https://github.com/VanshikaKotwal/Phishing-Website-Detection.git
cd Phishing-Website-Detection
```

### 2. Create and Activate a Python Virtual Environment

**Windows:**
### 2. Create and Activate a Python Virtual Environment

**Windows:**

```bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS/Linux:**

```bash
python3 -m venv .venv
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install the Backend Dependencies

```bash
pip install flask flask-cors pandas numpy scikit-learn nltk matplotlib wordcloud jupyter
```

### 4. Start the Flask Backend

Open **Terminal 1** in VS Code in the project root and run:

```bash
python app.py
```

The Flask server runs in debug mode and is available at:

```text
http://localhost:5000
```

Keep this terminal running while using the application.

### 5. Start the React Frontend

Open **Terminal 2** in VS Code and run:
### 3. Install the Backend Dependencies

```bash
pip install flask flask-cors pandas numpy scikit-learn nltk matplotlib wordcloud jupyter
```

### 4. Start the Flask Backend

Open **Terminal 1** in VS Code in the project root and run:

```bash
python app.py
```

The Flask server runs in debug mode and is available at:

```text
http://localhost:5000
```

Keep this terminal running while using the application.

### 5. Start the React Frontend

Open **Terminal 2** in VS Code and run:

```bash
cd "Phishing Frontend/project"
npm install
npm run dev
```

Vite will display the local frontend address, normally:

```text
http://localhost:5173
```

Open that address in a browser. The Flask backend must remain active on port `5000`.

### 6. Optional: Open the Jupyter Notebook

From the project root:
cd "Phishing Frontend/project"
npm install
npm run dev
```

Vite will display the local frontend address, normally:

```text
http://localhost:5173
```

Open that address in a browser. The Flask backend must remain active on port `5000`.

### 6. Optional: Open the Jupyter Notebook

From the project root:

```bash
jupyter notebook "Phishing Website Detection System.ipynb"
```

## How It Works

1. The user enters a URL in the React interface.
2. The frontend sends a POST request to `http://localhost:5000/predict`.
3. The request body contains the URL as JSON.
4. The Flask backend validates whether the URL is empty.
5. Flask removes supported protocol and `www.` prefixes.
6. `vectorizer.pkl` converts the cleaned URL into model features.
7. `phishing.pkl` generates the classification result.
8. Flask returns a JSON prediction and message.
9. React interprets the result and displays a legitimate or potentially phishing result card.
10. If the backend cannot be reached or an error occurs, the frontend displays an appropriate error state.

## API Reference

### Predict a URL

```http
POST /predict
```

**Request Body:**

```json
{
  "url": "https://paypal-security-login.com/account"
}
```

**Successful Response:**

```json
{
  "prediction": "phishing",
  "message": "Potential Phishing Website"
}
```

Legitimate Response:

```json
{
  "prediction": "legitimate",
  "message": "Legitimate Website"
}
```

Missing URL Error:

```json
{
  "error": "Please enter a website URL"
}
```

## Screenshots

### Homepage
![Homepage](Phishing%20Frontend/project/Screenshots/homepage.png)

### Legitimate URL Result
![Legitimate URL Result](Phishing%20Frontend/project/Screenshots/legitimate-result.png)

### Phishing URL Result
![Phishing URL Result](Phishing%20Frontend/project/Screenshots/phishing-result.png)

## Future Scope

- Improve model accuracy using additional training data and cross-validation.
- Add more URL-based features such as domain age and URL length.
- Display model confidence if supported by the selected classifier.
- Integrate a real-time threat-intelligence or domain reputation service.
- Add URL history and recent scan results.
- Add browser or API-level validation before opening submitted links.
- Add automated tests for frontend, API and model prediction.
- Improve deployment support using environment variables and production web servers.
- Enhance accessibility and responsive mobile design.

## Limitations

- The model predicts from URL text and should be considered a preliminary screening tool.
- The current implementation does not verify the website content or destination in real time.
- It does not perform WHOIS, domain registration, page-content or threat-intelligence checks.
- Prediction accuracy depends on the dataset and preprocessing used during model training.
- The Flask server is configured for development use and should not be deployed as-is for a production system.
- The frontend and backend must be started separately for local use.
- CORS and API settings are configured for local development unless changed.
- The repository should include the exact model algorithm and measured performance metrics for formal academic evaluation.

## Author

**Vanshika Kotwal**

GitHub: [https://github.com/VanshikaKotwal](https://github.com/VanshikaKotwal)

## Disclaimer

This project is for educational and academic purposes. A prediction does not guarantee that a website is safe or malicious. Users should verify suspicious links through trusted security tools and remain cautious before entering personal information.
## Author

**Vanshika Kotwal**

GitHub: [https://github.com/VanshikaKotwal](https://github.com/VanshikaKotwal)

## Disclaimer

This project is for educational and academic purposes. A prediction does not guarantee that a website is safe or malicious. Users should verify suspicious links through trusted security tools and remain cautious before entering personal information.
