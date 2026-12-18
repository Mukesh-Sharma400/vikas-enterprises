"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";
import {
  business,
  contactLinks,
  developer,
  routes,
  services,
  socialLinks,
} from "@/app/data/site";
import { footer } from "@/app/data/pages";
import { Container } from "./ui";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Wrapper>
      <Container>
        <Top>
          <BrandColumn>
            <Brand href="/">
              <Image src={business.logo} alt="" width={56} height={56} />
              <span>{business.name}</span>
            </Brand>
            <Description>{business.description}</Description>
            <Socials>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <i className={link.className} aria-hidden="true" />
                </a>
              ))}
            </Socials>
          </BrandColumn>

          <Column>
            <Heading>{footer.servicesHeading}</Heading>
            <ServiceList>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ServiceList>
          </Column>

          <Column>
            <Heading>{footer.pagesHeading}</Heading>
            <List>
              {routes.map((route) => (
                <li key={route.path}>
                  <Link href={route.path}>{route.label}</Link>
                </li>
              ))}
            </List>
          </Column>

          <Column>
            <Heading>{footer.contactHeading}</Heading>
            <ContactList>
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    <i className={link.className} aria-hidden="true" />
                    <span>
                      <small>{link.label}</small>
                      {link.text}
                    </span>
                  </a>
                </li>
              ))}
            </ContactList>
          </Column>
        </Top>

        <Bottom>
          <p>
            © {currentYear} {business.name}. All rights reserved.
          </p>
          <p>
            Designed and developed by{" "}
            <a href={developer.url} target="_blank" rel="noopener">
              {developer.name}
            </a>
          </p>
        </Bottom>
      </Container>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
  padding-top: clamp(56px, 8vw, 88px);
  color: ${({ theme }) => theme.colors.onDarkMuted};
  background: ${({ theme }) => theme.colors.ink};
  font-size: 15px;

  a {
    transition: color 0.2s ease;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.onDark};
  }
`;

const Top = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1.2fr 0.6fr 1.5fr;
  gap: 48px;
  padding-bottom: 48px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;

  img {
    border-radius: 50%;
  }

  span {
    font-family: var(--font-display), serif;
    font-size: 26px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.onDark};
  }
`;

const Description = styled.p`
  max-width: 42ch;
  line-height: 1.7;
`;

const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    font-size: 17px;
    color: ${({ theme }) => theme.colors.onDark};
    border: 1px solid ${({ theme }) => theme.colors.lineDark};
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;
  }
  a:hover {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Heading = styled.h3`
  font-family: var(--font-sans), sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.onDark};
`;

const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ServiceList = styled(List)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 20px;

  @media (max-width: 380px) {
    grid-template-columns: 1fr;
  }
`;

const ContactList = styled(List)`
  gap: 16px;

  a {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    overflow-wrap: anywhere;
  }

  i {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    color: ${({ theme }) => theme.colors.primaryBright};
    background: rgba(32, 124, 242, 0.12);
  }

  span {
    display: flex;
    flex-direction: column;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors.onDark};
  }

  small {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.onDarkMuted};
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 24px 0 32px;
  border-top: 1px solid ${({ theme }) => theme.colors.lineDark};
  font-size: 14px;

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.onDark};
  }
  a:hover {
    color: ${({ theme }) => theme.colors.primaryBright};
  }
`;
