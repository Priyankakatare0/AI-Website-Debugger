import React, { useState } from "react"
import axios from "axios"
import Result from "./Result"

const Analyze = ({ onAnalysisComplete }) => {
  const [url, setUrl] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const saveToHistory = async (analysisData) => {
    try {
      const token = localStorage.getItem("token")
      if (!token) return

      const historyData = {
        url: url,
        issues: analysisData.issues || [],
        aiSolutions: analysisData.aiSolutions || {},
        score: analysisData.score || 0,
        responseTime: analysisData.latency?.responseTime || "N/A"
      }

      await axios.post("http://localhost:8000/history", historyData, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (onAnalysisComplete) {
        onAnalysisComplete()
      }
    } catch (err) {
      console.log("Failed to save history:", err)
    }
  }

  const handleAnalyze = async () => {
    if (!url) {
      alert("Please enter a URL")
      return
    }

    try {
      setLoading(true)
      setError("")

      const res = await axios.post(
        "http://localhost:8000/api/analyze",
        { url }
      )

      setResult(res.data)
      await saveToHistory(res.data)
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Analysis failed"
      setError(errorMsg)
      console.log("Analysis failed", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#1e293b] p-6 rounded-xl flex flex-col gap-4">

      <h2 className="text-xl font-semibold">
        Analyze Website
      </h2>

      {error && (
        <div style={{
          padding: '12px',
          background: '#3a1a1a',
          border: '1px solid #4a2020',
          borderRadius: '6px',
          color: '#ff6b6b',
          fontSize: '0.95rem'
        }}>
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Paste website URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
        className="bg-[#0f172a] border border-gray-700 p-3 rounded text-white outline-none"
      />

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="bg-white text-white py-2 rounded hover:bg-gray-200"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && <Result result={result} />}

    </div>
  )
}

export default Analyze