import { createContext, useContext, useEffect, useState } from "react";
import moviesData from "../data/movies.json";

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    // simulate loading
    setTimeout(() => {
      setMovies(moviesData);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <MovieContext.Provider
      value={{
        movies,
        search,
        setSearch,
        genre,
        setGenre,
        sort,
        setSort,
        loading,
        selectedMovie,
        setSelectedMovie
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}


export function useMovies() {
  return useContext(MovieContext);
}
