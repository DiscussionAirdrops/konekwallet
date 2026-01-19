'use client';

import { useAccount, useBalance, useChainId, useChains } from 'wagmi'
import { formatEther } from 'viem'

function WalletInfo() {
  const { address, connector } = useAccount()
  const chainId = useChainId()
  const chains = useChains()
  
  const { data: balance, isLoading } = useBalance({
    address: address,
  })

  const currentChain = chains.find(c => c.id === chainId)

  const formatAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <div className="wallet-info-card">
      <div className="wallet-info-header">
        <h2>Wallet Connected</h2>
        <span className="connected-badge">Connected via {connector?.name}</span>
      </div>
      <div className="wallet-info-content">
        <div className="info-row">
          <span className="label">Address:</span>
          <span className="value address">{formatAddress(address)}</span>
          <button 
            className="copy-btn"
            onClick={() => navigator.clipboard.writeText(address)}
          >
            Copy
          </button>
        </div>
        <div className="info-row">
          <span className="label">Network:</span>
          <span className="value network">
            {currentChain?.name || 'Unknown'}
          </span>
        </div>
        <div className="info-row">
          <span className="label">Balance:</span>
          <span className="value balance">
            {isLoading ? (
              'Loading...'
            ) : (
              <>
                {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0'} {balance?.symbol || 'ETH'}
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

export default WalletInfo
