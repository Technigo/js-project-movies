import styled from "styled-components";
import { Link, useLocation } from "react-router";
import { device } from "../styles/Responsive";

const HeaderContainer = styled.header`
  width: 100%;
  padding: 20px 40px;
  background-color: #1a1a1a;
  border-bottom: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;

  @media ${device.tablet} {
    padding: 15px 30px;
  }

  @media ${device.mobile} {
    padding: 15px 20px;
  }
`;

const BackLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 400;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;

  &:hover {
    color: #ffd700;
  }

  @media ${device.mobile} {
    font-size: 0.9rem;
  }
`;

const Title = styled.h1`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 1.8rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
  white-space: nowrap;

  @media ${device.tablet} {
    font-size: 1.5rem;
  }

  @media ${device.mobile} {
    font-size: 1.3rem;
  }
`;

const Spacer = styled.div`
  width: ${(props) => (props.showBack ? "140px" : "0")};
  transition: width 0.3s ease;

  @media ${device.mobile} {
    width: ${(props) => (props.showBack ? "120px" : "0")};
  }
`;

export function Header() {
  const location = useLocation();
  const showBack = location.pathname !== "/";

  return (
    <HeaderContainer>
      {showBack && <BackLink to="/">← Back</BackLink>}
      <Title>🍿usePopcorn</Title>
      <Spacer showBack={showBack} />
    </HeaderContainer>
  );
}
