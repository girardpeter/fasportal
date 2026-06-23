import { useState, useEffect } from 'react'
import { fetchSheetData, searchData } from './sheetsClient'
import './App.css'

function renderTextWithLinks(text) {
  if (!text) return text

  const urlRegex = /(https?:\/\/[^\s]+)/g
  const parts = text.split(urlRegex)

  return parts.map((part, idx) => {
    if (urlRegex.test(part)) {
      return (
        <a key={idx} href={part} rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
          Click here for drawing location
        </a>
      )
    }
    return part
  })
}

function App() {
  const [allData, setAllData] = useState([])
  const [results, setResults] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const data = await fetchSheetData()
        setAllData(data)
        setError('')
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleSearch = (e) => {
    const value = e.target.value
    const normalized = value.trim().toLowerCase()
    const exactMatch = allData.find(item => item.title.toLowerCase() === normalized)

    setQuery(value)
    setResults(
      exactMatch ? [exactMatch] : value.length > 7 ? searchData(allData, value) : []
    )
    setSelectedItem(null)
  }

  const showResults = query.length > 7 || results.length > 0

  return (
    <div className="search-container">
      <header>
        <h1>Fire Alarm Portal</h1>
        <p>Search Fire Alarm Devices Status and Information</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={handleSearch}
          autoFocus
          disabled={loading}
        />
      </div>

      {error && <div className="error-message">Error: {error}</div>}
      {loading && <div className="loading">Loading data...</div>}

      <div className="results">
        {showResults ? (
          results.length > 0 ? (
            <>
              <div className="result-count">{results.length} result(s)</div>
              <div className="result-list">
                {results.map((item, idx) => {
                  const isExactMatch = query.trim().toLowerCase() === item.title.toLowerCase()
                  return (
                    <div
                      key={idx}
                      className={`result-item ${selectedItem === idx ? 'selected' : ''}`}
                      onClick={() => setSelectedItem(selectedItem === idx ? null : idx)}
                    >
                      <div className="result-title">
                        {isExactMatch ? renderTextWithLinks(item.details) : item.title}
                      </div>
                      {!isExactMatch && selectedItem === idx && item.details && (
                        <div className="result-details">{renderTextWithLinks(item.details)}</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="no-results">No results found</div>
          )
        ) : (<div className="placeholder">
            <div>Type D + 7digits device number to search...</div>
            <div className="sub-text">Example: D0101001</div>
            </div>
        )}
      </div>
    </div>
  )
}

export default App
