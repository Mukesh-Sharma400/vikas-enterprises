"use client";

import Image from "next/image";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { business, services, stats } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import { CircularRotatingText } from "@/app/components/CircularRotatingText";
import { Button, ButtonAnchor, Container, IconChip } from "@/app/components/ui";
import heroBackground from "#/hero-background.webp";

export const Hero = () => {
  const { openContact } = useContact();
  const sectionData = homePage.hero;

  // "25+ Years", "100+ Projects" and the number of services
  const proof = [
    ...stats.slice(0, 2).map((stat) => ({
      value: `${stat.value}${stat.suffix}`,
      label: stat.label.join(" "),
    })),
    { value: services.length, label: "Services under one roof" },
  ];

  return (
    <Wrapper>
      <Grid>
        <Copy>
          <Pill data-aos="fade-up">
            <span aria-hidden="true" />
            {sectionData.eyebrow}
          </Pill>
          <Heading data-aos="fade-up" data-aos-delay="80">
            {sectionData.heading} <em>{sectionData.headingAccent}</em>
          </Heading>
          <Description data-aos="fade-up" data-aos-delay="160">
            {sectionData.description}
          </Description>
          <Buttons data-aos="fade-up" data-aos-delay="240">
            <Button onClick={() => openContact()}>
              Get a Free Quote{" "}
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Button>
            <ButtonAnchor $variant="ghost" href={`tel:${business.phone}`}>
              <i className="bi bi-telephone-fill" aria-hidden="true" />
              {business.phoneDisplay}
            </ButtonAnchor>
          </Buttons>
          <Proof data-aos="fade-up" data-aos-delay="320">
            {proof.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </Proof>
        </Copy>

        <Visual data-aos="fade-left" data-aos-delay="150">
          <ImageFrame>
            <HeroImage
              src={heroBackground}
              alt={sectionData.imageAlt}
              priority
              fill
              sizes="(max-width: 960px) 100vw, 50vw"
              placeholder="blur"
            />
          </ImageFrame>
          <Badge>
            <CircularRotatingText text={sectionData.badge}>
              <i className="bi bi-house-heart-fill" />
            </CircularRotatingText>
          </Badge>
          <FloatingCard>
            <IconChip $size={44}>
              <i className="bi bi-key" aria-hidden="true" />
            </IconChip>
            <div>
              <strong>{sectionData.highlight.title}</strong>
              <span>{sectionData.highlight.text}</span>
            </div>
          </FloatingCard>
        </Visual>
      </Grid>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  position: relative;
  overflow: hidden;
  padding: clamp(32px, 5vw, 64px) 0 clamp(48px, 6vw, 80px);

  /* Soft brand glow behind the image */
  &::before {
    content: "";
    position: absolute;
    top: -20%;
    right: -10%;
    width: 60%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(
      closest-side,
      rgba(32, 124, 242, 0.14),
      transparent
    );
    pointer-events: none;
  }
`;

const Grid = styled(Container)`
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: clamp(40px, 6vw, 80px);

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
`;

const Pill = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px 8px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
`;

const Heading = styled.h1`
  font-size: clamp(42px, 5.4vw, 72px);
  line-height: 1.02;
  letter-spacing: -0.035em;

  em {
    display: block;
    font-style: italic;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Description = styled.p`
  max-width: 52ch;
  font-size: clamp(16px, 1.5vw, 19px);
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.muted};
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 480px) {
    width: 100%;
    flex-direction: column;
    & > * {
      width: 100%;
    }
  }
`;

const Proof = styled.div`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  width: 100%;
  margin-top: 8px;
  padding-top: 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  div {
    display: flex;
    flex-direction: column;
    padding: 0 clamp(16px, 3vw, 36px);
    border-left: 1px solid ${({ theme }) => theme.colors.line};
  }
  div:first-child {
    padding-left: 0;
    border-left: none;
  }

  strong {
    font-family: var(--font-display), serif;
    font-size: clamp(28px, 3.4vw, 38px);
    font-weight: 500;
    line-height: 1.1;
    color: ${({ theme }) => theme.colors.ink};
  }

  span {
    font-size: 14px;
    line-height: 1.35;
    color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(3, 1fr);

    div {
      padding: 0 12px;
    }
    span {
      font-size: 12px;
    }
  }
`;

const Visual = styled.div`
  position: relative;
  padding: 0 0 32px 0;

  @media (max-width: 960px) {
    max-width: 640px;
    width: 100%;
    margin: 0 auto;
  }
`;

const ImageFrame = styled.div`
  position: relative;
  aspect-ratio: 1 / 1.08;
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};

  @media (max-width: 960px) {
    aspect-ratio: 4 / 3;
  }
`;

const HeroImage = styled(Image)`
  object-fit: cover;
  object-position: 46% 88%;
`;

const Badge = styled.div`
  position: absolute;
  top: -20px;
  left: -36px;

  @media (max-width: 1100px) {
    left: -16px;
  }
  @media (max-width: 960px) {
    top: -24px;
    left: auto;
    right: 16px;
  }
`;

const FloatingCard = styled.div`
  position: absolute;
  left: -32px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  max-width: 320px;
  padding: 16px 20px 16px 16px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  div {
    display: flex;
    flex-direction: column;
    line-height: 1.35;
  }
  strong {
    font-size: 16px;
    color: ${({ theme }) => theme.colors.ink};
  }
  span {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 1100px) {
    left: 16px;
  }
  @media (max-width: 480px) {
    left: 12px;
    right: 12px;
    max-width: none;
  }
`;
