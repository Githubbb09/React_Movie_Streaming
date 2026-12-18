import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your favourites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            // movie.title.toLowerCase().startsWith(searchQuery) && ()
            <MovieCard film={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <h2>No favourite Movies yet....</h2>
      <p>your Favourite movies will appear here.....</p>
    </>
  );
}

export default Favorites;
