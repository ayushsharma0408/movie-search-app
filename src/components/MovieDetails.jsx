import { useMovies } from "../context/MovieContext";

export default function MovieDetails() {
  const { selectedMovie, setSelectedMovie } = useMovies();

  if (!selectedMovie) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{selectedMovie.title}</h2>
        <p>{selectedMovie.overview}</p>
        <p>Genre: {selectedMovie.genre}</p>
        <p>Year: {selectedMovie.year}</p>
        <p>Rating: {selectedMovie.rating}</p>
        <button onClick={() => setSelectedMovie(null)}>Close</button>
      </div>
    </div>
  );
}
