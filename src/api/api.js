    import axios from "axios";

    export const API_KEY = import.meta.env.VITE_TMDB_KEY;
    const BASE_URL='https://api.themoviedb.org/3';


    export const fetchTrendingMovies=async()=>{
        const response=await axios.get(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
        return response.data;
    }

    export const fetchPopularMovies=async()=>{
        const response=await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
        return response.data;
    } 

    export const fetchMovieDetail=async(movieId)=>{
        try {
            const response = await axios.get(
            `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`
            );
            return response.data; 
            } catch (error) {
              throw new Error("Failed to fetch MovieDetails");
            }
    }

    export const fetchMovieTrailer = async (movieId) => {
      const response = await axios.get
      (`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`);
      return response.data;
    }

    export const searchMovies = async (query) => {
      const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
      return response.data;
    };