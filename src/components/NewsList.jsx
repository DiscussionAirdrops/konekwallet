import NewsCard from './NewsCard'

const newsData = [
  {
    id: 1,
    title: 'Bitcoin Reaches New All-Time High in 2026',
    description: 'Bitcoin has surged past $150,000 as institutional adoption continues to accelerate worldwide.',
    category: 'Crypto',
    date: 'Jan 20, 2026',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400',
    author: 'John Crypto'
  },
  {
    id: 2,
    title: 'Ethereum 3.0 Launches with Revolutionary Scaling',
    description: 'The long-awaited Ethereum 3.0 upgrade brings unprecedented transaction speeds and lower fees.',
    category: 'Crypto',
    date: 'Jan 19, 2026',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400',
    author: 'Sarah Chain'
  },
  {
    id: 3,
    title: 'NFT Gaming Market Explodes to $50 Billion',
    description: 'Play-to-earn gaming has become mainstream with millions of players earning through blockchain games.',
    category: 'NFT',
    date: 'Jan 18, 2026',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
    author: 'Mike NFT'
  },
  {
    id: 4,
    title: 'DeFi Total Value Locked Surpasses $500 Billion',
    description: 'Decentralized finance continues its explosive growth as more users embrace financial freedom.',
    category: 'DeFi',
    date: 'Jan 17, 2026',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400',
    author: 'Lisa DeFi'
  },
  {
    id: 5,
    title: 'Major Banks Announce Crypto Custody Services',
    description: 'Top 10 global banks now offer cryptocurrency custody solutions for institutional investors.',
    category: 'Crypto',
    date: 'Jan 16, 2026',
    image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=400',
    author: 'David Banks'
  },
  {
    id: 6,
    title: 'Web3 Social Media Platform Gains 100M Users',
    description: 'Decentralized social media is disrupting traditional platforms with user-owned data.',
    category: 'Web3',
    date: 'Jan 15, 2026',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
    author: 'Emma Social'
  }
]

function NewsList() {
  return (
    <section className="news-section">
      <div className="section-header">
        <h2>Latest News</h2>
        <p>Stay updated with the latest in blockchain, crypto, and Web3</p>
      </div>
      <div className="news-grid">
        {newsData.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}
      </div>
    </section>
  )
}

export default NewsList
