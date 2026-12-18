"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionTitle,
} from "@/app/components/ui";

export const Gallery = () => {
  const sectionData = homePage.gallery;

  return (
    <Section id="gallery">
      <Container>
        <Header data-aos="fade-up">
          <div>
            <Eyebrow>{sectionData.smallHeading}</Eyebrow>
            <SectionTitle>{sectionData.heading}</SectionTitle>
          </div>
          <Lead>{sectionData.description}</Lead>
          <ButtonLink href="/gallery" $variant="ghost">
            View gallery <i className="bi bi-arrow-right" aria-hidden="true" />
          </ButtonLink>
        </Header>

        <Grid>
          {sectionData.images.map(({ area, image, alt }, index) => (
            <Tile
              key={area}
              className={area}
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes={
                  area === "Column1"
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, 25vw"
                }
              />
              <Caption aria-hidden="true">{alt}</Caption>
            </Tile>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

const Header = styled.header`
  display: grid;
  grid-template-columns: 1.1fr 1fr auto;
  align-items: end;
  gap: 24px 48px;
  margin-bottom: clamp(36px, 5vw, 56px);

  & > div {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    align-items: start;
    & > a {
      justify-self: start;
    }
  }
`;

// `area` names in pages.js place each image in this grid
const Grid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: repeat(2, clamp(200px, 22vw, 290px));
  grid-template-areas:
    "Column1 Column21 Column31"
    "Column1 Column22 Column32";
  gap: 16px;

  .Column1 {
    grid-area: Column1;
  }
  .Column21 {
    grid-area: Column21;
  }
  .Column22 {
    grid-area: Column22;
  }
  .Column31 {
    grid-area: Column31;
  }
  .Column32 {
    grid-area: Column32;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 260px repeat(2, 170px);
    grid-template-areas:
      "Column1 Column1"
      "Column21 Column31"
      "Column22 Column32";
    gap: 10px;
  }

  @media (max-width: 420px) {
    grid-template-rows: 220px repeat(2, 140px);
  }
`;

const Caption = styled.span`
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.ink};
  background: rgba(255, 255, 255, 0.92);
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;

  @media (hover: none) {
    display: none;
  }
`;

const Tile = styled.figure`
  position: relative;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.paperDeep};

  img {
    object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.05);
  }
  &:hover ${Caption} {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    border-radius: ${({ theme }) => theme.radii.md};
  }
`;
