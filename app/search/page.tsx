import MovieCard from "../components/MovieCard";
import { Grid } from "@mui/material";
import { API_KEY, fetchFromTMDB } from "../lib/tmdb";
import { MoviesResponse } from "../types";

interface Props {
  searchParams: Promise<{ search?: string }>;
}

export default async function SearchPage({ searchParams }: Readonly<Props>) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.search;
  console.log(query);

  if (!query) return <p>Escribí algo para buscar</p>;

  const movies: MoviesResponse = await fetchFromTMDB(
    `/search/movie?query=${encodeURIComponent(query)}&api_key=${API_KEY}`
  );

  return (
    <Grid container spacing={2}>
      {movies?.results?.map(movie => (
        <Grid key={movie.id} size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
          <MovieCard movie={movie} />
        </Grid>
      ))}
    </Grid>
  );
}
