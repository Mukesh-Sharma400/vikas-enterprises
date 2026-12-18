"use client";

import Image from "next/image";
import Link from "next/link";
import styled, { css } from "styled-components";
import { homePage } from "@/app/data/pages";
import { services } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import {
  ButtonLink,
  Container,
  Eyebrow,
  IconChip,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
} from "@/app/components/ui";

// Featured services (large cards) first, then the rest in their usual order
const orderedServices = [
  ...services.filter((service) => service.featured),
  ...services.filter((service) => !service.featured),
];

export const Services = () => {
  const { openContact } = useContact();
  const sectionData = homePage.services;

  return (
    <Section id="services">
      <Container>
        <SectionHeader $split data-aos="fade-up">
          <Eyebrow>{sectionData.smallHeading}</Eyebrow>
          <SectionTitle>{sectionData.heading}</SectionTitle>
          <Lead>{sectionData.description}</Lead>
        </SectionHeader>

        <Grid>
          {orderedServices.map((service, index) => (
            <Card
              key={service.slug}
              $featured={service.featured}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 60}
            >
              <Media>
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes={
                    service.featured
                      ? "(max-width: 640px) 100vw, (max-width: 1100px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  }
                />
                <Number aria-hidden="true">
                  {String(services.indexOf(service) + 1).padStart(2, "0")}
                </Number>
              </Media>
              <Body>
                <TitleRow>
                  <IconChip $size={42}>
                    <i className={`bi ${service.icon}`} aria-hidden="true" />
                  </IconChip>
                  <h3>
                    <Link href={`/services#${service.slug}`}>
                      {service.name}
                    </Link>
                  </h3>
                </TitleRow>
                <p>{service.description}</p>
                <Enquire
                  type="button"
                  onClick={() => openContact(service.name)}
                  aria-label={`Get a quote for ${service.name}`}
                >
                  Get a quote{" "}
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Enquire>
              </Body>
            </Card>
          ))}
        </Grid>

        <Footer data-aos="fade-up">
          <ButtonLink href="/services" $variant="ghost">
            Explore all services{" "}
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </ButtonLink>
        </Footer>
      </Container>
    </Section>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Media = styled.div`
  position: relative;
  height: 200px;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.paperDeep};

  img {
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
`;

const Number = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.ink};
  background: rgba(255, 255, 255, 0.9);
`;

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: transparent;

    ${Media} img {
      transform: scale(1.06);
    }
  }

  ${({ $featured }) =>
    $featured &&
    css`
      grid-column: span 2;

      ${Media} {
        height: 280px;
      }

      @media (max-width: 640px) {
        grid-column: auto;
        ${Media} {
          height: 220px;
        }
      }
    `}
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  padding: 14px 10px 10px;

  p {
    flex: 1;
    font-size: 15px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  h3 {
    font-size: 22px;
  }

  /* Whole card is clickable through the title link */
  h3 a::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }
`;

const Enquire = styled.button`
  position: relative;
  z-index: 1;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};

  i {
    transition: transform 0.2s ease;
  }
  &:hover i {
    transform: translateX(4px);
  }
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 40px;
`;
