import React,{useState} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import MovieCard from '../components/MovieCard';
import { getSerchMovie } from '../features/moviesSlice';

function Search() {
  const [query,setQuery]=useState("");
  const dispatch=useDispatch();
  const {searchResults,loading,error}=useSelector(state=>state.movies)

 if (loading) return <p className="text-center">Serching  Movie...</p>;
 if (error) return <p className="text-red-500">Error: {error}</p>;

   const handleSerch=(e)=>{
   e.preventDefault();
   if(!query.trim()) return;
   dispatch(getSerchMovie(query));
   
  
   }
  return (
    <div className="p-4">
      <form onSubmit={handleSerch} className="flex justify-center gap-2 mb-6">
      <input
      type='text'
      value={query}
      onChange={(e)=>(setQuery(e.target.value))}
      placeholder='Search for the Movie..'
      className="border rounded-xl px-4 py-2 w-72 focus:outline-none"/>

      <button
      type="submit"
       className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700">
          Search
      </button>

      </form>
     <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {
          searchResults.length>0?(
            searchResults.map((movie)=>(
          <MovieCard key={movie.id} movie={movie}/>
        ))
          ):( <p className="col-span-full text-center">No movies found</p>)
        }
      </div>
    </div>
  )
}

export default Search
