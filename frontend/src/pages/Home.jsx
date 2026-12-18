import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies.....");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  // Just another way (withoutAPI) for understanding the concept
  // const movies = [
  //   { id: 1, title: "Dhurandhar", release_date: "2025" },
  //   { id: 2, title: "Dhurandhar 2", release_date: "2026" },
  //   { id: 3, title: "Narsimha", release_date: "2025" },
  //   { id: 4, title: "John Wick", release_date: "2012" },
  // ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch {
      console.log(err);
      setError("Failed to load movies.....");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="Search-Bar">
        <input
          type="text"
          placeholder="Search for movies....."
          className="Search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" classsName="search-btn">
          Search
        </button>
      </form>
      {loading ? (
        <div className="loading">Loading......</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            // movie.title.toLowerCase().startsWith(searchQuery) && ()
            <MovieCard film={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
