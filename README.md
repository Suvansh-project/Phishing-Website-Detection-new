Phishing Website Detection
A simple machine learning project that checks whether a website URL is legitimate or may be a phishing website.

The project includes a trained URL classification model, a Flask backend API, and a React frontend.

Features
Checks submitted website URLs
Uses a machine learning model trained on URL text data
Provides a simple web interface
Includes a JSON API for predictions
Includes a Jupyter Notebook for model training and experimentation
Technologies Used
Python
Flask
scikit-learn
pandas
NumPy
Jupyter Notebook
React
Vite
TypeScript
Project Structure
Text
Phishing-Website-Detection/
├── Dataset/
│   └── phishing_site_urls.csv
├── Phishing Frontend/
│   └── project/
├── Phishing Website Detection System.ipynb
├── app.py
├── phishing.pkl
├── phishing_mnb.pkl
├── vectorizer.pkl
└── README.md
How It Works
The URL is entered in the web interface.
Flask removes the http://, https://, and www. prefixes.
The vectorizer converts the URL into a numeric format.
The machine learning model predicts whether the URL is safe or unsafe.
The result is displayed on the webpage.
Prediction Labels
good or legitimate — likely legitimate website
bad or phishing — potentially dangerous website
Installation
1. Clone the repository
bash
git clone https://github.com/VanshikaKotwal/Phishing-Website-Detection.git
cd Phishing-Website-Detection
2. Create a virtual environment
bash
python -m venv .venv
Activate it:

Windows

bash
.venv\Scripts\activate
macOS/Linux

bash
source .venv/bin/activate
3. Install Python dependencies
bash
pip install flask flask-cors pandas numpy scikit-learn nltk matplotlib wordcloud jupyter
Run the Backend
From the project root:

bash
python app.py
The Flask server starts at:

Text
http://localhost:5000
``>

## Run the Frontend

Open a second terminal:

```bash
cd "Phishing Frontend/project"
npm install
npm run dev
``>

Open the frontend URL printed by Vite, usually:

```text
http://localhost:5173
API Usage
Check a URL
Endpoint

Text
POST http://localhost:5000/predict
Request

JSON
{
  "url": "https://paypal-security-login.com/account"
}
Response

JSON
{
  "prediction": "phishing",
  "message": "Potential Phishing Website"
}
Open the Jupyter Notebook
bash
jupyter notebook "Phishing Website Detection System.ipynb"
The notebook contains the complete workflow for:

Loading the dataset
Cleaning URL values
Extracting text features
Training the model
Saving the trained model files
Dataset
The dataset is located at:

Text
Dataset/phishing_site_urls.csv
It contains website URLs labeled as either legitimate or phishing.
