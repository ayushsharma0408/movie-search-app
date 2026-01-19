import { useMovies } from "../context/MovieContext";

export default function SortControls() {
  const { sort, setSort } = useMovies();

  return (
    <select value={sort} onChange={(e) => setSort(e.target.value)}>
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
      <option value="ratingLow">Rating Low to High</option>
      <option value="az">Title A-Z</option>
    </select>
  );
}
