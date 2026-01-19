import { useMovies } from "../context/MovieContext";

export default function MovieCard({ movie }) {
  const { setSelectedMovie } = useMovies();

  return (
    <div className="card" onClick={() => setSelectedMovie(movie)}>
      <h3>{movie.title}</h3>

      <div className="meta">Year: {movie.year}</div>

      <div className="rating">
        ⭐ {movie.rating}
      </div>

      <div className="genre">{movie.genre}</div>
    </div>
  );
}
