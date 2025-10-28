import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import NewsItems from './NewsItems';
import './News.css';

const News = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const articlesPerPage = 3;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate API call
      const data = {
        "totalArticles": 71979,
        "articles": [
          {
            "id": "2f43d78a6c3309d6e4821f25c585bf50",
            "title": "Adam Zampa takes a break from cricket ahead of India T20Is",
            "description": "India and Australia are ready to face off in a thrilling five-match T20I series starting October 29 in Canberra. But days before the T20I series, Australia has faced a major setback, as their star leg-spinner Adam Zampa will miss the start of the series due to personal reasons.",
            "url": "https://cricketaddictor.com/cricket-news/adam-zampa-takes-a-break-from-cricket-ahead-of-india-t20is-270855/",
            "image": "https://cricketaddictor.com/images/posts/2025/FotoJet-2--214.webp?q=80"
          },
          {
            "id": "6e03476feebacf3f254aaa8b8cb49da5",
            "title": "Prithvi Shaw smashes record-breaking double century in Ranji Trophy to boost India comeback hopes",
            "description": "Prithvi Shaw has roared back to form in grand style, smashing a breathtaking double century for Maharashtra in the ongoing Ranji Trophy 2025-26 group match against Chandigarh, and it came at record-breaking speed at the Sector 16 Cricket Stadium in Chandigarh.",
            "url": "https://cricketaddictor.com/cricket-news/prithvi-shaw-smashes-record-breaking-double-century-in-ranji-trophy-to-boost-india-comeback-hopes-270853/",
            "image": "https://cricketaddictor.com/images/posts/2025/FotoJet-2--213.webp?q=80"
          },
          {
            "id": "ff6a73412a829e6aee02c296c6d4dff7",
            "title": "This is my favorite genius Gemini feature - and, no, it’s not Nano Banana",
            "description": "Gemini’s Deep Thinking mode and Search Grounding combo helps Google’s AI verify facts, plan reasoning and deliver answers you can actually trust. Here’s why it’s my favorite.",
            "url": "https://www.tomsguide.com/ai/this-is-my-favorite-genius-gemini-feature-and-no-its-not-nano-banana",
            "image": "https://cdn.mos.cms.futurecdn.net/jgcbDY3w7bAUmpaxvtbe2D-2560-80.jpg"
          },
          {
            "id": "8dd845da0296460ace1e60d78be8c4b7",
            "title": "Google says new Fitbit hardware is coming in 2026",
            "description": "Google is rolling out an AI-powered Fitbit app with personalized coaching. Plus: new Fitbit devices for 2026, including (maybe) a Fitbit Charge 7.",
            "url": "https://www.tomsguide.com/wellness/fitness-trackers/google-says-new-fitbit-hardware-is-coming-in-2026",
            "image": "https://cdn.mos.cms.futurecdn.net/rRWHyTSbAQrti6zaLozV97-2560-80.jpg"
          },
          {
            "id": "bb411049816f4f283b6c403e58461010",
            "title": "Google and NextEra to Restart Iowa’s Duane Arnold Nuclear Plant to Power AI Era",
            "description": "NextEra Energy and Google partner to restart Iowa’s Duane Arnold nuclear facility by 2029 to supply 24/7 carbon-free power for Google’s expanding AI operations.",
            "url": "https://oilprice.com/Company-News/Google-and-NextEra-to-Restart-Iowas-Duane-Arnold-Nuclear-Plant-to-Power-AI-Era.html",
            "image": "https://d32r1sh890xpii.cloudfront.net/news/718x300/2025-10-27_nqkzmgsy9a.jpg"
          }
        ]
      };
      let filteredArticles = data.articles;
      if (category !== 'all') {
        filteredArticles = data.articles.filter(article =>
          article.title.toLowerCase().includes(category.toLowerCase()) ||
          article.description.toLowerCase().includes(category.toLowerCase())
        );
      }
      setArticles(filteredArticles);
      setTotalPages(Math.ceil(filteredArticles.length / articlesPerPage));
      setLoading(false);
    };

    fetchData();
  }, [category]);

  const handleNextPage = async () => {
    if (currentPage < totalPages) {
      setPageLoading(true);
      // Simulate page load delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCurrentPage(currentPage + 1);
      setPageLoading(false);
    }
  };

  const handlePrevPage = async () => {
    if (currentPage > 1) {
      setPageLoading(true);
      // Simulate page load delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCurrentPage(currentPage - 1);
      setPageLoading(false);
    }
  };
  
  const startIndex = (currentPage - 1) * articlesPerPage;
  const endIndex = startIndex + articlesPerPage;
  const currentArticles = articles.slice(startIndex, endIndex);

  if (loading) {
    return (
      <div className="news-container">
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (pageLoading) {
    return (
      <div className="news-container">
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="news-container">
      <h2 className="news-header">Latest News</h2>
      <div className="news-grid">
        {currentArticles.map((element) => (
          <NewsItems
            key={element.url}
            title={element.title}
            description={element.description}
            imageUrl={element.image}
            newsUrl={element.url}
          />
        ))}
      </div>
      <div className="pagination-container">
        <button
          className="pagination-btn"
          onClick={handlePrevPage}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="pagination-btn"
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

News.propTypes = {
  category: PropTypes.string.isRequired,
};

export default News;
