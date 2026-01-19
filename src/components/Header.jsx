import { useMovies } from "../context/MovieContext";

export default function Header() {
  const { search, setSearch } = useMovies();

  return (
    <header className="header">
      <h1>Movie Search</h1>
      <input
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  );
}
