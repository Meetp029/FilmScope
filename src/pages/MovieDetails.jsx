import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getMovieDetails, getMovieTrailer } from "../features/moviesSlice";

function MovieDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedMovie, error, loading, trailer } = useSelector(
    (state) => state.movies
  );

  const officialTrailer = trailer?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );

  useEffect(() => {
    if (id) {
      dispatch(getMovieDetails(id));
      dispatch(getMovieTrailer(id));
    }
  }, [id, dispatch]);

  if (loading) return <p className="text-center">Loading movie details...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!selectedMovie) return null;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      {/* Left side - poster */}
      <div className="flex justify-center">
        <img
          src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
          alt={selectedMovie.title}
          className="w-72 rounded-xl shadow-lg"
        />
      </div>

      {/* Right side - details */}
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-3">{selectedMovie.title}</h2>
          <p className="text-gray-600 mb-4">{selectedMovie.overview}</p>
          <p>
            <strong>Release Date:</strong> {selectedMovie.release_date}
          </p>
          <p>
            <strong>Rating:</strong> {selectedMovie.vote_average} ⭐
          </p>
        </div>

        {/* Trailer */}
        {officialTrailer && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Watch Trailer 🎬</h3>
            <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${officialTrailer.key}`}
                title="Movie Trailer"
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
