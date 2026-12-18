"use client";

// Shared building blocks so every section uses the same widths, spacing,
// headings and buttons.

import Link from "next/link";
import styled, { css } from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 32px);
`;

export const Section = styled.section`
  padding: clamp(64px, 9vw, 112px) 0;
  ${({ $tone, theme }) =>
    $tone === "deep" &&
    css`
      background: ${theme.colors.paperDeep};
    `}
  ${({ $tone, theme }) =>
    $tone === "dark" &&
    css`
      background: ${theme.colors.ink};
      color: ${theme.colors.onDark};
    `}
`;

export const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.primaryBright : theme.colors.primary};

  &::before {
    content: "";
    width: 24px;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
  }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(32px, 4.6vw, 52px);
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDark : theme.colors.ink};

  em {
    font-style: italic;
    color: ${({ theme, $onDark }) =>
      $onDark ? theme.colors.primaryBright : theme.colors.primary};
  }
`;

export const Lead = styled.p`
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.7;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDarkMuted : theme.colors.muted};
  max-width: 60ch;
`;

// Eyebrow, title and lead text, stacked; `$center` centres them, `$split`
// puts the title and lead side by side on wide screens.
export const SectionHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: clamp(36px, 5vw, 56px);

  ${({ $center }) =>
    $center &&
    css`
      align-items: center;
      text-align: center;
      ${Lead} {
        margin: 0 auto;
      }
    `}

  ${({ $split }) =>
    $split &&
    css`
      @media (min-width: 960px) {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
        align-items: end;
        column-gap: 48px;

        & > :first-child {
          grid-column: 1 / -1;
        }
      }
    `}
`;

const buttonStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 26px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;

  i {
    font-size: 1.1em;
    transition: transform 0.2s ease;
  }

  &:hover i.bi-arrow-right,
  &:hover i.bi-arrow-up-right {
    transform: translateX(3px);
  }

  &:active {
    transform: scale(0.98);
  }

  ${({ $size }) =>
    $size === "sm" &&
    css`
      min-height: 44px;
      padding: 0 20px;
      font-size: 15px;
    `}

  ${({ $block }) =>
    $block &&
    css`
      width: 100%;
    `}

  ${({ $variant = "primary", theme }) => {
    switch ($variant) {
      case "ghost":
        return css`
          color: ${theme.colors.ink};
          border: 1.5px solid ${theme.colors.line};
          background: transparent;
          &:hover {
            border-color: ${theme.colors.ink};
          }
        `;
      case "light":
        return css`
          color: ${theme.colors.ink};
          background: ${theme.colors.onDark};
          &:hover {
            background: ${theme.colors.surface};
            box-shadow: ${theme.shadows.lg};
          }
        `;
      case "ghostLight":
        return css`
          color: ${theme.colors.onDark};
          border: 1.5px solid ${theme.colors.lineDark};
          background: transparent;
          &:hover {
            border-color: ${theme.colors.onDark};
          }
        `;
      case "whatsapp":
        return css`
          color: #fff;
          background: ${theme.colors.whatsapp};
          &:hover {
            filter: brightness(1.05);
            box-shadow: ${theme.shadows.md};
          }
        `;
      default:
        return css`
          color: #fff;
          background: ${theme.colors.primary};
          box-shadow: 0 10px 24px -10px rgba(27, 106, 224, 0.7);
          &:hover {
            background: ${theme.colors.primaryDark};
          }
        `;
    }
  }}
`;

export const Button = styled.button.attrs({ type: "button" })`
  ${buttonStyles}
`;

export const ButtonLink = styled(Link)`
  ${buttonStyles}
`;

// Plain <a> for tel:, mailto: and external links
export const ButtonAnchor = styled.a`
  ${buttonStyles}
`;

// Rounded square holding a service icon
export const IconChip = styled.span`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size = 48 }) => $size}px;
  height: ${({ $size = 48 }) => $size}px;
  border-radius: ${({ $size = 48 }) => Math.round($size * 0.3)}px;
  font-size: ${({ $size = 48 }) => Math.round($size * 0.46)}px;
  color: ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.primarySoft};
`;

export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ theme, $onDark }) =>
    $onDark ? theme.colors.onDark : theme.colors.ink};
  background: ${({ theme, $onDark }) =>
    $onDark ? "rgba(246, 244, 239, 0.08)" : theme.colors.surface};
  border: 1px solid
    ${({ theme, $onDark }) =>
      $onDark ? theme.colors.lineDark : theme.colors.line};
`;
