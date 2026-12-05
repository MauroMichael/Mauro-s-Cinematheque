import { useEffect, useState } from 'react';
import { getAllFilms } from '../api/films';
import styles from '../styles/Home.module.css';
import { FilmCard } from '../components/FilmCard';

export default function Home() {
  const [films, setFilms] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    name: '',
    format: '',
    genre: '',
  });
  const [appliedFilters, setAppliedFilters] = useState({});

  function handleSearch(event) {
    event.preventDefault();
    setAppliedFilters({ ...filters });
  }

  useEffect(() => {
    async function fetchFilms() {
      setLoading(true);
      setError(null);
      try {
        const response = await getAllFilms(appliedFilters);
        setFilms(response.films ?? response);
      } catch (error) {
        console.error('Error fetching films:', error);
        setError('Failed to fetch films. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchFilms();
  }, [appliedFilters]);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Mauro Cinematheque</h1>
      {loading && (
        <div className={styles.cinemaLoader}>
          <div className={styles.loaderTrack}>
            <div className={styles.flameTrail} />
            <img
              src="/delorean.png"
              alt="DeLorean"
              className={styles.deloreanImage}
            />
          </div>

          <p className={styles.loaderText}>Loading at 88 mph...</p>
        </div>
      )}
      {error && <p style={{ color: 'red' }}>{error}</p >}

      {!loading && films.length === 0 && <p>No films available.</p>}

      <form className={styles.filters} onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Filter by name..."
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Filter by genre..."
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
        />

        <select
          type="text"
          placeholder="Filter by format..."
          value={filters.format}
          onChange={(e) => setFilters({ ...filters, format: e.target.value })}
        >
          <option value="">All formats </option>
          <option value="DVD">DVD</option>
          <option value="BLURAY">Blu-ray</option>
          <option value="VHS">VHS</option>
          <option value="COMPILED_DVD ">Comp. DVD</option>
          <option value="COMPILED_BLURAY">Comp. Blu-ray</option>
        </select>
        <button type="submit">Search</button>
      </form>

      {films.length > 0 && (
        <div className={styles.filmContainer}>
          {films.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </main>
  );
}