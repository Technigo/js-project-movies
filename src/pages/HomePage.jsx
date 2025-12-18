import { POPULAR_MOVIES_URL } from "../api";
import styled from "styled-components";
import { useState, useEffect } from "react";
import { Loader } from "../components/Loader";
import { device } from "../styles/Responsive";
import { Link } from "react-router";

const PopularContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 30px;
  row-gap: 30px;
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

  @media ${device.tablet} {
    grid-template-columns: repeat(3, 1fr);
    column-gap: 25px;
    row-gap: 25px;
    padding: 15px;
  }

  @media ${device.mobile} {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 15px;
    row-gap: 15px;
    padding: 10px;
  }
`;

const GridCell = styled.div`
  aspect-ratio: 1;

  background-image: ${(props) =>
    props.backgroundImage ? `url(${props.backgroundImage})` : "none"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.1) 0%,
      rgba(255, 255, 255, 0) 100%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    background-color: #3a3a3a;
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.5);

    &::before {
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(-4px) scale(1);
  }
`;

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        const res = await fetch(POPULAR_MOVIES_URL);
        if (!res.ok) throw new Error("Something went wrong");

        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovies();
  }, []);

  const imgURL = "https://image.tmdb.org/t/p/w500/";

  return (
    <PopularContainer>
      {isLoading && <Loader />}{" "}
      {movies &&
        movies.map((movie) => (
          <Link to={`/movies/${movie.id}`} key={movie.id}>
            <GridCell
              backgroundImage={`${imgURL}${movie.poster_path}`}
            ></GridCell>
          </Link>
        ))}
    </PopularContainer>
  );
}
