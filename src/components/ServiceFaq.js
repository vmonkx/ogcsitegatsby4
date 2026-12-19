import React, { useState } from "react";
import PropTypes from "prop-types";
import { Link } from "gatsby";
import styled from "styled-components";
import ReactMarkdown from "react-markdown";
import { BiChevronDown } from "@react-icons/all-files/bi/BiChevronDown";
import HeaderSection from "./HeaderSection";
import { Section } from "./Styled/Section";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

const FaqList = styled.div`
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
`;

const FaqItem = styled.div`
  position: relative;
  border-radius: 18px;
  margin: 0 -16px;
  padding: 0 16px;
  background-color: ${(props) =>
    props.$open ? "rgba(108, 105, 124, 0.04)" : "transparent"};
  transition: background-color ${(props) => (props.$open ? "220ms" : "150ms")}
    ease-out;

  &::after {
    content: "";
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 0;
    height: 1px;
    background-color: rgba(0, 0, 0, 0.08);
    background-color: oklch(0 0 0 / 0.08);
    opacity: ${(props) => (props.$open || props.$hideDivider ? 0 : 1)};
    pointer-events: none;
    transition: opacity 150ms ease-out;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: ${(props) =>
        props.$open
          ? "rgba(108, 105, 124, 0.05)"
          : "rgba(108, 105, 124, 0.032)"};
    }

    &:hover::after,
    &:has(+ :hover)::after {
      opacity: 0;
    }
  }

  @media (prefers-contrast: more) {
    background-color: ${(props) =>
      props.$open ? "rgba(36, 35, 45, 0.08)" : "transparent"};

    &::after {
      background-color: oklch(0 0 0 / 0.28);
    }
  }
`;

const FaqQuestionHeading = styled.h3`
  margin: 0;
  padding: 0;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
`;

const FaqIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-right: -4px;
  margin-top: 1px;
  flex-shrink: 0;
  color: ${(props) =>
    props.$open
      ? props.theme.secondary
      : props.theme.primaryColor.color400};
  transform: ${(props) => (props.$open ? "rotate(180deg)" : "rotate(0deg)")};
  transition: transform 240ms ${EASE_OUT}, color 150ms ease-out;

  svg {
    width: 20px;
    height: 20px;
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: color 150ms ease-out;
  }
`;

const FaqTrigger = styled.button`
  width: 100%;
  min-height: 62px;
  padding: 20px 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  background: transparent;
  border: none;
  margin: 0;
  cursor: pointer;
  color: ${(props) =>
    props.$open
      ? props.theme.primaryColor.color900
      : props.theme.primaryColor.color800};
  -webkit-tap-highlight-color: transparent;
  transition: color 150ms ease-out;

  .faq-question-text {
    font-size: clamp(1.03125rem, 1.3vw, 1.15rem);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.015em;
    text-wrap: pretty;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: ${(props) => props.theme.primaryColor.color900};
    }

    &:hover ${FaqIcon} {
      color: ${(props) => props.theme.secondary};
    }
  }

  &:active ${FaqIcon} {
    transform: ${(props) =>
      props.$open ? "rotate(180deg) scale(0.96)" : "scale(0.96)"};
    transition-duration: 100ms;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondary};
    outline-offset: 2px;
    border-radius: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    &:active ${FaqIcon} {
      transform: ${(props) =>
        props.$open ? "rotate(180deg)" : "rotate(0deg)"};
    }
  }
`;

const FaqPanel = styled.div`
  display: grid;
  grid-template-rows: ${(props) => (props.$open ? "1fr" : "0fr")};
  transition: grid-template-rows ${(props) => (props.$open ? "260ms" : "180ms")}
    ${EASE_OUT};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const FaqPanelInner = styled.div`
  overflow: hidden;
  visibility: ${(props) => (props.$open ? "visible" : "hidden")};
  opacity: ${(props) => (props.$open ? 1 : 0)};
  transform: ${(props) =>
    props.$open ? "translateY(0px)" : "translateY(-6px)"};
  transition:
    opacity ${(props) => (props.$open ? "220ms" : "120ms")} ${EASE_OUT},
    transform ${(props) => (props.$open ? "240ms" : "140ms")} ${EASE_OUT},
    visibility 0ms linear ${(props) => (props.$open ? "0ms" : "180ms")};

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    transition:
      opacity 140ms ease-out,
      visibility 0ms linear ${(props) => (props.$open ? "0ms" : "140ms")};
  }
`;

const FaqAnswer = styled.div`
  padding: 0 0 24px 0;

  @media ${(props) => props.theme.media.medium} {
    padding-right: 48px;
  }

  p {
    margin: 0;
    max-width: 68ch;
    font-size: 0.96875rem;
    font-weight: 400;
    line-height: 1.62;
    letter-spacing: 0;
    color: ${(props) => props.theme.primaryColor.color500};
    text-wrap: pretty;
  }

  p + p {
    margin-top: 12px;
  }

  strong {
    color: ${(props) => props.theme.primaryColor.color800};
    font-weight: 600;
  }

  a {
    color: inherit;
    padding: 2px 0;
    text-decoration: underline;
    text-decoration-color: rgba(0, 0, 0, 0.22);
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: color 140ms ease-out, text-decoration-color 140ms ease-out;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: ${(props) => props.theme.secondaryColor.color600};
        text-decoration-color: ${(props) => props.theme.secondary};
      }
    }

    &:focus-visible {
      outline: 2px solid ${(props) => props.theme.secondary};
      outline-offset: 2px;
      border-radius: 3px;
    }
  }

  @media (prefers-contrast: more) {
    p {
      color: ${(props) => props.theme.primaryColor.color700};
    }

    a {
      text-decoration-color: oklch(0 0 0 / 0.45);
    }
  }
`;

const markdownComponents = {
  a: ({ node, href, children, ...rest }) => {
    if (href && href.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link to={href} {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  },
};

function ServiceFaq({
  items = [],
  title = "Частые вопросы",
  subtitle = "Коротко о процедуре, подготовке и восстановлении.",
}) {
  const [openIndex, setOpenIndex] = useState(null);

  const validItems = (items || []).filter(
    (item) =>
      typeof item?.question === "string" &&
      item.question.trim().length > 0 &&
      typeof item?.answer === "string" &&
      item.answer.trim().length > 0
  );

  if (validItems.length === 0) return null;

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <Section aria-labelledby="service-faq-heading">
      <HeaderSection id="service-faq-heading" title={title} descr={subtitle} />

      <FaqList>
        {validItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          const hideDivider =
            idx === validItems.length - 1 || openIndex === idx + 1;
          const itemKey = item.id || `faq-${idx}`;
          const buttonId = `faq-trigger-${itemKey}`;
          const panelId = `faq-panel-${itemKey}`;

          return (
            <FaqItem key={itemKey} $open={isOpen} $hideDivider={hideDivider}>
              <FaqQuestionHeading>
                <FaqTrigger
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  $open={isOpen}
                  onClick={() => handleToggle(idx)}
                >
                  <span className="faq-question-text">
                    {item.question.trim()}
                  </span>
                  <FaqIcon $open={isOpen} aria-hidden="true">
                    <BiChevronDown />
                  </FaqIcon>
                </FaqTrigger>
              </FaqQuestionHeading>

              <FaqPanel
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                $open={isOpen}
              >
                <FaqPanelInner $open={isOpen}>
                  <FaqAnswer>
                    <ReactMarkdown components={markdownComponents}>
                      {item.answer.trim()}
                    </ReactMarkdown>
                  </FaqAnswer>
                </FaqPanelInner>
              </FaqPanel>
            </FaqItem>
          );
        })}
      </FaqList>
    </Section>
  );
}

ServiceFaq.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      question: PropTypes.string,
      answer: PropTypes.string,
    })
  ),
};

export default ServiceFaq;
