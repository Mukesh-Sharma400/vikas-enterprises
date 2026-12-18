"use client";

import styled from "styled-components";
import { Header, HEADER_HEIGHT } from "./Header";
import { Footer } from "./Footer";

export function BaseLayout({ children }) {
  return (
    <>
      <Header />
      <Main id="main">{children}</Main>
      <Footer />
    </>
  );
}

const Main = styled.main`
  padding-top: ${HEADER_HEIGHT.desktop}px;

  @media (max-width: 1023px) {
    padding-top: ${HEADER_HEIGHT.mobile}px;
  }
`;
