"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import { Container, Lead } from "./ui";
import heroBackground from "#/hero-background.webp";

// Dark banner at the top of inner pages: breadcrumb, title, an optional
// description, and anything passed as children (for example jump links).
// `breadcrumb` is the page's name in the trail, if it differs from the title.
export const PageHeader = ({
  title,
  breadcrumb = title,
  description,
  image = heroBackground,
  children,
}) => (
  <Wrapper>
    <Backdrop src={image} alt="" fill priority sizes="100vw" />
    <Container>
      <Breadcrumb aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <i className="bi bi-chevron-right" aria-hidden="true" />
        <span aria-current="page">{breadcrumb}</span>
      </Breadcrumb>
      <Title data-aos="fade-up">{title}</Title>
      {description && (
        <Lead $onDark data-aos="fade-up" data-aos-delay="80">
          {description}
        </Lead>
      )}
      {children}
    </Container>
  </Wrapper>
);

const Wrapper = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(56px, 9vw, 120px) 0 clamp(48px, 7vw, 88px);
  color: ${({ theme }) => theme.colors.onDark};
  background: ${({ theme }) => theme.colors.ink};

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(
        60% 90% at 100% 0%,
        rgba(32, 124, 242, 0.45),
        transparent 60%
      ),
      linear-gradient(180deg, rgba(13, 27, 46, 0.82), rgba(13, 27, 46, 0.96));
  }

  ${Lead} {
    max-width: 62ch;
  }
`;

const Backdrop = styled(Image)`
  z-index: -2;
  object-fit: cover;
  object-position: center 70%;
`;

const Breadcrumb = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.onDarkMuted};

  i {
    font-size: 10px;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.onDark};
  }
  span {
    color: ${({ theme }) => theme.colors.onDark};
  }
`;

const Title = styled.h1`
  margin-bottom: 18px;
  font-size: clamp(44px, 7vw, 80px);
  color: ${({ theme }) => theme.colors.onDark};
`;
