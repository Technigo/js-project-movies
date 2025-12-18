import styled from "styled-components";
import { device } from "../styles/Responsive";

const ContentWrapper = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 40px;
  align-items: start;

  @media ${device.tablet} {
    grid-template-columns: 250px 1fr;
    gap: 30px;
  }

  @media ${device.tabletSmall} {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  @media ${device.mobile} {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }
`;

const MoviePoster = styled.div`
  max-width: 250px;
  max-height: 380px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);

  img {
    max-width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    object-fit: cover;
  }

  @media ${device.mobile} {
    max-width: 250px;
    margin: 0 auto;
  }
`;

const MovieInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const MovieTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);

  @media ${device.tablet} {
    font-size: 2.5rem;
  }

  @media ${device.mobile} {
    font-size: 2rem;
  }
`;

const MovieBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
`;

const MovieRating = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  border-radius: 25px;
  backdrop-filter: blur(10px);
  width: fit-content;
  font-size: 1.2rem;
  font-weight: 600;

  @media ${device.mobile} {
    margin: 0 auto;
    font-size: 1rem;
    padding: 8px 16px;
  }
`;

const MovieRunTime = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  border-radius: 25px;
  backdrop-filter: blur(10px);
  width: fit-content;
  font-size: 1.2rem;
  font-weight: 600;

  @media ${device.mobile} {
    margin: 0 auto;
    font-size: 1rem;
    padding: 8px 16px;
  }
`;

const MovieRelease = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  border-radius: 25px;
  backdrop-filter: blur(10px);
  width: fit-content;
  font-size: 1.2rem;
  font-weight: 600;

  @media ${device.mobile} {
    margin: 0 auto;
    font-size: 1rem;
    padding: 8px 16px;
  }
`;

const MovieDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.5);

  @media ${device.tablet} {
    font-size: 1rem;
  }

  @media ${device.mobile} {
    font-size: 0.95rem;
  }
`;

export function MovieCard({
  title = "title",
  description = "description",
  rating = "0",
  runtime = "0",
  release = "0",
  posterImage = null,
}) {
  const imgURL = "https://image.tmdb.org/t/p/w500/";

  return (
    <ContentWrapper>
      <MoviePoster>
        {posterImage ? (
          <img src={`${imgURL}${posterImage}`} alt={title} />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#666",
              fontSize: "1.2rem",
            }}
          >
            Постер фильма
          </div>
        )}
      </MoviePoster>

      <MovieInfo>
        <MovieTitle>{title}</MovieTitle>
        <MovieBox>
          <MovieRating>⭐ {rating}</MovieRating>
          <MovieRunTime>🎬 {runtime} min.</MovieRunTime>
          <MovieRelease>📅 {release}</MovieRelease>
        </MovieBox>
        <MovieDescription>{description}</MovieDescription>
      </MovieInfo>
    </ContentWrapper>
  );
}
