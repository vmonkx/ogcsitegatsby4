import React, { useRef } from "react";
import PropTypes from "prop-types";
import { Link } from "gatsby";
import styled from "styled-components";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE_OUT = [0.23, 1, 0.32, 1];

const DEFAULT_TITLE = "О клинике";

const DEFAULT_CONTENT = `**OGC clinic** (Клиника доктора Горчаковой) — лицензированная клиника эстетической медицины и косметологии в Казани. Врачи-дерматовенерологи и косметологи клиники объединяют более 20 оригинальных аппаратных и лазерных систем экспертного класса — <span class="devices-inline">Ulthera System, Ultraformer MPT, Volnewmer, Sciton BBL HERO, Fotona, Clarity II, Hydrafacial, Emsculpt, Cooltech</span> — с деликатной инъекционной коррекцией и лабораторной диагностикой.

Лечим акне, розацеа и гиперпигментацию, проводим омоложение и коррекцию фигуры. План процедур врач составляет после консультации и осмотра — под состояние вашей кожи и задачу.`;

const IntroSection = styled.section`
  margin: clamp(48px, 6vw, 72px) auto 0 auto;
  background: transparent;
`;

const IntroGrid = styled.div`
  position: relative;
  display: grid;
  max-width: 2560px;
  margin: 0 auto;
  grid-template-columns: repeat(24, 1fr);
  row-gap: 16px;
  padding: clamp(32px, 4.5vw, 52px) 0;
  align-items: start;

  &::before,
  &::after {
    content: "";
    position: absolute;
    left: 4.16vw;
    right: 4.16vw;
    height: 1px;
    background-color: rgba(0, 0, 0, 0.085);
    background-color: oklch(0 0 0 / 0.085);
    pointer-events: none;
  }

  &::before {
    top: 0;
  }

  &::after {
    bottom: 0;
  }

  @media ${(props) => props.theme.media.medium} {
    row-gap: 0;

    &::before,
    &::after {
      left: 3.33vw;
      right: 3.33vw;
    }
  }

  @media ${(props) => props.theme.media.extraLarge} {
    &::before,
    &::after {
      left: 12.33vw;
      right: 12.33vw;
    }
  }

  @media (prefers-contrast: more) {
    &::before,
    &::after {
      background-color: oklch(0 0 0 / 0.28);
    }
  }
`;

const IntroLeft = styled.div`
  grid-column: 1 / -1;
  padding: 0 4.16vw;

  @media ${(props) => props.theme.media.medium} {
    grid-column: 1 / 12;
    padding-left: 3.33vw;
    padding-right: 4.16vw;
  }

  @media ${(props) => props.theme.media.extraLarge} {
    padding-left: 12.33vw;
    padding-right: 4.16vw;
  }
`;

const IntroHeading = styled(motion.h2)`
  margin: 0;
  display: inline-block;
  font-size: clamp(1.75rem, 2.6vw, 2.5rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
  text-wrap: balance;
  color: ${(props) => props.theme.primaryColor.color500};
  background: linear-gradient(to left, #bdc3c7, #6c697c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const IntroCopy = styled(motion.div)`
  grid-column: 1 / -1;
  min-width: 0;
  padding: 0 4.16vw;

  @media ${(props) => props.theme.media.medium} {
    grid-column: 12 / 25;
    padding-top: 4px;
    padding-left: 0;
    padding-right: 3.33vw;
  }

  @media ${(props) => props.theme.media.extraLarge} {
    padding-right: 12.33vw;
  }

  p {
    margin: 0;
    font-size: clamp(1rem, 1.25vw, 1.125rem);
    font-weight: 400;
    line-height: 1.62;
    letter-spacing: 0;
    color: ${(props) => props.theme.primaryColor.color500};
    text-wrap: pretty;
  }

  p:first-of-type {
    font-size: clamp(1.1875rem, 1.85vw, 1.5rem);
    font-weight: 400;
    line-height: 1.44;
    letter-spacing: -0.02em;
  }

  p + p {
    margin-top: 20px;
  }

  strong {
    color: ${(props) => props.theme.primaryColor.color800};
    font-weight: 600;
  }

  .devices-inline {
    color: ${(props) => props.theme.primaryColor.color700};
    font-weight: 500;
  }

  a {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: rgba(0, 0, 0, 0.18);
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
    transition: color 160ms ease, text-decoration-color 160ms ease;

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

function ClinicIntro({ title = DEFAULT_TITLE, content = DEFAULT_CONTENT }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const resolvedTitle =
    typeof title === "string" && title.trim() ? title.trim() : DEFAULT_TITLE;
  const hasVisibleContent =
    typeof content === "string" &&
    content.replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "").trim().length > 0;
  const resolvedContent = hasVisibleContent ? content : DEFAULT_CONTENT;

  return (
    <IntroSection ref={sectionRef} aria-labelledby="clinic-intro-heading">
      <IntroGrid>
        <IntroLeft>
          <IntroHeading
            id="clinic-intro-heading"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, transform: "translateY(10px)" }
            }
            animate={
              prefersReducedMotion || isInView
                ? { opacity: 1, transform: "translateY(0px)" }
                : { opacity: 0, transform: "translateY(10px)" }
            }
            transition={{ duration: 0.34, ease: EASE_OUT }}
          >
            {resolvedTitle}
          </IntroHeading>
        </IntroLeft>

        <IntroCopy
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, transform: "translateY(10px)" }
          }
          animate={
            prefersReducedMotion || isInView
              ? { opacity: 1, transform: "translateY(0px)" }
              : { opacity: 0, transform: "translateY(10px)" }
          }
          transition={{ duration: 0.36, delay: 0.055, ease: EASE_OUT }}
        >
          <ReactMarkdown
            components={markdownComponents}
            rehypePlugins={[rehypeRaw]}
          >
            {resolvedContent}
          </ReactMarkdown>
        </IntroCopy>
      </IntroGrid>
    </IntroSection>
  );
}

ClinicIntro.propTypes = {
  title: PropTypes.string,
  content: PropTypes.string,
};

export default ClinicIntro;
