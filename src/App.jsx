import Header from "./components/Header";
import FilterControls from "./components/FilterControls";
import SortControls from "./components/SortControls";
import MovieGrid from "./components/MovieGrid";
import MovieDetails from "./components/MovieDetails";
import { useMovies } from "./context/MovieContext";

export default function App() {
  const { loading, movies } = useMovies();

  if (loading) return <p className="center">Loading movies...</p>;
  if (!movies.length) return <p className="center">No movies available</p>;

  return (
    <div className="page">
      <div className="dashboard">
        <Header />

        <div className="controls">
          <FilterControls />
          <SortControls />
        </div>

        <MovieGrid />
        <MovieDetails />
      </div>
    </div>
  );

}
