import styled, { keyframes } from "styled-components";

// Text running round a circle, slowly spinning. Decorative: screen readers
// get the text once through the visually hidden label.
export const CircularRotatingText = ({ text, children }) => {
  return (
    <Container>
      <VisuallyHidden>{text}</VisuallyHidden>
      <Ring aria-hidden="true" style={{ "--char-count": text.length }}>
        {text.split("").map((char, index) => (
          <Char key={index} style={{ "--char-index": index }}>
            {char}
          </Char>
        ))}
      </Ring>
      {children && <Center aria-hidden="true">{children}</Center>}
    </Container>
  );
};

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Container = styled.div`
  position: relative;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  @media (max-width: 640px) {
    width: 104px;
    height: 104px;
  }
`;

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`;

const Ring = styled.span`
  --radius: -50px;
  position: absolute;
  inset: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.onDark};
  animation: ${spin} 24s linear infinite;

  @media (max-width: 640px) {
    --radius: -40px;
    font-size: 9px;
  }
`;

const Char = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%)
    rotate(calc(360deg / var(--char-count) * var(--char-index)))
    translateY(var(--radius));
`;

const Center = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: ${({ theme }) => theme.colors.primaryBright};

  @media (max-width: 640px) {
    font-size: 22px;
  }
`;
