import Header from './components/Header'
import NewsList from './components/NewsList'
import WalletInfo from './components/WalletInfo'
import { useAccount } from 'wagmi'

function App() {
  const { isConnected } = useAccount()

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          {isConnected && <WalletInfo />}
          <NewsList />
        </div>
      </main>
      <footer className="footer">
        <p>&copy; 2026 Web3 News Portal. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
