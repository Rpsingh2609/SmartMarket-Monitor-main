from fastapi import APIRouter
from app.news_scraper import scrape_moneycontrol, scrape_economic_times
from app.routes.portfolio import portfolio_store
from textblob import TextBlob

router = APIRouter()

def scrape_news():
    return scrape_moneycontrol() + scrape_economic_times()

@router.get("/general")
def get_general_news():
    all_news = scrape_news()
    return all_news[:15]  # only top 15 headlines for general display


def analyze_sentiment(text: str) -> str:
    """Return sentiment label: positive, negative, neutral."""
    polarity = TextBlob(text).sentiment.polarity
    if polarity > 0.1:
        return "positive"
    elif polarity < -0.1:
        return "negative"
    return "neutral"


@router.get("/filtered")
def get_filtered_news():
    portfolio = portfolio_store.get("user", [])
    all_news = scrape_news()  # get all articles
    
    filtered = []
    for article in all_news:
        if any(sym.lower() in article["title"].lower() for sym in portfolio):
            sentiment = analyze_sentiment(
                article["title"]
            )
            print(article)
            filtered.append({
                "title": article["title"],
                "link": article["link"],
                "source": article["source"],
                "impact": sentiment,
                # Instead of lambda, give API route for analysis
                # "analyze_url": f"/news/analyze?url={article['link']}"
            })
    
    return filtered



