import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({ film }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(film.id);

  function onFavouriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(film.id);
    else addToFavorites(film);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}
          alt={film.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavouriteClick}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{film.title}</h3>
        <p>{film.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}

export default MovieCard;
