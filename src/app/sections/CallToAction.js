"use client";

import Image from "next/image";
import styled from "styled-components";
import { callToAction } from "@/app/data/pages";
import { business, socialLinks } from "@/app/data/site";
import { useContact } from "@/app/components/ContactProvider";
import {
  Button,
  ButtonAnchor,
  Container,
  Lead,
  SectionTitle,
} from "@/app/components/ui";
import heroBackground from "#/hero-background.webp";

const whatsappLink = socialLinks.find((link) => link.label === "WhatsApp");

export const CallToAction = () => {
  const { openContact } = useContact();

  return (
    <Wrapper>
      <Container>
        <Panel data-aos="fade-up">
          <Backdrop src={heroBackground} alt="" fill sizes="1240px" />
          <Content>
            <SectionTitle as="h2" $onDark>
              {callToAction.heading}
            </SectionTitle>
            <Lead $onDark>{callToAction.description}</Lead>
          </Content>
          <Actions>
            <Button $variant="light" onClick={() => openContact()}>
              Get a Free Quote{" "}
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Button>
            {whatsappLink && (
              <ButtonAnchor
                $variant="whatsapp"
                href={whatsappLink.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" /> WhatsApp
              </ButtonAnchor>
            )}
            <ButtonAnchor $variant="ghostLight" href={`tel:${business.phone}`}>
              <i className="bi bi-telephone-fill" aria-hidden="true" />{" "}
              {business.phoneDisplay}
            </ButtonAnchor>
          </Actions>
        </Panel>
      </Container>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: clamp(48px, 7vw, 96px) 0;
`;

const Panel = styled.div`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: end;
  gap: 32px;
  padding: clamp(32px, 6vw, 72px);
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.ink};

  /* Brand-blue glow and a dark wash over the photo */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      radial-gradient(
        80% 120% at 100% 0%,
        rgba(32, 124, 242, 0.55),
        transparent 60%
      ),
      linear-gradient(100deg, rgba(13, 27, 46, 0.96) 35%, rgba(13, 27, 46, 0.7));
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    align-items: start;
  }
`;

const Backdrop = styled(Image)`
  z-index: -2;
  object-fit: cover;
  object-position: center 70%;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: 900px) {
    flex-direction: row;
    flex-wrap: wrap;
  }
  @media (max-width: 520px) {
    flex-direction: column;
    & > * {
      width: 100%;
    }
  }
`;
