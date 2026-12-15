"use client";

import CountUp from "react-countup";
import styled from "styled-components";
import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { stats } from "@/app/data/site";

export const Counting = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.5,
  });
  // Start at 0 on both server and client to avoid a hydration mismatch;
  // the real width is read after mount.
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      setIsVisible(true);
    }
  }, [inView]);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <DisplayWrapper ref={ref}>
      {stats.map(({ value, suffix, label }, index) => (
        <React.Fragment key={index}>
          {index > 0 && <Divider className={index === 2 ? "middle" : ""} />}
          <ContentWrapper>
            <CountValue
              data-aos={
                screenWidth >= 600
                  ? "fade-up"
                  : index % 2 === 0
                    ? "fade-left"
                    : "fade-right"
              }
            >
              {isVisible ? <CountUp start={0} end={value} duration={5} /> : "0"}
              {suffix}
            </CountValue>
            <Label>
              {label[0]}
              <br />
              {label[1]}
            </Label>
          </ContentWrapper>
        </React.Fragment>
      ))}
    </DisplayWrapper>
  );
};

const DisplayWrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 50px 0;
  background-color: ${({ theme }) => theme.colors.primaryLight};
  transition: all 0.5s ease-in-out;

  @media (max-width: 500px) {
    flex-wrap: wrap;
    margin: 0 auto;
  }
`;

const Divider = styled.div`
  width: 2px;
  height: 100px;
  background-color: ${({ theme }) => theme.colors.muted};
  transition: all 0.5s ease-in-out;

  @media (max-width: 500px) {
    &.middle {
      width: 90%;
      height: 2px;
    }
  }
`;

const ContentWrapper = styled.div`
  width: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: all 0.5s ease-in-out;

  @media (max-width: 500px) {
    height: 150px;
    height: 150px;
  }
`;

const CountValue = styled.p`
  font-size: 40px;
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.5s ease-in-out;

  @media (max-width: 550px) {
    font-size: 35px;
  }
`;

const Label = styled.p`
  font-size: 20px;
  color: ${({ theme }) => theme.colors.primary};
  transition: all 0.5s ease-in-out;

  @media (max-width: 550px) {
    font-size: 18px;
  }
`;
