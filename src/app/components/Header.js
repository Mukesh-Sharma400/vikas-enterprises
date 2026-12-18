"use client";

import Link from "next/link";
import Image from "next/image";
import styled, { css } from "styled-components";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { business, routes, services, socialLinks } from "@/app/data/site";
import { useContact } from "./ContactProvider";
import { Button, ButtonAnchor, Container, IconChip } from "./ui";

const whatsappLink = socialLinks.find((link) => link.label === "WhatsApp");

export const Header = () => {
  const pathName = usePathname();
  const { openContact } = useContact();
  const servicesMenuRef = useRef(null);
  const lastPointerRef = useRef("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Solid background and shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathName]);

  // Lock page scroll behind the mobile menu
  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  // Escape closes menus; a click outside closes the services menu
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    const onClick = (event) => {
      if (!servicesMenuRef.current?.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const startQuote = () => {
    closeMenus();
    openContact();
  };

  return (
    <>
      <Bar $solid={scrolled || menuOpen}>
        <Inner>
          <Brand href="/" aria-label={`${business.name} home`}>
            <Image src={business.logo} alt="" width={44} height={44} priority />
            <span>{business.name}</span>
          </Brand>

          <Nav aria-label="Main">
            {routes.map((route) =>
              route.path === "/services" ? (
                <ServicesMenu
                  key={route.path}
                  ref={servicesMenuRef}
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setServicesOpen(true)
                  }
                  onPointerLeave={(event) =>
                    event.pointerType === "mouse" && setServicesOpen(false)
                  }
                >
                  <NavButton
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    className={pathName === route.path ? "active" : ""}
                    onPointerDown={(event) => {
                      lastPointerRef.current = event.pointerType;
                    }}
                    onClick={() => {
                      // A mouse already opened it on hover, so a click keeps
                      // it open; touch and keyboard toggle it.
                      if (lastPointerRef.current === "mouse") {
                        setServicesOpen(true);
                      } else {
                        setServicesOpen((open) => !open);
                      }
                      lastPointerRef.current = "";
                    }}
                  >
                    {route.label}
                    <i className="bi bi-chevron-down" aria-hidden="true" />
                  </NavButton>
                  <ServicesPanel id="services-menu" $open={servicesOpen}>
                    <ServicesGrid>
                      {services.map((service) => (
                        <ServiceLink
                          key={service.slug}
                          href={`/services#${service.slug}`}
                          onClick={closeMenus}
                        >
                          <IconChip $size={38}>
                            <i
                              className={`bi ${service.icon}`}
                              aria-hidden="true"
                            />
                          </IconChip>
                          {service.name}
                        </ServiceLink>
                      ))}
                    </ServicesGrid>
                    <PanelFooter>
                      <span>Not sure what you need? We&apos;ll guide you.</span>
                      <Link href="/services" onClick={closeMenus}>
                        View all services <i className="bi bi-arrow-right" />
                      </Link>
                    </PanelFooter>
                  </ServicesPanel>
                </ServicesMenu>
              ) : (
                <NavLink
                  key={route.path}
                  href={route.path}
                  className={pathName === route.path ? "active" : ""}
                  aria-current={pathName === route.path ? "page" : undefined}
                >
                  {route.label}
                </NavLink>
              ),
            )}
          </Nav>

          <Actions>
            <CallLink href={`tel:${business.phone}`} aria-label="Call us">
              <i className="bi bi-telephone-fill" aria-hidden="true" />
              <span>{business.phoneDisplay}</span>
            </CallLink>
            <QuoteButton $size="sm" onClick={startQuote}>
              Get a Quote
            </QuoteButton>
            <MenuToggle
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              $open={menuOpen}
            >
              <span />
              <span />
            </MenuToggle>
          </Actions>
        </Inner>
      </Bar>

      <MobileMenu id="mobile-menu" $open={menuOpen} aria-hidden={!menuOpen}>
        <Container>
          <MobileRoutes aria-label="Mobile">
            {routes.map((route) => (
              <MobileRoute
                key={route.path}
                href={route.path}
                className={pathName === route.path ? "active" : ""}
                onClick={closeMenus}
                tabIndex={menuOpen ? 0 : -1}
              >
                {route.label}
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </MobileRoute>
            ))}
          </MobileRoutes>

          <MobileHeading>Our services</MobileHeading>
          <MobileServices>
            {services.map((service) => (
              <MobileService
                key={service.slug}
                href={`/services#${service.slug}`}
                onClick={closeMenus}
                tabIndex={menuOpen ? 0 : -1}
              >
                <i className={`bi ${service.icon}`} aria-hidden="true" />
                {service.name}
              </MobileService>
            ))}
          </MobileServices>

          <MobileActions>
            <Button $block onClick={startQuote} tabIndex={menuOpen ? 0 : -1}>
              Get a Free Quote
            </Button>
            <MobileActionRow>
              <ButtonAnchor
                $variant="ghost"
                href={`tel:${business.phone}`}
                tabIndex={menuOpen ? 0 : -1}
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" /> Call
              </ButtonAnchor>
              {whatsappLink && (
                <ButtonAnchor
                  $variant="whatsapp"
                  href={whatsappLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" /> WhatsApp
                </ButtonAnchor>
              )}
            </MobileActionRow>
          </MobileActions>
        </Container>
      </MobileMenu>
    </>
  );
};

export const HEADER_HEIGHT = { desktop: 80, mobile: 68 };

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  height: ${HEADER_HEIGHT.desktop}px;
  display: flex;
  align-items: center;
  background: rgba(246, 244, 239, 0.72);
  backdrop-filter: saturate(160%) blur(14px);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  ${({ $solid, theme }) =>
    $solid &&
    css`
      background: rgba(246, 244, 239, 0.94);
      border-bottom-color: ${theme.colors.line};
      box-shadow: 0 6px 24px -18px rgba(13, 27, 46, 0.5);
    `}

  @media (max-width: 1023px) {
    height: ${HEADER_HEIGHT.mobile}px;
  }
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  img {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    flex: none;
  }

  span {
    font-family: var(--font-display), serif;
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.ink};
    white-space: nowrap;
  }

  @media (max-width: 380px) {
    span {
      font-size: 19px;
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 1023px) {
    display: none;
  }
`;

const navItem = css`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.ink};
    background: rgba(13, 27, 46, 0.05);
  }

  &.active {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }
`;

const NavLink = styled(Link)`
  ${navItem}
`;

const NavButton = styled.button`
  ${navItem}

  i {
    font-size: 11px;
    transition: transform 0.2s ease;
  }

  &[aria-expanded="true"] i {
    transform: rotate(180deg);
  }
`;

const ServicesMenu = styled.div`
  position: relative;
`;

const ServicesPanel = styled.div`
  position: absolute;
  top: calc(100% + 14px);
  left: 50%;
  width: min(620px, 90vw);
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  transform: translate(-50%, ${({ $open }) => ($open ? "0" : "-8px")});
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    visibility 0.2s;

  /* Bridges the gap so the menu stays open while the pointer moves down */
  &::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -16px;
    height: 16px;
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
`;

const ServiceLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.ink};
  transition: background-color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.paper};
  }
`;

const PanelFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
  padding: 14px 10px 4px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    white-space: nowrap;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CallLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};

  i {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primarySoft};
  }

  @media (max-width: 1240px) {
    span {
      display: none;
    }
  }
  @media (max-width: 1023px) {
    display: none;
  }
`;

const QuoteButton = styled(Button)`
  @media (max-width: 479px) {
    display: none;
  }
`;

const MenuToggle = styled.button`
  display: none;
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.ink};

  span {
    position: absolute;
    left: 13px;
    width: 18px;
    height: 2px;
    border-radius: 2px;
    background: ${({ theme }) => theme.colors.onDark};
    transition:
      transform 0.25s ease,
      top 0.25s ease;
  }
  span:first-child {
    top: ${({ $open }) => ($open ? "21px" : "17px")};
    transform: rotate(${({ $open }) => ($open ? "45deg" : "0")});
  }
  span:last-child {
    top: ${({ $open }) => ($open ? "21px" : "25px")};
    transform: rotate(${({ $open }) => ($open ? "-45deg" : "0")});
  }

  @media (max-width: 1023px) {
    display: inline-block;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  inset: ${HEADER_HEIGHT.mobile}px 0 0 0;
  z-index: 49;
  overflow-y: auto;
  padding: 16px 0 32px;
  background: ${({ theme }) => theme.colors.paper};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  transform: translateY(${({ $open }) => ($open ? "0" : "-12px")});
  transition:
    opacity 0.25s ease,
    transform 0.25s ease,
    visibility 0.25s;

  @media (min-width: 1024px) {
    display: none;
  }
`;

const MobileRoutes = styled.nav`
  display: flex;
  flex-direction: column;
`;

const MobileRoute = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 4px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  font-family: var(--font-display), serif;
  font-size: 28px;
  color: ${({ theme }) => theme.colors.ink};

  i {
    font-size: 20px;
    color: ${({ theme }) => theme.colors.muted};
  }

  &.active {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MobileHeading = styled.p`
  margin: 28px 0 12px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.muted};
`;

const MobileServices = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
`;

const MobileService = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.line};
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.ink};

  i {
    font-size: 18px;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MobileActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 28px;
`;

const MobileActionRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;
