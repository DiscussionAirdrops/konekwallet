import { ConnectButton } from '@rainbow-me/rainbowkit'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">📰</span>
          <h1>Web3 News</h1>
        </div>
        <nav className="nav">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Crypto</a>
          <a href="#" className="nav-link">NFT</a>
          <a href="#" className="nav-link">DeFi</a>
        </nav>
        <div className="wallet-connect">
          <ConnectButton 
            showBalance={true}
            chainStatus="icon"
            accountStatus="address"
          />
        </div>
      </div>
    </header>
  )
}

export default Header
