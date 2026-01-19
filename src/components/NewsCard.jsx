function NewsCard({ news }) {
  const getCategoryColor = (category) => {
    const colors = {
      'Crypto': '#f59e0b',
      'NFT': '#8b5cf6',
      'DeFi': '#10b981',
      'Web3': '#3b82f6'
    }
    return colors[category] || '#6b7280'
  }

  return (
    <article className="news-card">
      <div className="news-image">
        <img src={news.image || "/placeholder.svg"} alt={news.title} />
        <span 
          className="category-badge"
          style={{ backgroundColor: getCategoryColor(news.category) }}
        >
          {news.category}
        </span>
      </div>
      <div className="news-content">
        <h3 className="news-title">{news.title}</h3>
        <p className="news-description">{news.description}</p>
        <div className="news-meta">
          <span className="author">{news.author}</span>
          <span className="date">{news.date}</span>
        </div>
        <button className="read-more-btn">Read More</button>
      </div>
    </article>
  )
}

export default NewsCard
