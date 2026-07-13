import React, { useState, useEffect, useCallback } from 'react'
import { Quote as QuoteIcon, RefreshCw } from 'lucide-react'

// local fallback — used only if the API is unreachable (step 35)
const FALLBACK_QUOTES = [
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Small steps every day add up to big change.", author: "Unknown" },
  { content: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { content: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { content: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
]

const MotivationQuote = () => {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchQuote = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('https://api.quotable.io/random')
      if (!res.ok) throw new Error('Bad response')
      const data = await res.json()
      setQuote({ content: data.content, author: data.author })
    } catch (err) {
      console.error('Quote fetch failed, using fallback:', err)
      const fallback = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]
      setQuote(fallback)
      setError(true) // still shows a quote, but flags that it's an offline fallback
    } finally {
      setLoading(false)
    }
  }, [])

  // fetch once on page load (step 30, optional trigger)
  useEffect(() => {
    fetchQuote()
  }, [fetchQuote])

  return (
    <div className="p-6 max-w-lg">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Motivation quote</h1>
        <p className="text-sm text-gray-500 mt-0.5">A line to carry with you today</p>
      </div>

      {/* quote card — fixed min-height so it never "jumps" between loading/loaded/error (step 34, challenge 1) */}
      <div className="bg-white border border-rose-100 rounded-2xl p-6 min-h-[160px] flex flex-col justify-between">
        <div className="flex items-start gap-3">
          <QuoteIcon className="w-5 h-5 text-rose-300 shrink-0 mt-1" />

          {loading ? (
            // loading skeleton — keeps the card from looking blank/broken (challenge 1)
            <div className="flex-1 space-y-2 animate-pulse">
              <div className="h-3.5 bg-gray-100 rounded-full w-full" />
              <div className="h-3.5 bg-gray-100 rounded-full w-4/5" />
              <div className="h-3 bg-gray-100 rounded-full w-1/3 mt-3" />
            </div>
          ) : (
            <div className="flex-1">
              {/* long quotes stay readable — wraps naturally, no fixed truncation (challenge 3) */}
              <p className="text-[15px] leading-relaxed text-gray-800 italic break-words">
                "{quote?.content}"
              </p>
              <p className="text-[13px] text-gray-400 mt-3">
                — {quote?.author || 'Unknown'}
              </p>
              {error && (
                <p className="text-[11px] text-amber-500 mt-2">
                  Couldn't reach the quote service — showing a saved quote instead.
                </p>
              )}
            </div>
          )}
        </div>

        <button
          onClick={fetchQuote}
          disabled={loading}
          className="mt-4 self-start inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 disabled:cursor-not-allowed text-white text-[13px] font-medium px-3.5 py-2 rounded-xl transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          New quote
        </button>
      </div>
    </div>
  )
}

export default MotivationQuote