# 📊 SmartMarket Monitor

**SmartMarket Monitor** is a web dashboard that scrapes real-time Indian stock market news, links user portfolios, and provides AI-powered sentiment analysis on relevant headlines..

---

## 🚀 Features

### 📰 1. News Scraping Module
- Scrapes real-time stock market news from Indian sources like **Moneycontrol** and **Economic Times**.
- Displays the latest headlines in a **General News** section.

### 📂 2. Portfolio Linking Module
- Users can link their portfolios.
- Supports **manual stock symbol input** as a fallback (mock portfolio).

### 🔍 3. Filtered News Section
- Filters and displays only the news relevant to the user's portfolio.
- Provides a dedicated endpoint to analyze a news article from its URL.
- Classifies sentiment as:
  - ✅ Positive Impact
  - ⚠️ Neutral
  - ❌ Negative Impact
    
### 🧠 4. AI Analysis Module
- Integrates **Hugging Face transformers** to analyze headlines.  
- Optionally includes **confidence scores** and **short Summary**.
- Summarizes the article to a concise 50–150 token summary.
- Uses URL as a unique key, allowing frontend components to maintain correct analysis even when the news list updates.


---

## 🛠️ Tech Stack

| Layer            | Technology                       |
|------------------|----------------------------------|
| Frontend         | React.js                         |
| Backend          | FastAPI (Python)                 |
| Web Scraping     | BeautifulSoup, Requests          |
| AI Integration   | Hugging Face Transformers        |
| Portfolio Input  | Manual or Broker APIs (mocked)   |


---

## 🚀 Features

- Real-time Indian stock news aggregation
- Portfolio-specific news filtering
- AI-driven sentiment analysis per article
- Summarization of articles
- Independent scrollable news sections for better UX

---

## ⚡ Getting Started

1. Clone the repository:
```bash
git clone https://github.com/ayushmishra90/SmartMarket-Monitor.git
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
npm start
```

3. Install backend dependencies:
```bash
# 1. Navigate to your backend folder
cd backend

# 2. Create a virtual environment (named 'venv')
python -m venv venv

# 3. Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS / Linux:
source venv/bin/activate

# 4. Install backend dependencies
pip install -r requirements.txt

# 5. Run the FastAPI server
uvicorn main:app --reload
```

4. Open http://localhost:3000 to view the app.

## 📄 License

MIT License

## Demonstration

<img width="1894" height="932" alt="image" src="https://github.com/user-attachments/assets/3b57af3f-d901-4537-95c7-805d8b3cd45e" />



