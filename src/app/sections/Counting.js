"use client";

import CountUp from "react-countup";
import styled from "styled-components";
import { useInView } from "react-intersection-observer";
import { stats } from "@/app/data/site";

// Animated counters (years, projects, reviews, happy rate), counted up once
// when they scroll into view.
export const Counting = () => {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });

  return (
    <Grid ref={ref}>
      {stats.map(({ value, suffix, label }) => (
        <Stat key={label.join(" ")}>
          <Value>
            {inView ? <CountUp start={0} end={value} duration={2.5} /> : 0}
            {suffix}
          </Value>
          <Label>{label.join(" ")}</Label>
        </Stat>
      ))}
    </Grid>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  overflow: hidden;

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: clamp(18px, 3vw, 28px);
  border-right: 1px solid ${({ theme }) => theme.colors.line};

  &:last-child {
    border-right: none;
  }

  @media (max-width: 640px) {
    &:nth-child(2) {
      border-right: none;
    }
    &:nth-child(-n + 2) {
      border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    }
  }
`;

const Value = styled.p`
  font-family: var(--font-display), serif;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1;
  color: ${({ theme }) => theme.colors.ink};
  font-variant-numeric: tabular-nums;
`;

const Label = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};
`;
