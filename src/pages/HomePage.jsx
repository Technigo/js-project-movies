import { getMoviesUrl } from "../api";
import styled from "styled-components";
import { useState, useEffect } from "react";
import { Loader } from "../components/Loader";
import { device } from "../styles/Responsive";
import { Link } from "react-router";

const PageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
`;

const FiltersContainer = styled.div`
  position: relative;
  z-index: 1;
  padding: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);

  @media ${device.mobile} {
    padding: 15px;
    gap: 15px;
    flex-direction: column;
  }
`;

const Select = styled.select`
  padding: 10px 15px;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background-color: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-family: "Montserrat", sans-serif;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #ffd700;
    background-color: rgba(0, 0, 0, 0.8);
  }

  &:focus {
    outline: none;
    border-color: #ffd700;
    box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.2);
  }

  option {
    background-color: #1a1a1a;
    color: #fff;
  }
`;

const MoviesGrid = styled.div`
  width: 100%;
  flex: 1;
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 30px;
  row-gap: 30px;
  position: relative;
  z-index: 1;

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
  width: 100%;
  aspect-ratio: 1;
  background-image: ${(props) =>
    props.backgroundImage ? `url(${props.backgroundImage})` : "none"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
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
      to bottom,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.3) 50%,
      rgba(0, 0, 0, 0.7) 100%
    );
    opacity: 0.6;
    transition: opacity 0.4s ease;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(255, 215, 0, 0.1) 0%,
      rgba(255, 215, 0, 0) 100%
    );
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  &:hover {
    transform: translateY(-12px) scale(1.05);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 215, 0, 0.3);

    &::before {
      opacity: 0.8;
    }

    &::after {
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(-8px) scale(1.03);
  }
`;

const PaginationContainer = styled.div`
  position: relative;
  z-index: 1;
  padding: 30px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);

  @media ${device.mobile} {
    padding: 20px 15px;
    gap: 10px;
    flex-wrap: wrap;
  }
`;

const PaginationButton = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background-color: ${(props) =>
    props.active ? "rgba(255, 215, 0, 0.2)" : "rgba(0, 0, 0, 0.6)"};
  color: #fff;
  font-family: "Montserrat", sans-serif;
  font-size: 1rem;
  font-weight: ${(props) => (props.active ? "600" : "400")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  transition: all 0.3s ease;
  min-width: 45px;
  opacity: ${(props) => (props.disabled ? "0.5" : "1")};

  &:hover:not(:disabled) {
    border-color: #ffd700;
    background-color: rgba(255, 215, 0, 0.2);
    transform: translateY(-2px);
  }

  &:disabled {
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  padding: 0 10px;
`;

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortType, setSortType] = useState("popular");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Загрузка фильмов
  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        const url = getMoviesUrl(sortType, page);
        const res = await fetch(url);
        if (!res.ok) throw new Error("Something went wrong");

        const data = await res.json();
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (err) {
        console.error("Error fetching movies:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovies();
  }, [sortType, page]);

  // Сброс страницы при смене сортировки
  useEffect(() => {
    setPage(1);
  }, [sortType]);

  const imgURL = "https://image.tmdb.org/t/p/w500/";

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisible = 5;
    let startPage = Math.max(1, page - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    buttons.push(
      <PaginationButton
        key="prev"
        onClick={() => handlePageChange(page - 1)}
        disabled={page === 1}
      >
        ←
      </PaginationButton>
    );

    if (startPage > 1) {
      buttons.push(
        <PaginationButton
          key={1}
          onClick={() => handlePageChange(1)}
          active={page === 1}
        >
          1
        </PaginationButton>
      );
      if (startPage > 2) {
        buttons.push(<PageInfo key="ellipsis1">...</PageInfo>);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <PaginationButton
          key={i}
          onClick={() => handlePageChange(i)}
          active={page === i}
        >
          {i}
        </PaginationButton>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push(<PageInfo key="ellipsis2">...</PageInfo>);
      }
      buttons.push(
        <PaginationButton
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          active={page === totalPages}
        >
          {totalPages}
        </PaginationButton>
      );
    }

    buttons.push(
      <PaginationButton
        key="next"
        onClick={() => handlePageChange(page + 1)}
        disabled={page === totalPages}
      >
        →
      </PaginationButton>
    );

    return buttons;
  };

  return (
    <PageContainer>
      <FiltersContainer>
        <Select value={sortType} onChange={(e) => setSortType(e.target.value)}>
          <option value="popular">Popular</option>
          <option value="top_rated">Top Rated</option>
          <option value="upcoming">Upcoming</option>
          <option value="now_playing">Now Playing</option>
        </Select>
      </FiltersContainer>

      {isLoading && <Loader />}

      <MoviesGrid>
        {!isLoading &&
          movies &&
          movies.map((movie) => (
            <Link to={`/movies/${movie.id}`} key={movie.id}>
              <GridCell
                backgroundImage={
                  movie.poster_path ? `${imgURL}${movie.poster_path}` : null
                }
              />
            </Link>
          ))}
      </MoviesGrid>

      {!isLoading && totalPages > 1 && (
        <PaginationContainer>{renderPaginationButtons()}</PaginationContainer>
      )}
    </PageContainer>
  );
}
