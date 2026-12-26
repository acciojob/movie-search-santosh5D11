import React, { useState, useEffect } from "react";
import "./MovieSearch.css";
function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    setError("");
    setMovies([]);

    fetch(
      "https://www.omdbapi.com/?apikey=99eb9fd1&s=" +
        encodeURIComponent(query) +
        "&type=movie",
    )
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if (data.Response === "True") {
          setMovies(data.Search);
          setError("");
        } else {
          setMovies([]);
          setError("Invalid movie name. Please try again.");
        }
      })
      .catch(function (err) {
        setMovies([]);
        setError("Something went wrong. Please try again.");
      })
      .finally(function () {
        setLoading(false);
      });
  }, [query]);

  function handleSearch(e) {
    e.preventDefault();

    if (!searchTerm.trim()) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
      return;
    }

    setQuery(searchTerm.trim());
  }

  return (
    <div className="movie-app">
      <h1>Movie Search</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={function (e) {
            setSearchTerm(e.target.value);
          }}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading && <p>Loading movies...</p>}

      <div className="movie-list">
        {movies.map(function (movie) {
          return (
            <div className="movie-card" key={movie.imdbID}>
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://placehold.co/300x450?text=No+Poster"
                }
                alt={movie.Title}
              />

              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>Release Year: {movie.Year}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MovieSearch;
