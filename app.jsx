import { useEffect, useRef, useState } from 'react'
import './App.css'
import Search from './Search'

const apiKey = import.meta.env.VITE_OMDB_API_KEY?.trim()

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const controllerRef = useRef(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  async function searchMovies(event) {
    event.preventDefault()
    const searchTerm = query.trim()
    if (!searchTerm || !apiKey) return

    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setLoading(true)
    setError('')
    setMovies([])

    try {
      const params = new URLSearchParams({
        apikey: apiKey,
        s: searchTerm,
        type: 'movie',
      })
      const response = await fetch(https://www.omdbapi.com/?${params}, {
        signal: controller.signal,
      })
      const result = await response.json()

      if (!response.ok || result.Response !== 'True') {
        throw new Error(result.Error || 'Movie search failed.')
      }

      setMovies((result.Search || []).filter((movie) => movie.Poster && movie.Poster !== 'N/A'))
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(requestError.message || 'Movie search failed. Please try again.')
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <Search
        query={query}
        onQueryChange={setQuery}
        onSubmit={searchMovies}
        disabled={!apiKey || loading}
      />
      {error && <p className="error-message" role="alert">{error}</p>}
      <section className="movie-grid" aria-label="Movie posters" aria-busy={loading}>
        {movies.map((movie) => (
          <img
            className="movie-poster"
            key={movie.imdbID}
            src={movie.Poster}
            alt={${movie.Title} poster}
          />
        ))}
      </section>
    </main>
  )
}

export default App
APP.JS
