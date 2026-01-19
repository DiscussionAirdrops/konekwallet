export default function Page() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Web3 News Portal
          </h1>
          <p className="text-slate-400 text-lg">
            React + Vite + RainbowKit + Wagmi
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-indigo-400">
            Cara Menjalankan Project
          </h2>
          <p className="text-slate-300 mb-4">
            Project ini menggunakan React + Vite dan harus dijalankan secara lokal di komputer Anda.
          </p>
          
          <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
            <p className="text-green-400 mb-2"># 1. Download project (klik ... → Download ZIP)</p>
            <p className="text-slate-300 mb-4">cd news-web3-app</p>
            
            <p className="text-green-400 mb-2"># 2. Install dependencies</p>
            <p className="text-slate-300 mb-4">yarn install</p>
            
            <p className="text-green-400 mb-2"># 3. Jalankan development server</p>
            <p className="text-slate-300">yarn dev</p>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-amber-400">
            Konfigurasi WalletConnect
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-slate-300">
            <li>Buka <span className="text-blue-400">https://cloud.walletconnect.com</span></li>
            <li>Buat project baru dan dapatkan Project ID</li>
            <li>Ganti <code className="bg-slate-700 px-2 py-1 rounded text-amber-300">YOUR_WALLETCONNECT_PROJECT_ID</code> di file <code className="bg-slate-700 px-2 py-1 rounded">/src/main.jsx</code></li>
          </ol>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-emerald-400">
            Fitur
          </h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="text-2xl">🔗</span>
              <span className="text-slate-300">Connect Wallet dengan MetaMask popup</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">💰</span>
              <span className="text-slate-300">Menampilkan saldo wallet setelah terkoneksi</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">🌐</span>
              <span className="text-slate-300">Multi-chain support (Ethereum, Polygon, dll)</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-2xl">📰</span>
              <span className="text-slate-300">News grid dengan tampilan modern</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-500">
            Download project dan jalankan secara lokal untuk melihat aplikasi lengkap dengan fitur wallet connection.
          </p>
        </div>
      </div>
    </div>
  )
}
