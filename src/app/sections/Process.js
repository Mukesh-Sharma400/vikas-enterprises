"use client";

import Link from "next/link";
import styled from "styled-components";
import { homePage } from "@/app/data/pages";
import { services } from "@/app/data/site";
import {
  Container,
  Eyebrow,
  Lead,
  Section,
  SectionHeader,
  SectionTitle,
  Tag,
} from "@/app/components/ui";

const serviceByName = Object.fromEntries(
  services.map((service) => [service.name, service]),
);

// The four stages of a project, with the services used in each
export const Process = () => {
  const sectionData = homePage.process;

  return (
    <Section $tone="dark">
      <Container>
        <SectionHeader $split data-aos="fade-up">
          <Eyebrow $onDark>{sectionData.smallHeading}</Eyebrow>
          <SectionTitle $onDark>{sectionData.heading}</SectionTitle>
          <Lead $onDark>{sectionData.description}</Lead>
        </SectionHeader>

        <Steps>
          {sectionData.steps.map((step, index) => (
            <Step
              key={step.title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <StepNumber aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </StepNumber>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <Tags aria-label="Services involved">
                {step.services
                  .map((name) => serviceByName[name])
                  .filter(Boolean)
                  .map((service) => (
                    <li key={service.slug}>
                      <Tag as={Link} href={`/services#${service.slug}`} $onDark>
                        <i
                          className={`bi ${service.icon}`}
                          aria-hidden="true"
                        />
                        {service.name}
                      </Tag>
                    </li>
                  ))}
              </Tags>
            </Step>
          ))}
        </Steps>
      </Container>
    </Section>
  );
};

const Steps = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  counter-reset: step;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Step = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 28px 24px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.inkSoft};
  border: 1px solid ${({ theme }) => theme.colors.lineDark};
  transition: border-color 0.3s ease;

  &:hover {
    border-color: rgba(32, 124, 242, 0.6);
  }

  h3 {
    font-size: 24px;
    color: ${({ theme }) => theme.colors.onDark};
  }

  p {
    font-size: 15px;
    line-height: 1.65;
    color: ${({ theme }) => theme.colors.onDarkMuted};
  }
`;

const StepNumber = styled.span`
  font-family: var(--font-display), serif;
  font-size: 44px;
  font-style: italic;
  line-height: 1;
  color: ${({ theme }) => theme.colors.primaryBright};
`;

const Tags = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 8px;

  a {
    font-size: 12px;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;
  }
  a:hover {
    background: rgba(32, 124, 242, 0.2);
    border-color: rgba(32, 124, 242, 0.5);
  }
  i {
    color: ${({ theme }) => theme.colors.primaryBright};
  }
`;
