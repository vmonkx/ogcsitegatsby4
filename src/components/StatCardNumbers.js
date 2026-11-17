import React, { useEffect, useMemo, useRef } from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Springs matched to DesignBookmark Stat Card & shared/tokens.css
const NUMBER_SPRING = { k: 160, c: 22 };
const ENTRANCE_SPRING = { type: "spring", stiffness: 420, damping: 32, mass: 1 };
const STAGGER_SEC = 0.045;

const DEFAULT_STATS = [
  { number: "25", descr: "лет опыта" },
  { number: "20", descr: "лучших аппаратных методик" },
  { number: "58", descr: "рецепта омоложения" },
];

/**
 * Extracts numeric target, prefix, suffix, and decimal precision from a stat string.
 */
function parseStatNumber(raw) {
  const str = String(raw ?? "").trim();
  const match = str.match(/^([^\d.-]*)(-?\d+(?:[.,]\d+)?)(.*)$/);

  if (!match) {
    return {
      prefix: "",
      target: 0,
      decimals: 0,
      suffix: str,
      formatValue: () => str || "0",
    };
  }

  const [, prefix, numericPart, suffix] = match;
  const normalized = numericPart.replace(",", ".");
  const target = parseFloat(normalized);
  const decimalSegment = normalized.split(".")[1];
  const decimals = decimalSegment ? decimalSegment.length : 0;

  return {
    prefix,
    target: Number.isFinite(target) ? target : 0,
    decimals,
    suffix,
    formatValue: (value) => {
      const formatted =
        decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
      return `${prefix}${formatted}${suffix}`;
    },
  };
}

const StatCardsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 4.5vw, 22px);
  width: 100%;
  margin: 0;
  padding: 0;

  @media ${(props) => props.theme.media.small} {
    gap: 16px;
  }

  @media ${(props) => props.theme.media.medium} {
    gap: 18px;
  }

  @media ${(props) => props.theme.media.extraLarge} {
    gap: 20px;
  }

  @media ${(props) => props.theme.media.retina} {
    gap: 24px;
  }
`;

const StatCard = styled(motion.div)`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(12px, 3.5vw, 18px);
  width: 100%;
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 0;
  margin: 0;
  will-change: transform, opacity;

  @media ${(props) => props.theme.media.small} {
    column-gap: 12px;
  }

  @media ${(props) => props.theme.media.medium} {
    column-gap: 16px;
  }

  @media ${(props) => props.theme.media.extraLarge} {
    column-gap: 16px;
  }

  @media ${(props) => props.theme.media.retina} {
    column-gap: 20px;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
`;

const StatNumberBox = styled.div`
  display: inline-grid;
  align-items: center;
  font-size: clamp(54px, 15vw, 68px);
  line-height: 0.85;
  font-weight: 700;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
  color: ${(props) => props.theme.secondary};

  @media ${(props) => props.theme.media.small} {
    font-size: clamp(48px, 7.8vw, 60px);
  }

  @media ${(props) => props.theme.media.medium} {
    font-size: clamp(60px, 7.2vw, 74px);
  }

  @media ${(props) => props.theme.media.extraLarge} {
    font-size: clamp(64px, 5.6vw, 82px);
  }

  @media ${(props) => props.theme.media.retina} {
    font-size: 90px;
  }
`;

const StatNumberSizer = styled.span`
  grid-area: 1 / 1;
  visibility: hidden;
  pointer-events: none;
  user-select: none;
`;

const StatNumberLive = styled.span`
  grid-area: 1 / 1;
  text-align: left;
`;

const StatDescription = styled.span`
  display: block;
  min-width: 0;
  max-width: 20ch;
  color: ${(props) => props.theme.textColor};
  font-size: clamp(0.95rem, 4vw, 1.125rem);
  font-weight: 500;
  line-height: 1.22;
  margin: 0;
  transform: translateY(-0.08em);
  overflow-wrap: break-word;

  @media ${(props) => props.theme.media.small} {
    font-size: clamp(0.9rem, 1.75vw, 1.02rem);
  }

  @media ${(props) => props.theme.media.medium} {
    font-size: clamp(1rem, 1.35vw, 1.125rem);
  }

  @media ${(props) => props.theme.media.extraLarge} {
    font-size: clamp(1.02rem, 1.12vw, 1.18rem);
  }

  @media ${(props) => props.theme.media.retina} {
    font-size: 1.25rem;
  }
`;

/**
 * Displays clinic statistics with clean open typography whose numbers roll up
 * with DesignBookmark Stat Card spring physics when scrolled into view.
 */
function StatCardNumbers({ items = DEFAULT_STATS }) {
  const containerRef = useRef(null);
  const valueRefs = useRef([]);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const resolvedItems = useMemo(() => {
    const source = items && items.length > 0 ? items : DEFAULT_STATS;
    return source.map((item) => ({
      ...item,
      parsed: parseStatNumber(item.number),
    }));
  }, [items]);

  const maxSizerText = useMemo(() => {
    const maxLen = resolvedItems.reduce((max, item) => {
      const len = item.parsed.formatValue(item.parsed.target).length;
      return Math.max(max, len);
    }, 2);
    return "8".repeat(Math.max(2, maxLen));
  }, [resolvedItems]);

  useEffect(() => {
    if (prefersReducedMotion) {
      resolvedItems.forEach((item, idx) => {
        const el = valueRefs.current[idx];
        if (el) {
          el.textContent = item.parsed.formatValue(item.parsed.target);
        }
      });
      return undefined;
    }

    if (!isInView) {
      resolvedItems.forEach((item, idx) => {
        const el = valueRefs.current[idx];
        if (el) {
          el.textContent = item.parsed.formatValue(0);
        }
      });
      return undefined;
    }

    const springs = resolvedItems.map((item, idx) => ({
      x: 0,
      v: 0,
      t: 0,
      k: NUMBER_SPRING.k,
      c: NUMBER_SPRING.c,
      delay: idx * STAGGER_SEC,
      target: item.parsed.target,
      format: item.parsed.formatValue,
    }));

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      elapsed += dt;

      let allSettled = true;
      const subSteps = 4;
      const subDt = dt / subSteps;

      springs.forEach((spring, idx) => {
        const el = valueRefs.current[idx];
        if (elapsed >= spring.delay) {
          spring.t = spring.target;
          for (let s = 0; s < subSteps; s += 1) {
            const a =
              -spring.k * (spring.x - spring.t) - spring.c * spring.v;
            spring.v += a * subDt;
            spring.x += spring.v * subDt;
          }
          if (el) {
            el.textContent = spring.format(Math.max(0, spring.x));
          }
          if (
            Math.abs(spring.x - spring.target) >= 0.01 ||
            Math.abs(spring.v) >= 0.01
          ) {
            allSettled = false;
          }
        } else {
          allSettled = false;
          if (el) {
            el.textContent = spring.format(0);
          }
        }
      });

      if (allSettled) {
        springs.forEach((spring, idx) => {
          const el = valueRefs.current[idx];
          if (el) {
            el.textContent = spring.format(spring.target);
          }
        });
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isInView, prefersReducedMotion, resolvedItems]);

  return (
    <StatCardsList ref={containerRef}>
      {resolvedItems.map((item, idx) => (
        <StatCard
          key={`${item.number}-${item.descr}-${idx}`}
          aria-label={`${item.number} ${item.descr}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={
            prefersReducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14 }
          }
          transition={{ ...ENTRANCE_SPRING, delay: idx * STAGGER_SEC }}
        >
          <StatNumberBox aria-hidden="true">
            <StatNumberSizer>{maxSizerText}</StatNumberSizer>
            <StatNumberLive
              ref={(el) => {
                valueRefs.current[idx] = el;
              }}
            >
              {item.parsed.formatValue(item.parsed.target)}
            </StatNumberLive>
          </StatNumberBox>
          <StatDescription aria-hidden="true">{item.descr}</StatDescription>
        </StatCard>
      ))}
    </StatCardsList>
  );
}

StatCardNumbers.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      descr: PropTypes.string,
    })
  ),
};

export default StatCardNumbers;
