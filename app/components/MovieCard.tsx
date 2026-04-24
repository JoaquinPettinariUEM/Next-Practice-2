import Image from "next/image";
import { Movie } from "../types";
import Link from "next/link";
interface Props {
  movie: Movie;
}

export default function MovieCard({ movie }: Readonly<Props>) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <Image
        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt={movie.title}
        width={300}
        height={300}
      />
      <h3>{movie.title}</h3>
    </Link>
  );
}
