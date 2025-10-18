import requests
from bs4 import BeautifulSoup

def scrape_moneycontrol():
    url = "https://www.moneycontrol.com/news/business/markets/"
    headers = {"User-Agent": "Mozilla/5.0"}
    res = requests.get(url, headers=headers)
    soup = BeautifulSoup(res.text, 'html.parser')
    headlines = []

    # Loop through known newslist ids like newslist-0 to newslist-5
    for i in range(10):  # Adjust range if more available
        li = soup.find("li", id=f"newslist-{i}")
        if not li:
            continue

        h2 = li.find("h2")
        if not h2:
            continue

        a_tag = h2.find("a", href=True)
        if not a_tag:
            continue

        title = a_tag.get_text(strip=True)
        href = a_tag['href']

        if not title or not href:
            continue
        if not href.startswith("http"):
            href = "https://www.moneycontrol.com" + href

        headlines.append({
            "title": title,
            "link": href,
            "source": "Moneycontrol"
        })
    base_url = "https://www.moneycontrol.com/news/business/markets/page-{}"
    # headers = {"User-Agent": "Mozilla/5.0"}

    for page in range(2, 11):  # pages 1 to 10
        url = base_url.format(page)
        try:
            res = requests.get(url, headers=headers, timeout=10)
            if res.status_code != 200:
                continue

            soup = BeautifulSoup(res.text, 'html.parser')

            # Loop through known newslist ids like newslist-0 to newslist-9
            for i in range(20):  # often 0–19 per page
                li = soup.find("li", id=f"newslist-{i}")
                if not li:
                    continue

                h2 = li.find("h2")
                if not h2:
                    continue

                a_tag = h2.find("a", href=True)
                if not a_tag:
                    continue

                title = a_tag.get_text(strip=True)
                href = a_tag['href']

                if not title or not href:
                    continue
                if not href.startswith("http"):
                    href = "https://www.moneycontrol.com" + href

                headlines.append({
                    "title": title,
                    "link": href,
                    "source": "Moneycontrol"
                })

        except Exception as e:
            print(f"Error scraping page {page}: {e}")
            continue

    # return headlines[:10]
    return headlines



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
