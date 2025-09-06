import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchTrendingMovies, fetchPopularMovies ,fetchMovieDetail,fetchMovieTrailer,API_KEY,searchMovies} from "../api/api";

export const getTrendingMovies = createAsyncThunk(
  "movies/getTrending",
  async () => {
    const data = await fetchTrendingMovies();
    return data.results;
  }
);

export const getPopularMovies = createAsyncThunk(
  "movies/getPopular",
  async () => {
    const data = await fetchPopularMovies();
    return data.results;
  }
);

export const getMovieDetails=createAsyncThunk("movie/getDetails",
  async(id)=>
    {
      const data = await fetchMovieDetail(id);
      return data;
    })

export const getMovieTrailer = createAsyncThunk(
  "movies/getMovieTrailer",
  async (id) => {
      const data= await fetchMovieTrailer(id);
      return data.results;
  }
);

export const getSerchMovie=createAsyncThunk("movie/serch",
  async(query,{rejectWithValue})=>{
    try{
        const data =await searchMovies(query);
          return data.results;
    }catch(err){
      return rejectWithValue(err.message);
    }

  }
)

const initialState = {
  trending: [],
  popular: [],
  selectedMovie: [],
  trailer: [],
  searchResults:[],
  watchlist:[],
  favorites:[],
  loading: false,
  status: "idle",
  error: null,
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setTrending: (state, action) => {
      state.trending = action.payload;
    },
    setPopular: (state, action) => {
      state.popular = action.payload;
    },
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload;
    },
    setaddToWatchlist:(state,action)=>{
      if(!state.watchlist.some(movie=>movie.id===action.payload)){
        state.watchlist.push(action.payload);
      }
    },
    removeFromWatchlist:(state,action)=>{
      state.watchlist=state.watchlist.filter(movie=>movie.id !== action.payload);
    },
    setAddToFavorite:(state,action)=>{
      if(!state.favorites.some(movie=>movie.id===action.payload)){
        state.favorites.push(action.payload);
      }
    },
    removeFromFavorite:(state,action)=>{
      state.favorites=state.favorites.filter(movie=>movie.id !==action.payload);
    }
  },

  extraReducers: (builder) => {
  builder

  //Trending

     .addCase(getTrendingMovies.pending, (state) => {
      state.loading = true
     
    })

    .addCase(getTrendingMovies.fulfilled, (state, action) => {
      state.loading=false
      state.trending = action.payload
    })

     .addCase(getTrendingMovies.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })

    // Popular

    .addCase(getPopularMovies.pending, (state) => {
      state.loading = true
      
    })

    .addCase(getPopularMovies.fulfilled, (state, action) => {
      state.loading=false
      state.popular = action.payload
    })
   
   
    .addCase(getPopularMovies.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
   })
    //movieDetails

      .addCase(getMovieDetails.pending,(state)=>{
          state.loading=true;
      })

    .addCase(getMovieDetails.fulfilled,(state,action)=>{
      state.loading=false;
      state.selectedMovie=action.payload;
    })
    .addCase(getMovieDetails.rejected,(state,action)=>{
      state.loading=false;
      state.error=action.error.message;
    })

    //Trailer

   .addCase(getMovieTrailer.pending, (state) => {
  state.loading = true;
    })

  .addCase(getMovieTrailer.fulfilled, (state, action) => {
      state.loading = false;
      state.trailer = action.payload;
      })
      
  .addCase(getMovieTrailer.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
})

//Serching...

 .addCase(getSerchMovie.pending, (state) => {
      state.loading = true
     
    })

    .addCase(getSerchMovie.fulfilled, (state, action) => {
      state.loading=false
      state.searchResults = action.payload
    })

     .addCase(getSerchMovie.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
}

});

export const { setTrending, setPopular, setSelectedMovie,setAddToFavorite,setaddToWatchlist,removeFromFavorite,removeFromWatchlist} = movieSlice.actions;
export default movieSlice.reducer;
