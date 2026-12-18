"use client";

import Image from "next/image";
import styled, { css } from "styled-components";
import { aboutUsPage, homePage } from "@/app/data/pages";
import { business, services } from "@/app/data/site";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { useContact } from "@/app/components/ContactProvider";
import {
  Button,
  ButtonLink,
  Container,
  Eyebrow,
  IconChip,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
} from "@/app/components/ui";
import { Counting } from "@/app/sections/Counting";
import { Process } from "@/app/sections/Process";
import { CallToAction } from "@/app/sections/CallToAction";

const yearsInBusiness = new Date().getFullYear() - business.foundedYear;

export function AboutUsContent() {
  const { openContact } = useContact();
  const { intro, story, mission, highlights } = aboutUsPage;

  return (
    <BaseLayout>
      <PageHeader
        title={aboutUsPage.heading}
        description={aboutUsPage.description}
      />

      <Section>
        <Container>
          <IntroCard data-aos="fade-up">
            <SincePanel>
              <i className="bi bi-buildings" aria-hidden="true" />
              <span>Since</span>
              <strong>{business.foundedYear}</strong>
              <p>
                {yearsInBusiness}+ years · {services.length} services ·{" "}
                {business.address}
              </p>
            </SincePanel>
            <IntroText>
              <Eyebrow>{intro.smallHeading}</Eyebrow>
              <SectionTitle>{intro.heading}</SectionTitle>
              <Lead>{intro.description}</Lead>
              <Buttons>
                <Button onClick={() => openContact()}>
                  Get a free quote
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Button>
                <ButtonLink href="/services" $variant="ghost">
                  Explore services
                </ButtonLink>
              </Buttons>
            </IntroText>
          </IntroCard>

          <Stats data-aos="fade-up">
            <Counting />
          </Stats>

          <Stories>
            {[story, mission].map((block, index) => (
              <Story key={block.heading} $reverse={index % 2 === 1}>
                <StoryImage data-aos={index % 2 ? "fade-left" : "fade-right"}>
                  <Image
                    src={block.photo.image}
                    alt={block.photo.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </StoryImage>
                <StoryText data-aos="fade-up">
                  <Eyebrow>{block.smallHeading}</Eyebrow>
                  <SectionTitle>{block.heading}</SectionTitle>
                  <Lead>{block.description}</Lead>
                </StoryText>
              </Story>
            ))}
          </Stories>
        </Container>
      </Section>

      <Section $tone="deep">
        <Container>
          <SectionHeader $center data-aos="fade-up">
            <Eyebrow>{highlights.smallHeading}</Eyebrow>
            <SectionTitle>{highlights.heading}</SectionTitle>
          </SectionHeader>
          <Highlights>
            {homePage.about.highlights.map((item, index) => (
              <li
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <IconChip $size={52}>
                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                </IconChip>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </Highlights>
        </Container>
      </Section>

      <Process />
      <CallToAction />
    </BaseLayout>
  );
}

const IntroCard = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  align-items: stretch;
  gap: clamp(32px, 5vw, 64px);
  padding: clamp(20px, 3vw, 28px);
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

// Blue panel with the founding year, where MJ Interior shows its founder
const SincePanel = styled.div`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  min-height: 300px;
  padding: 32px;
  border-radius: ${({ theme }) => theme.radii.lg};
  color: #fff;
  background:
    radial-gradient(
      80% 70% at 100% 0%,
      rgba(255, 255, 255, 0.22),
      transparent 60%
    ),
    linear-gradient(
      160deg,
      ${({ theme }) => theme.colors.primaryBright},
      ${({ theme }) => theme.colors.primaryDark}
    );

  /* Large faint icon in the corner */
  & > i {
    position: absolute;
    top: -20px;
    right: -16px;
    font-size: 170px;
    line-height: 1;
    opacity: 0.12;
  }

  span {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.85;
  }
  strong {
    font-family: var(--font-display), serif;
    font-size: clamp(64px, 8vw, 96px);
    font-weight: 500;
    line-height: 0.95;
  }
  p {
    margin-top: 10px;
    font-size: 14px;
    font-weight: 500;
    opacity: 0.9;
  }

  @media (max-width: 860px) {
    min-height: 220px;
    padding: 24px;
  }
`;

const IntroText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  padding: clamp(4px, 2vw, 24px) clamp(4px, 2vw, 24px) clamp(4px, 2vw, 24px) 0;

  @media (max-width: 860px) {
    padding: 4px 8px 12px;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 6px;
`;

const Stats = styled.div`
  margin-top: clamp(48px, 6vw, 72px);
`;

const Stories = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(56px, 8vw, 104px);
  margin-top: clamp(64px, 9vw, 112px);
`;

const Story = styled.article`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(32px, 6vw, 80px);

  ${({ $reverse }) =>
    $reverse &&
    css`
      & > :first-child {
        order: 2;
      }
    `}

  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    & > :first-child {
      order: 0;
    }
  }
`;

const StoryImage = styled.div`
  position: relative;
  aspect-ratio: 5 / 4;
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.paperDeep};
  box-shadow: ${({ theme }) => theme.shadows.md};

  img {
    object-fit: cover;
  }

  @media (max-width: 900px) {
    aspect-ratio: 16 / 10;
    border-radius: ${({ theme }) => theme.radii.lg};
  }
`;

const StoryText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Highlights = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  li {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 28px 24px;
    border-radius: ${({ theme }) => theme.radii.lg};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.line};
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
  }
  li:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
  h3 {
    margin-top: 6px;
    font-family: var(--font-sans), sans-serif;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.3;
  }
  p {
    font-size: 15px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;
