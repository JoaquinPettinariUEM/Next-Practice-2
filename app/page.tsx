import { Grid } from "@mui/material";
import { API_KEY, fetchFromTMDB } from "./lib/tmdb";
import MovieCard from "./components/MovieCard";
import { MoviesResponse } from "./types";

export default async function Home() {
  const movies: MoviesResponse = await fetchFromTMDB(`/movie/popular?api_key=${API_KEY}`);

  return (
    <div>
      <h1>Películas populares</h1>
      <Grid container spacing={2}>
        {movies?.results?.map(movie => (
          <Grid key={movie.id} size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
            <MovieCard movie={movie} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
