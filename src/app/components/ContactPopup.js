"use client";

import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Toast } from "@/app/components/Toast";
import { business, services } from "@/app/data/site";
import { useCallback, useEffect, useId, useRef, useState } from "react";

// Configured via environment variables (see .env.example)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const FADE_MS = 250;

export const ContactPopup = ({ handleClose, defaultService = "" }) => {
  const form = useRef();
  const firstFieldRef = useRef(null);
  const fieldId = useId();
  const titleId = `${fieldId}-title`;
  const timeoutRef = useRef(null);
  const isClosingRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });

  // Fades the popup out, then unmounts it after `delay` ms
  const closePopup = useCallback(
    (delay = FADE_MS) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      setVisible(false);
      setTimeout(handleClose, delay);
    },
    [handleClose],
  );

  const showToast = (message) => {
    setToast({ visible: true, message });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 2500);
  };

  // Accepts Indian mobile numbers with optional +91 / 91 / 0 prefix and
  // spaces, dashes or brackets, e.g. "+91 93210 48241", "09321048241".
  // Returns the normalised 10-digit number, or null if invalid.
  const normalisePhone = (value) => {
    let digits = value.replace(/[\s\-().]/g, "");
    if (!/^\+?\d+$/.test(digits)) return null;
    digits = digits.replace(/^\+/, "");
    if (digits.length === 12 && digits.startsWith("91"))
      digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0"))
      digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (isSending) return;

    const formEl = form.current;
    if (!formEl.reportValidity()) {
      showToast("Please fill out all required fields correctly");
      return;
    }

    const nameInput = formEl.elements.from_name;
    const emailInput = formEl.elements.from_email;
    const phoneInput = formEl.elements.phone_number;
    const serviceInput = formEl.elements.service;
    const messageInput = formEl.elements.message;

    const name = nameInput.value.trim();
    if (name.length < 2 || !/\p{L}/u.test(name)) {
      showToast("Please enter your name");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      showToast("Please enter a valid email address");
      return;
    }

    const phone = normalisePhone(phoneInput.value);
    if (!phone) {
      showToast("Please enter a valid 10-digit mobile number");
      return;
    }

    const message = messageInput.value.trim();
    if (message.length < 10) {
      showToast("Please tell us a little more (at least 10 characters)");
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error(
        "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
      );
      showToast("Oops something went wrong, please try again");
      return;
    }

    // Send cleaned-up values. The chosen service goes at the top of the
    // message, so it arrives without changing the EmailJS template.
    nameInput.value = name;
    emailInput.value = emailInput.value.trim();
    phoneInput.value = phone;
    const service = serviceInput.value;
    if (service) {
      messageInput.value = `Service needed: ${service}\n\n${message}`;
    }

    setIsSending(true);
    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formEl,
        EMAILJS_PUBLIC_KEY,
      )
      .then(
        () => {
          showToast("Message sent, thank you for contacting us!");
          formEl.reset();
          // Stay mounted until the "Message sent" toast has gone
          closePopup(2500);
        },
        () => {
          // Put the message back as the person typed it
          messageInput.value = message;
          showToast("Oops something went wrong, please try again");
          setIsSending(false);
        },
      );
  };

  // Fade in, focus the first field and lock page scroll while open
  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    firstFieldRef.current?.focus({ preventScroll: true });
    document.body.classList.add("no-scroll");
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("no-scroll");
      clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePopup();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closePopup]);

  return (
    <>
      <ToastWrapper $showToast={toast.visible} role="status" aria-live="polite">
        {toast.visible && <Toast message={toast.message} />}
      </ToastWrapper>
      <Overlay
        $visible={visible}
        onMouseDown={(event) => {
          // Clicking the dimmed area (not the dialog) closes it
          if (event.target === event.currentTarget) closePopup();
        }}
      >
        <Dialog
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          $visible={visible}
        >
          <DialogHeader>
            <div>
              <Title id={titleId}>Get a free quote</Title>
              <Subtitle>
                Tell us about your project and we&apos;ll get back to you
                shortly. Prefer to talk?{" "}
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </Subtitle>
            </div>
            <CloseBtn
              type="button"
              aria-label="Close"
              onClick={() => closePopup()}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </CloseBtn>
          </DialogHeader>

          <Form ref={form} onSubmit={handleSendMessage}>
            <Field>
              <Label htmlFor={`${fieldId}-from_name`}>Full name</Label>
              <Input
                ref={firstFieldRef}
                placeholder="John Doe"
                id={`${fieldId}-from_name`}
                name="from_name"
                autoComplete="name"
                required
              />
            </Field>
            <Row>
              <Field>
                <Label htmlFor={`${fieldId}-phone_number`}>Phone</Label>
                <Input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  id={`${fieldId}-phone_number`}
                  name="phone_number"
                  required
                />
              </Field>
              <Field>
                <Label htmlFor={`${fieldId}-from_email`}>Email</Label>
                <Input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="john.doe@gmail.com"
                  id={`${fieldId}-from_email`}
                  name="from_email"
                  required
                />
              </Field>
            </Row>
            <Field>
              <Label htmlFor={`${fieldId}-service`}>Service needed</Label>
              <SelectWrapper>
                <Select
                  id={`${fieldId}-service`}
                  name="service"
                  defaultValue={defaultService}
                >
                  <option value="">Not sure yet / multiple services</option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </Select>
                <i className="bi bi-chevron-down" aria-hidden="true" />
              </SelectWrapper>
            </Field>
            <Field>
              <Label htmlFor={`${fieldId}-message`}>Project details</Label>
              <TextArea
                placeholder="E.g. 2BHK renovation in Ghansoli: kitchen, wardrobes and painting"
                id={`${fieldId}-message`}
                name="message"
                required
              />
            </Field>
            <SubmitButton
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? "Sending..." : "Send Request"}
              {!isSending && (
                <i className="bi bi-arrow-right" aria-hidden="true" />
              )}
            </SubmitButton>
          </Form>
        </Dialog>
      </Overlay>
    </>
  );
};

const ToastWrapper = styled.div`
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 110;
  transform: translate(
    -50%,
    ${({ $showToast }) => ($showToast ? "0" : "24px")}
  );
  opacity: ${({ $showToast }) => ($showToast ? 1 : 0)};
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: ${({ theme }) => theme.colors.overlay};
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity ${FADE_MS}ms ease;

  @media (max-width: 560px) {
    align-items: flex-end;
    padding: 0;
  }
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 640px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  padding: clamp(24px, 4vw, 36px);
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  transform: translateY(${({ $visible }) => ($visible ? "0" : "16px")});
  transition: transform ${FADE_MS}ms ease;

  @media (max-width: 560px) {
    max-height: 92dvh;
    border-radius: ${({ theme }) => theme.radii.lg}
      ${({ theme }) => theme.radii.lg} 0 0;
    transform: translateY(${({ $visible }) => ($visible ? "0" : "100%")});
  }
`;

const DialogHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
`;

const Title = styled.h2`
  font-size: clamp(26px, 4vw, 32px);
`;

const Subtitle = styled.p`
  margin-top: 8px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};

  a {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
    white-space: nowrap;
  }
`;

const CloseBtn = styled.button`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.ink};
  background: ${({ theme }) => theme.colors.paper};
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.paperDeep};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`;

const fieldStyles = ({ theme }) => `
  width: 100%;
  font-size: 16px;
  padding: 0 16px;
  border-radius: ${theme.radii.sm};
  border: 1.5px solid ${theme.colors.line};
  background: ${theme.colors.paper};
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    color: #8b94a3;
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    background: ${theme.colors.surface};
    box-shadow: ${theme.shadows.focus};
  }
`;

const Input = styled.input`
  ${fieldStyles}
  height: 50px;
`;

const SelectWrapper = styled.div`
  position: relative;

  i {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 12px;
    pointer-events: none;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Select = styled.select`
  ${fieldStyles}
  height: 50px;
  appearance: none;
  padding-right: 40px;
  cursor: pointer;
`;

const TextArea = styled.textarea`
  ${fieldStyles}
  min-height: 120px;
  padding-top: 12px;
  padding-bottom: 12px;
  resize: vertical;
`;

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 54px;
  margin-top: 4px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: ${({ theme }) => theme.colors.primary};
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryDark};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
