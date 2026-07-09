import { useState, useEffect } from 'react'

function App() {
  const [status, setStatus] = useState('Loading...')
  const [apiHealth, setApiHealth] = useState(false)

  useEffect(() => {
    // Check backend health
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setStatus(`Backend Status: ${data.status}`)
        setApiHealth(true)
      })
      .catch(err => {
        setStatus('Backend not connected')
        setApiHealth(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <nav className="bg-gray-800 border-b border-gray-700 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-400">🏀 CourtVision AI</h1>
          <p className="text-sm text-gray-400">Real-Time NBA Shot Probability Engine</p>
        </div>
      </nav>

      <main className="container mx-auto py-20 px-6">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-6">Welcome to CourtVision AI</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Upload NBA videos and watch as our AI analyzes player positioning,
            shooting form, and game context to predict shot success probability in real-time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <div className="text-4xl mb-4">👁️</div>
              <h3 className="text-xl font-semibold mb-2">Computer Vision</h3>
              <p className="text-gray-400">Detects and tracks players & ball</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">Machine Learning</h3>
              <p className="text-gray-400">Predicts shot probability</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Analytics</h3>
              <p className="text-gray-400">Deep insights & statistics</p>
            </div>
          </div>

          <div className="mb-8">
            {apiHealth ? (
              <div className="bg-green-900 border border-green-700 text-green-200 px-6 py-3 rounded-lg inline-block">
                ✅ {status}
              </div>
            ) : (
              <div className="bg-red-900 border border-red-700 text-red-200 px-6 py-3 rounded-lg inline-block">
                ❌ {status}
              </div>
            )}
          </div>

          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition">
              📹 Upload Video
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-lg font-semibold transition">
              📊 View Dashboard
            </button>
          </div>
        </div>

        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-8">How It Works</h3>
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <ol className="space-y-4 text-left">
              <li className="flex gap-4">
                <span className="text-blue-400 font-bold text-xl flex-shrink-0">1</span>
                <span>Upload an NBA video (mp4, avi, or mov)</span>
              </li>
              <li className="flex gap-4">
                <span className="text-blue-400 font-bold text-xl flex-shrink-0">2</span>
                <span>Our AI detects all players and the basketball</span>
              </li>
              <li className="flex gap-4">
                <span className="text-blue-400 font-bold text-xl flex-shrink-0">3</span>
                <span>Analyzes positioning, spacing, and player stats</span>
              </li>
              <li className="flex gap-4">
                <span className="text-blue-400 font-bold text-xl flex-shrink-0">4</span>
                <span>Predicts shot probability before release</span>
              </li>
              <li className="flex gap-4">
                <span className="text-blue-400 font-bold text-xl flex-shrink-0">5</span>
                <span>Displays results with professional overlay</span>
              </li>
            </ol>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-700 mt-20 py-8">
        <div className="container mx-auto text-center text-gray-400">
          <p>CourtVision AI &copy; 2024 • Made with 🏀 and 🤖</p>
        </div>
      </footer>
    </div>
  )
}

export default App
