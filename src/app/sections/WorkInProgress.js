"use client";

import Link from "next/link";
import styled from "styled-components";
import { workInProgress } from "@/app/data/pages";
import { services } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import {
  Button,
  ButtonLink,
  Container,
  Eyebrow,
  Lead,
  SectionTitle,
} from "@/app/components/ui";

export const WorkInProgress = () => {
  const { openContact } = useContact();

  return (
    <Wrapper>
      <Container>
        <Card data-aos="fade-up">
          <Eyebrow>Coming soon</Eyebrow>
          <SectionTitle as="h1">{workInProgress.message}</SectionTitle>
          <Lead>{workInProgress.description}</Lead>
          <Buttons>
            <ButtonLink href="/services">
              Explore services{" "}
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </ButtonLink>
            <Button $variant="ghost" onClick={() => openContact()}>
              Get a free quote
            </Button>
          </Buttons>
          <Services>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`}>
                  <i className={`bi ${service.icon}`} aria-hidden="true" />
                  {service.name}
                </Link>
              </li>
            ))}
          </Services>
        </Card>
      </Container>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: clamp(48px, 8vw, 104px) 0;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  max-width: 820px;
  margin: 0 auto;
  padding: clamp(32px, 6vw, 64px) clamp(20px, 5vw, 56px);
  text-align: center;
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};

  ${Lead} {
    margin: 0 auto;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 8px;
`;

const Services = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  padding-top: 28px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 14px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.paper};
    transition: background-color 0.2s ease;
  }
  a:hover {
    background: ${({ theme }) => theme.colors.primarySoft};
  }
  i {
    color: ${({ theme }) => theme.colors.primary};
  }
`;
