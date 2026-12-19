import styled from "styled-components";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

const AccordionStyled = styled.div`
  font-size: 1rem;
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
`;

const AccordionItemStyled = styled.div`
  position: relative;
  margin: 0 -16px;
  padding: 0 16px;
  border-radius: 18px;
  background-color: transparent;
  transition: background-color 150ms ease-out;

  &::after {
    content: "";
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 0;
    height: 1px;
    background-color: rgba(0, 0, 0, 0.08);
    background-color: oklch(0 0 0 / 0.08);
    pointer-events: none;
    transition: opacity 150ms ease-out;
  }

  &:last-child::after {
    opacity: 0;
  }

  &:has(.accordion-button.active) {
    background-color: rgba(108, 105, 124, 0.04);
  }

  &:has(.accordion-button.active)::after,
  &:has(+ * .accordion-button.active)::after {
    opacity: 0;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: rgba(108, 105, 124, 0.032);
    }

    &:has(.accordion-button.active):hover {
      background-color: rgba(108, 105, 124, 0.05);
    }

    &:hover::after,
    &:has(+ :hover)::after {
      opacity: 0;
    }
  }

  .accordion-button {
    border: none;
    width: 100%;
    min-height: 62px;
    text-align: left;
    padding: 20px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    background-color: transparent;
    color: ${(props) => props.theme.primaryColor.color800};
    font-size: clamp(1.03125rem, 1.3vw, 1.15rem);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.015em;
    -webkit-tap-highlight-color: transparent;
    transition: color 150ms ease-out;
    cursor: pointer;

    &.active {
      color: ${(props) => props.theme.primaryColor.color900};
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: ${(props) => props.theme.primaryColor.color900};
      }

      &:hover .accordion-icon {
        color: ${(props) => props.theme.secondary};
      }
    }

    &:active .accordion-icon {
      transform: scale(0.96);
      transition-duration: 100ms;
    }

    &.active:active .accordion-icon {
      transform: rotate(180deg) scale(0.96);
      transition-duration: 100ms;
    }

    &:focus-visible {
      outline: 2px solid ${(props) => props.theme.secondary};
      outline-offset: 2px;
      border-radius: 12px;
    }

    .accordion-heading {
      margin: 0;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      letter-spacing: inherit;
      text-wrap: pretty;
    }
  }

  .accordion-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin-right: -4px;
    flex-shrink: 0;
    color: ${(props) => props.theme.primaryColor.color400};
    transform: rotate(0deg);
    transition: transform 240ms ${EASE_OUT}, color 150ms ease-out;

    svg {
      width: 20px;
      height: 20px;
      display: block;
    }
  }

  .accordion-icon.active {
    color: ${(props) => props.theme.secondary};
    transform: rotate(180deg);
  }

  .accordion-content {
    padding: 0 0 22px 0;
  }

  @media (prefers-contrast: more) {
    &::after {
      background-color: oklch(0 0 0 / 0.28);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .accordion-icon {
      transition: color 150ms ease-out;
    }

    .accordion-button:active .accordion-icon {
      transform: rotate(0deg);
    }

    .accordion-button.active:active .accordion-icon {
      transform: rotate(180deg);
    }
  }
`;

const AccordionContentStyled = styled.div``;

export { AccordionStyled, AccordionItemStyled, AccordionContentStyled };
