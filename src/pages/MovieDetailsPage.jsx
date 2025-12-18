import styled from "styled-components";
import { API_KEY } from "../api";
import { MovieCard } from "../components/MovieCard";
import { Loader } from "../components/Loader";
import { useParams } from "react-router";
import { useState, useEffect } from "react";

const MovieCardContainer = styled.div`
  min-height: 84vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    opacity: 0.3;
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.7) 0%,
      rgba(0, 0, 0, 0.5) 50%,
      rgba(0, 0, 0, 0.8) 100%
    );
    z-index: 1;
  }
`;

export default function MovieDetailsPage() {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const params = useParams();

  console.log(movie);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${params.id}?api_key=${API_KEY}`
        );
        if (!res.ok) throw new Error("Something went wrong");
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovies();
  }, [params.id]);

  return (
    <MovieCardContainer>
      <>
        {isLoading && <Loader />}
        {movie && (
          <MovieCard
            title={movie.original_title}
            description={movie.overview}
            rating={movie.vote_average}
            runtime={movie.runtime}
            release={movie.release_date}
            posterImage={movie.poster_path}
          ></MovieCard>
        )}
      </>
    </MovieCardContainer>
  );
}
