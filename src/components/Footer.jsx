import styled from "styled-components";
import { device } from "../styles/Responsive";

const FooterContainer = styled.footer`
  width: 100%;
  padding: 30px 40px;
  background-color: #1a1a1a;
  border-top: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: auto;

  @media ${device.tablet} {
    padding: 25px 30px;
  }

  @media ${device.mobile} {
    padding: 20px;
  }
`;

const FooterText = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  font-weight: 400;
  margin: 0;
  text-align: center;

  @media ${device.mobile} {
    font-size: 0.85rem;
  }
`;

export function Footer() {
  return (
    <FooterContainer>
      <FooterText>All rights reserved 2025</FooterText>
    </FooterContainer>
  );
}
