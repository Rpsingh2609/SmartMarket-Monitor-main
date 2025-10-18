from fastapi import APIRouter, Query, HTTPException
from app.routes.news import get_filtered_news, get_general_news
from app.routes.portfolio import portfolio_store
import requests
from bs4 import BeautifulSoup
from transformers import pipeline

router = APIRouter()

# 🔹 Load sentiment analyzer once
sentiment_analyzer = pipeline("sentiment-analysis")  

summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

# -----------------------------
# Analyze a link directly
# -----------------------------
@router.get("/analyze/link")
def analyze_link(url: str = Query(..., description="URL of the news article")):
    try:
        page = requests.get(url, timeout=20)
        page.raise_for_status()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to fetch URL: {e}")

    soup = BeautifulSoup(page.text, "html.parser")
    paragraphs = [p.get_text() for p in soup.find_all("p")]
    content = " ".join(paragraphs)[:3000]  # limit length

    if not content.strip():
        raise HTTPException(status_code=422, detail="No readable content found at the provided URL.")

    # Analyze sentiment
    results = sentiment_analyzer(content[:512])
    sentiment = results[0]["label"].capitalize()
    score = results[0]["score"]

    # Summarize content
    summary = summarizer(content, max_length=150, min_length=50, do_sample=False)[0]["summary_text"]

    return {
        "url": url,
        "analysis": f"{sentiment} impact – confidence: {score:.2f}",
        "summary": summary
    }
