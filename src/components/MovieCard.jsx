import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setaddToWatchlist, removeFromWatchlist, setAddToFavorite, removeFromFavorite } from '../features/moviesSlice'

function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const { watchlist, favorites } = useSelector(state => state.movies);

  const inwatchlist = watchlist.some(m => m.id === movie.id);
  const infavorite = favorites.some(m => m.id === movie.id);

  return (
    <div 
      key={movie.id} 
      className="bg-gray-900 text-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
    >
     
      <Link to={`/movie/${movie.id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-[320px] object-cover"
        />
      </Link>

      
      <div className="p-4 flex flex-col items-center gap-3">
       
        <p className="text-lg font-semibold text-center line-clamp-1">
          {movie.title}
        </p>

       
        <div className="flex flex-col gap-2 w-full">
          <button
            onClick={() =>
              inwatchlist
                ? dispatch(removeFromWatchlist(movie.id))
                : dispatch(setaddToWatchlist(movie))
            }
            className={`w-full px-4 py-2 rounded-xl font-medium transition-colors duration-300 
              ${inwatchlist 
                ? "bg-red-600 hover:bg-red-700" 
                : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {inwatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>

          <button
            onClick={() =>
              infavorite
                ? dispatch(removeFromFavorite(movie.id))
                : dispatch(setAddToFavorite(movie))
            }
            className={`w-full px-4 py-2 rounded-xl font-medium transition-colors duration-300 
              ${infavorite 
                ? "bg-red-600 hover:bg-red-700" 
                : "bg-green-600 hover:bg-green-700"
              }`}
          >
            {infavorite ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
