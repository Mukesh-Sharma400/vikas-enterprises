"use client";

import Link from "next/link";
import styled, { keyframes } from "styled-components";
import { services } from "@/app/data/site";

// A slowly scrolling strip naming every service. The list is rendered twice
// so the loop is seamless; the copy is hidden from screen readers.
export const ServicesMarquee = () => {
  const renderList = (hidden) => (
    <List aria-hidden={hidden || undefined}>
      {services.map((service) => (
        <li key={service.slug}>
          <Link href={`/services#${service.slug}`} tabIndex={hidden ? -1 : 0}>
            <i className={`bi ${service.icon}`} aria-hidden="true" />
            {service.name}
          </Link>
          <Separator aria-hidden="true">✦</Separator>
        </li>
      ))}
    </List>
  );

  return (
    <Strip aria-label="Our services">
      <Track>
        {renderList(false)}
        {renderList(true)}
      </Track>
    </Strip>
  );
};

const scroll = keyframes`
  to {
    transform: translateX(-50%);
  }
`;

const Strip = styled.nav`
  overflow: hidden;
  padding: 22px 0;
  background: ${({ theme }) => theme.colors.ink};
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 6%,
    #000 94%,
    transparent
  );
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  animation: ${scroll} 45s linear infinite;

  &:hover,
  &:focus-within {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    width: auto;
    flex-wrap: wrap;
    justify-content: center;

    & > ul:last-child {
      display: none;
    }
  }
`;

const List = styled.ul`
  display: flex;
  align-items: center;
  list-style: none;
  flex-wrap: inherit;
  justify-content: inherit;

  li {
    display: flex;
    align-items: center;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 0 8px;
    font-family: var(--font-display), serif;
    font-size: clamp(20px, 2.4vw, 28px);
    color: ${({ theme }) => theme.colors.onDark};
    white-space: nowrap;
    transition: color 0.2s ease;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.primaryBright};
  }

  i {
    font-size: 0.8em;
    color: ${({ theme }) => theme.colors.primaryBright};
  }
`;

const Separator = styled.span`
  padding: 0 24px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.onDarkMuted};
`;
