import requests
from bs4 import BeautifulSoup

def scrape_economic_times():
    """
    Scrapes the latest stock market headlines from Economic Times.
    
    Returns:
        List[dict]: A list of dictionaries with 'title', 'link', and 'source'.
    """
    url = "https://economictimes.indiatimes.com/markets/stocks/news"
    base_url = "https://economictimes.indiatimes.com"
    headers = {"User-Agent": "Mozilla/5.0"}
    headlines = []

    try:
        res = requests.get(url, headers=headers, timeout=10)
        res.raise_for_status()
        soup = BeautifulSoup(res.text, "html.parser")

        # Each headline is in a div with class 'eachStory'
        stories = soup.find_all('div', class_='eachStory')

        for story in stories:
            headline_tag = story.find('h3')
            if headline_tag:
                a_tag = headline_tag.find('a')
                if a_tag:
                    title = a_tag.get_text(strip=True)
                    link = a_tag.get('href')

                    # Convert relative link to absolute
                    if link and not link.startswith("http"):
                        link = base_url + link

                    headlines.append({
                        "title": title,
                        "link": link,
                        "source": "Economic Times"
                    })

    except Exception as e:
        print(f"Error scraping Economic Times: {e}")

    return headlines

# Example usage
results = scrape_economic_times()
for item in results:
    print(item)
