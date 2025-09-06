import React from 'react'
import { useSelector } from 'react-redux'
import MovieCard from '../components/MovieCard'

function Favorites() {
  const {favorites}=useSelector(state=>state.movies)
  if(favorites.length===0){
     return(
            <div className="p-6 text-center">
                <h1 className="text-2xl font-bold">No Movies in Favoraties 🎬</h1>
            </div>
        )

  }
  return (
       <div className="p-4">
        <h2 className="text-2xl font-bold mb-6">Your Favorites</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {favorites.map((movie)=>(
        <MovieCard key={movie.id} movie={movie}/>
      ))}
    </div>
     </div>
  )
}

export default Favorites
