import { useMovies } from "../context/MovieContext";
import MovieCard from "./MovieCard";

export default function MovieGrid() {
  const { movies, search, genre, sort } = useMovies();

  let filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  if (genre !== "All") {
    filtered = filtered.filter((m) => m.genre === genre);
  }

  if (sort === "newest") filtered.sort((a, b) => b.year - a.year);
  if (sort === "oldest") filtered.sort((a, b) => a.year - b.year);
  if (sort === "ratingLow") filtered.sort((a, b) => a.rating - b.rating);
  if (sort === "az") filtered.sort((a, b) => a.title.localeCompare(b.title));

  if (!filtered.length) return <p className="center">No results found</p>;

  return (
    <div className="grid">
      {filtered.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
