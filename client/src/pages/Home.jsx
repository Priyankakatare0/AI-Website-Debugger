import React, { useState } from "react"
import Analyze from "../components/Analyze"
import History from "../components/History"

const Home = () => {
  const [refreshHistory, setRefreshHistory] = useState(0)

  const handleAnalysisComplete = () => {
    setRefreshHistory(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center pt-20 px-4 pb-20">

      <h1 className="text-4xl font-bold mb-6 text-center">
        Website Analyzer
      </h1>

      <p className="text-gray-400 mb-10 text-center max-w-xl">
        Paste any website URL and instantly get analysis results.
      </p>

      <div className="w-full max-w-2xl mb-8">
        <Analyze onAnalysisComplete={handleAnalysisComplete} />
      </div>

      <div className="w-full max-w-2xl">
        <History key={refreshHistory} />
      </div>

    </div>
  )
}

export default Home