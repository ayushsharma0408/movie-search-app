import { useMovies } from "../context/MovieContext";

export default function FilterControls() {
  const { genre, setGenre } = useMovies();

  return (
    <select value={genre} onChange={(e) => setGenre(e.target.value)}>
      <option value="All">All Genres</option>
      <option value="Action">Action</option>
      <option value="Drama">Drama</option>
      <option value="Sci-Fi">Sci-Fi</option>
    </select>
  );
}
