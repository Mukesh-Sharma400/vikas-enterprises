"use client";

import Image from "next/image";
import styled, { css } from "styled-components";
import { servicesPage } from "@/app/data/pages";
import { services } from "@/app/data/site";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { useContact } from "@/app/components/ContactProvider";
import { Process } from "@/app/sections/Process";
import { CallToAction } from "@/app/sections/CallToAction";
import { Button, Container, IconChip, Section } from "@/app/components/ui";

export function ServicesContent() {
  const { openContact } = useContact();

  return (
    <BaseLayout>
      <PageHeader
        title={servicesPage.heading}
        breadcrumb={servicesPage.title}
        description={servicesPage.description}
      >
        <JumpLinks
          aria-label="Jump to a service"
          data-aos="fade-up"
          data-aos-delay="160"
        >
          {services.map((service) => (
            <li key={service.slug}>
              <a href={`#${service.slug}`}>
                <i className={`bi ${service.icon}`} aria-hidden="true" />
                {service.name}
              </a>
            </li>
          ))}
        </JumpLinks>
      </PageHeader>

      <Section>
        <Container>
          <List>
            {services.map((service, index) => (
              <Row
                key={service.slug}
                id={service.slug}
                $reverse={index % 2 === 1}
              >
                <Media data-aos={index % 2 === 1 ? "fade-left" : "fade-right"}>
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </Media>
                <Details data-aos="fade-up">
                  <Meta>
                    <IconChip $size={52}>
                      <i className={`bi ${service.icon}`} aria-hidden="true" />
                    </IconChip>
                    <Count>
                      {String(index + 1).padStart(2, "0")}
                      <span> / {String(services.length).padStart(2, "0")}</span>
                    </Count>
                  </Meta>
                  <h2>{service.name}</h2>
                  <p>{service.description}</p>
                  {service.includes && (
                    <Includes aria-label={`${service.name} includes`}>
                      {service.includes.map((item) => (
                        <li key={item}>
                          <i className="bi bi-check2" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </Includes>
                  )}
                  <Button onClick={() => openContact(service.name)}>
                    Get a quote for {service.name}
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Button>
                </Details>
              </Row>
            ))}
          </List>
        </Container>
      </Section>

      <Process />
      <CallToAction />
    </BaseLayout>
  );
}

const JumpLinks = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 36px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 14px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.onDark};
    background: rgba(246, 244, 239, 0.08);
    border: 1px solid ${({ theme }) => theme.colors.lineDark};
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;
  }
  a:hover {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
  i {
    color: ${({ theme }) => theme.colors.primaryBright};
  }
  a:hover i {
    color: #fff;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(56px, 8vw, 104px);
`;

const Row = styled.article`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(32px, 6vw, 80px);
  /* Leave room for the fixed header when jumping to #service */
  scroll-margin-top: 120px;

  ${({ $reverse }) =>
    $reverse &&
    css`
      & > :first-child {
        order: 2;
      }
    `}

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    scroll-margin-top: 90px;

    & > :first-child {
      order: 0;
    }
  }
`;

const Media = styled.div`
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

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;

  h2 {
    font-size: clamp(32px, 4vw, 46px);
  }

  & > p {
    font-size: clamp(16px, 1.4vw, 18px);
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 480px) {
    & > button {
      width: 100%;
      white-space: normal;
      text-align: center;
      padding: 12px 20px;
    }
  }
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Count = styled.span`
  font-family: var(--font-display), serif;
  font-size: 22px;
  font-style: italic;
  color: ${({ theme }) => theme.colors.ink};

  span {
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Includes = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;
  width: 100%;
  padding: 20px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 15px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.ink};
  }
  i {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 50%;
    font-size: 13px;
    color: #fff;
    background: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;
