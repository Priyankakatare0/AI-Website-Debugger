import React, { useState, useEffect } from "react"
import axios from "axios"

const History = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      setLoading(true)
      setError("")
      const token = localStorage.getItem("token")
      
      const res = await axios.get("http://localhost:8000/history", {
        headers: { Authorization: `Bearer ${token}` }
      })

      setHistory(res.data.history || [])
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load history")
      console.log("History fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (historyId) => {
    if (!window.confirm("Delete this history entry?")) return

    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://localhost:8000/history/${historyId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      setHistory(history.filter(item => item._id !== historyId))
    } catch (err) {
      alert("Failed to delete history entry")
      console.log("Delete error:", err)
    }
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + " " + date.toLocaleTimeString()
  }

  if (loading) {
    return (
      <div className="history-container">
        <h2 className="history-title">Analysis History</h2>
        <p className="history-loading">Loading history...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="history-container">
        <h2 className="history-title">Analysis History</h2>
        <p className="history-error">{error}</p>
      </div>
    )
  }

  if (history.length === 0) {
    return (
      <div className="history-container">
        <h2 className="history-title">Analysis History</h2>
        <p className="history-empty">No analysis history yet. Start analyzing websites!</p>
      </div>
    )
  }

  return (
    <div className="history-container">
      <h2 className="history-title">Analysis History</h2>
      <p className="history-subtitle">Your recent website analyses (last 20)</p>

      <div className="history-list">
        {history.map((item) => (
          <div key={item._id} className="history-card">
            <div className="history-card-header">
              <div className="history-card-main">
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="history-url"
                >
                  {item.url}
                </a>
                <div className="history-meta">
                  <span className="history-score">Score: {item.score}/100</span>
                  <span className="history-issues">
                    {item.issues?.length || 0} issue{item.issues?.length !== 1 ? 's' : ''}
                  </span>
                  <span className="history-date">{formatDate(item.createdAt)}</span>
                </div>
              </div>

              <div className="history-actions">
                <button 
                  onClick={() => toggleExpand(item._id)}
                  className="history-btn history-btn-view"
                >
                  {expandedId === item._id ? "Hide" : "View"}
                </button>
                <button 
                  onClick={() => handleDelete(item._id)}
                  className="history-btn history-btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>

            {expandedId === item._id && (
              <div className="history-details">
                <div className="history-section">
                  <h4>Response Time</h4>
                  <p>{item.responseTime || "N/A"}</p>
                </div>

                {item.issues && item.issues.length > 0 && (
                  <div className="history-section">
                    <h4>Issues Found</h4>
                    <ul className="history-issues-list">
                      {item.issues.map((issue, idx) => (
                        <li key={idx}>{issue}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.aiSolutions && Object.keys(item.aiSolutions).length > 0 && (
                  <div className="history-section">
                    <h4>AI Solutions</h4>
                    <pre className="history-code">
                      {JSON.stringify(item.aiSolutions, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default History