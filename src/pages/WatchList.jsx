import React from 'react'
import {useSelector} from 'react-redux'
import MovieCard from '../components/MovieCard'

function WatchList() {
    const{watchlist} = useSelector(state=>state.movies);
    if(watchlist.length===0){
        return(
            <div className="p-6 text-center">
                <h1 className="text-2xl font-bold">No Movies in Watchlist 🎬</h1>
            </div>
        )

    }
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Watchlist</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {watchlist.map(movie=>(
            <MovieCard movie={movie} key={movie.id}/>
        ))}
        </div>
     
    </div>
  )
}

export default WatchList
