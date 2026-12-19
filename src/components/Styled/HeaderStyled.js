import styled, { css } from "styled-components";

const HeaderStyled = css`
  width: 100%;
  font-size: clamp(1.65rem, 2.4vw, 2rem);
  font-weight: 700;
  text-align: center;
  line-height: 1.15;
  letter-spacing: -0.04em;
  text-wrap: balance;
  color: ${(props) => props.theme.primaryColor.color400};
`;

const HeaderSectionStyled = styled.h2`
  ${HeaderStyled};
  margin-bottom: ${(props) => (props.$hasDescr ? "0.75rem" : "2.5rem")};

  background: linear-gradient(to left, #bdc3c7, #6c697c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;
const HeaderCategory = styled.h2`
  position: relative;
  width: 100%;
  color: ${(props) => props.theme.secondary};
  ${(props) => props.theme.secondaryTextGradient}

  margin-bottom: 3.1rem;

  &::after {
    content: "";
    position: absolute;
    bottom: -20px;
    left: 0;
    width: 100%;
    height: 1.2px;
    background: ${(props) => props.theme.primaryColor.color500};
    @media ${(props) => props.theme.media.medium} {
      bottom: -7px;
    }
  }
`;

const HeaderModal = styled.h2`
  ${HeaderStyled};
  margin-bottom: 2.5rem;
  background: linear-gradient(to left, #bdc3c7, #6c697c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export { HeaderSectionStyled, HeaderCategory, HeaderModal };
