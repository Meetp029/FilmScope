import { useDispatch, useSelector } from 'react-redux'
import { getTrendingMovies, getPopularMovies } from '../features/moviesSlice'
import { useEffect } from 'react'
import MovieCard from '../components/MovieCard'

function Home() {
  const dispatch = useDispatch()
  const { trending, popular, loading, error } = useSelector(state => state.movies)

  useEffect(() => {
    dispatch(getTrendingMovies())
    dispatch(getPopularMovies())
  }, [dispatch])

  if (loading) return <p className="text-center">Loading Movies....</p>
  if (error) return <p className="text-red-500">Error: {error}</p>

  return (
    <div className="p-4">
      {/* Trending Movies */}
      <section>
        <h2 className="text-xl font-bold mb-4">🔥 Trending Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trending.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">🌟 Popular Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {popular.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
  