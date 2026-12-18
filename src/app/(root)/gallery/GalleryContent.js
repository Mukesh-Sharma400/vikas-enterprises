"use client";

import Image from "next/image";
import styled from "styled-components";
import { useCallback, useEffect, useRef, useState } from "react";
import { galleryPage } from "@/app/data/pages";
import { gallery } from "@/app/data/gallery";
import { BaseLayout } from "@/app/components/BaseLayout";
import { PageHeader } from "@/app/components/PageHeader";
import { Container, Section } from "@/app/components/ui";
import { CallToAction } from "@/app/sections/CallToAction";

const ALL = "All";
const rooms = [ALL, ...new Set(gallery.map((photo) => photo.room))];

export function GalleryContent() {
  const [room, setRoom] = useState(ALL);
  // Index in `shown` of the photo open in the viewer, or null
  const [open, setOpen] = useState(null);

  const shown =
    room === ALL ? gallery : gallery.filter((photo) => photo.room === room);

  return (
    <BaseLayout>
      <PageHeader
        title={galleryPage.heading}
        description={galleryPage.description}
      />

      <Section>
        <Container>
          <Filters aria-label="Filter photos by room" data-aos="fade-up">
            {rooms.map((name) => {
              const count =
                name === ALL
                  ? gallery.length
                  : gallery.filter((photo) => photo.room === name).length;
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={room === name}
                    onClick={() => setRoom(name)}
                  >
                    {name}
                    <span>{count}</span>
                  </button>
                </li>
              );
            })}
          </Filters>

          {/* CSS columns give a masonry layout without JavaScript */}
          <Columns>
            {shown.map((photo, index) => (
              <Tile key={photo.alt} data-aos="fade-up">
                <button
                  type="button"
                  onClick={() => setOpen(index)}
                  aria-label={`View larger: ${photo.alt}`}
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    placeholder="blur"
                  />
                  <Caption aria-hidden="true">
                    <span>{photo.room}</span>
                    {photo.alt}
                  </Caption>
                  <Zoom aria-hidden="true">
                    <i className="bi bi-arrows-angle-expand" />
                  </Zoom>
                </button>
              </Tile>
            ))}
          </Columns>
        </Container>
      </Section>

      {open !== null && (
        <Viewer photos={shown} index={open} onChange={setOpen} />
      )}

      <CallToAction />
    </BaseLayout>
  );
}

// Full-screen photo viewer: arrow keys or buttons to move, Escape to close
const Viewer = ({ photos, index, onChange }) => {
  const closeButton = useRef(null);
  const photo = photos[index];
  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (by) => onChange((index + by + photos.length) % photos.length),
    [index, onChange, photos.length],
  );

  useEffect(() => {
    const opener = document.activeElement;
    document.body.classList.add("no-scroll");
    closeButton.current?.focus();
    return () => {
      document.body.classList.remove("no-scroll");
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, step]);

  return (
    <Backdrop
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <ViewerButton
        ref={closeButton}
        onClick={close}
        aria-label="Close"
        $place="close"
      >
        <i className="bi bi-x-lg" aria-hidden="true" />
      </ViewerButton>
      {photos.length > 1 && (
        <>
          <ViewerButton
            onClick={() => step(-1)}
            aria-label="Previous photo"
            $place="prev"
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </ViewerButton>
          <ViewerButton
            onClick={() => step(1)}
            aria-label="Next photo"
            $place="next"
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </ViewerButton>
        </>
      )}
      <Figure
        style={{
          // As large as fits, keeping the photo's proportions
          width: `min(1280px, 100%, calc((100dvh - 180px) * ${
            photo.image.width / photo.image.height
          }))`,
        }}
      >
        <Image
          src={photo.image}
          alt={photo.alt}
          sizes="(max-width: 1400px) 92vw, 1280px"
          placeholder="blur"
        />
        <figcaption>
          {photo.alt}
          <span>
            {index + 1} / {photos.length}
          </span>
        </figcaption>
      </Figure>
    </Backdrop>
  );
};

const Filters = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: clamp(28px, 4vw, 40px);

  button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 0 8px 0 18px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.line};
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }
  button:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
  button span {
    min-width: 28px;
    padding: 3px 8px;
    border-radius: ${({ theme }) => theme.radii.pill};
    font-size: 13px;
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primarySoft};
  }
  button[aria-pressed="true"] {
    color: #fff;
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
  button[aria-pressed="true"] span {
    color: #fff;
    background: rgba(255, 255, 255, 0.2);
  }
`;

const Columns = styled.div`
  columns: 3 300px;
  column-gap: 16px;
`;

const Caption = styled.span`
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  color: ${({ theme }) => theme.colors.ink};
  background: rgba(255, 255, 255, 0.94);
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;

  span {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (hover: none) {
    display: none;
  }
`;

const Zoom = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fff;
  background: ${({ theme }) => theme.colors.primary};
  opacity: 0;
  transform: scale(0.8);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
`;

const Tile = styled.figure`
  break-inside: avoid;
  margin-bottom: 16px;

  button {
    position: relative;
    display: block;
    width: 100%;
    overflow: hidden;
    border-radius: ${({ theme }) => theme.radii.lg};
    background: ${({ theme }) => theme.colors.paperDeep};
    cursor: zoom-in;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  button:hover img,
  button:focus-visible img {
    transform: scale(1.04);
  }
  button:hover ${Caption}, button:focus-visible ${Caption} {
    opacity: 1;
    transform: translateY(0);
  }
  button:hover ${Zoom}, button:focus-visible ${Zoom} {
    opacity: 1;
    transform: scale(1);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: clamp(56px, 7vw, 80px) clamp(12px, 6vw, 88px);
  background: rgba(13, 27, 46, 0.92);
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
  }
`;

const Figure = styled.figure`
  display: flex;
  flex-direction: column;
  gap: 14px;

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: ${({ theme }) => theme.radii.md};
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  figcaption {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-size: 15px;
    color: ${({ theme }) => theme.colors.onDark};
  }
  figcaption span {
    flex: none;
    color: ${({ theme }) => theme.colors.onDarkMuted};
  }
`;

const ViewerButton = styled.button.attrs({ type: "button" })`
  position: absolute;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.onDark};
  background: rgba(246, 244, 239, 0.1);
  border: 1px solid ${({ theme }) => theme.colors.lineDark};
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }

  ${({ $place }) =>
    ({
      close: "top: 16px; right: 16px;",
      prev: "left: 16px; top: 50%; transform: translateY(-50%);",
      next: "right: 16px; top: 50%; transform: translateY(-50%);",
    })[$place]}

  @media (max-width: 640px) {
    ${({ $place }) =>
      $place !== "close" && "top: auto; bottom: 16px; transform: none;"}
  }
`;
