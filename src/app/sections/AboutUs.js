"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { business } from "@/app/data/site";
import { Counting } from "./Counting";
import {
  Container,
  Eyebrow,
  IconChip,
  Lead,
  Section,
  SectionTitle,
} from "@/app/components/ui";

export const AboutUs = () => {
  const sectionData = homePage.about;

  return (
    <Section $tone="deep" id="about">
      <Container>
        <Grid>
          <Visual data-aos="fade-right">
            <Photo>
              <Image
                src={sectionData.image}
                alt={sectionData.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
              />
            </Photo>
            <Since>
              <span>Since</span>
              <strong>{business.foundedYear}</strong>
            </Since>
          </Visual>

          <Content>
            <Eyebrow data-aos="fade-up">{sectionData.smallHeading}</Eyebrow>
            <SectionTitle data-aos="fade-up">
              {sectionData.heading}
            </SectionTitle>
            <Lead data-aos="fade-up">{sectionData.description}</Lead>
            <Highlights>
              {sectionData.highlights.map((item, index) => (
                <li
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                >
                  <IconChip $size={44}>
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                  </IconChip>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </Highlights>
          </Content>
        </Grid>

        <Stats data-aos="fade-up">
          <Counting />
        </Stats>
      </Container>
    </Section>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  align-items: center;
  gap: clamp(40px, 6vw, 80px);

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Visual = styled.div`
  position: relative;
`;

const Photo = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};

  img {
    object-fit: cover;
  }

  @media (max-width: 960px) {
    aspect-ratio: 3 / 2;
  }
`;

const Since = styled.div`
  position: absolute;
  right: -20px;
  bottom: 32px;
  display: flex;
  flex-direction: column;
  padding: 20px 26px;
  border-radius: ${({ theme }) => theme.radii.lg};
  color: #fff;
  background: ${({ theme }) => theme.colors.primary};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  span {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.85;
  }
  strong {
    font-family: var(--font-display), serif;
    font-size: 44px;
    font-weight: 500;
    line-height: 1;
  }

  @media (max-width: 960px) {
    right: 16px;
    bottom: 16px;
    padding: 14px 18px;
    strong {
      font-size: 34px;
    }
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Highlights = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 12px;

  li {
    display: flex;
    gap: 14px;
  }
  h3 {
    font-family: var(--font-sans), sans-serif;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.3;
  }
  p {
    margin-top: 4px;
    font-size: 14px;
    line-height: 1.55;
    color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Stats = styled.div`
  margin-top: clamp(48px, 6vw, 72px);
`;
