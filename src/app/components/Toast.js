import styled from "styled-components";

export const Toast = ({ message }) => {
  return (
    <DisplayWrapper>
      <i className="bi bi-info-circle-fill" aria-hidden="true" />
      {message}
    </DisplayWrapper>
  );
};

const DisplayWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  max-width: calc(100vw - 32px);
  padding: 14px 20px;
  border-radius: ${({ theme }) => theme.radii.pill};
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.onDark};
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  i {
    color: ${({ theme }) => theme.colors.primaryBright};
  }
`;
