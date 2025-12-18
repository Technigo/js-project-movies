import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const LoaderContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 9999;
`;

const Spinner = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top: 4px solid #ffd700;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LoadingText = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  font-weight: 400;
  margin: 0;
  letter-spacing: 1px;
`;

const DotsContainer = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  background-color: #ffd700;
  border-radius: 50%;
  animation: ${pulse} 1.4s ease-in-out infinite;
  
  &:nth-child(1) {
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  &:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

export function Loader() {
  return (
    <LoaderContainer>
      <Spinner />
      <LoadingWrapper>
        <LoadingText>Loading</LoadingText>
        <DotsContainer>
          <Dot />
          <Dot />
          <Dot />
        </DotsContainer>
      </LoadingWrapper>
    </LoaderContainer>
  );
}
