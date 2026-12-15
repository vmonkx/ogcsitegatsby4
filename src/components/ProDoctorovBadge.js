import React, { useState } from "react";
import styled from "styled-components";

const PRODOCTOROV_URL =
  "https://prodoctorov.ru/kazan/lpu/117014-klinika-doktora-gorchakovoy/?utm_source=widget&utm_medium=referral&utm_campaign=recommend";
const PRODOCTOROV_IMG_URL =
  "https://prodoctorov.ru/rating/widget/recommend/117014/200.png";
const PRODOCTOROV_TITLE =
  "ПроДокторов - «Клиника Доктора Горчаковой», Казань";

const PlaqueLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  max-width: 100%;
  padding: 6px 12px 6px 6px;
  border-radius: 18px;
  background: rgba(245, 239, 251, 0.08);
  border: 1px solid rgba(216, 212, 223, 0.22);
  box-shadow: 0 8px 24px rgba(11, 11, 22, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  backdrop-filter: saturate(140%) blur(12px);
  text-decoration: none;
  color: ${(props) => props.theme.white};
  cursor: pointer;
  user-select: none;
  transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1),
    border-color 180ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 180ms cubic-bezier(0.23, 1, 0.32, 1),
    box-shadow 180ms cubic-bezier(0.23, 1, 0.32, 1);

  @media ${(props) => props.theme.media.large} {
    gap: 12px;
    padding: 6px 14px 6px 6px;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      transform: translateY(-2px);
      background-color: rgba(245, 239, 251, 0.13);
      border-color: rgba(255, 127, 194, 0.45);
      box-shadow: 0 12px 28px rgba(11, 11, 22, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }

    &:hover .prodoctorov-action {
      color: ${(props) => props.theme.secondaryColor.color100};
    }
  }

  &:active {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondaryColor.color200};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: border-color 180ms ease, background-color 180ms ease;

    &:hover,
    &:active {
      transform: none;
    }
  }
`;

const WidgetStage = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 6px 10px;
  border-radius: 13px;
  background: linear-gradient(180deg, #ffffff 0%, ${(props) => props.theme.primaryColor.color50} 100%);
  box-shadow: 0 2px 8px rgba(11, 11, 22, 0.12);
  flex-shrink: 0;

  @media ${(props) => props.theme.media.large} {
    min-height: 46px;
    padding: 7px 12px;
  }
`;

const WidgetImg = styled.img`
  display: block;
  width: 118px;
  max-width: 100%;
  height: auto;
  margin: 0;
  object-fit: contain;

  @media ${(props) => props.theme.media.large} {
    width: 142px;
  }
`;

const FallbackBrand = styled.span`
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.primaryColor.color600};
  white-space: nowrap;
`;

const PlaqueMeta = styled.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
`;

const Eyebrow = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.2;
  color: ${(props) => props.theme.primaryColor.color200};
  white-space: nowrap;
`;

const ActionLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.2;
  color: ${(props) => props.theme.white};
  white-space: nowrap;
  transition: color 180ms cubic-bezier(0.23, 1, 0.32, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

function ProDoctorovBadge() {
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <PlaqueLink
      href={PRODOCTOROV_URL}
      target="_blank"
      rel="noopener noreferrer"
      title={PRODOCTOROV_TITLE}
      aria-label="Отзывы о «Клинике Доктора Горчаковой» на ПроДокторов (откроется в новой вкладке)"
    >
      <WidgetStage>
        {hasImgError ? (
          <FallbackBrand>ПроДокторов</FallbackBrand>
        ) : (
          <WidgetImg
            src={PRODOCTOROV_IMG_URL}
            width="142"
            height="36"
            title={PRODOCTOROV_TITLE}
            alt={PRODOCTOROV_TITLE}
            loading="lazy"
            decoding="async"
            onError={() => setHasImgError(true)}
          />
        )}
      </WidgetStage>

      <PlaqueMeta>
        <Eyebrow>Рейтинг клиники</Eyebrow>
        <ActionLabel className="prodoctorov-action">Читать отзывы</ActionLabel>
      </PlaqueMeta>
    </PlaqueLink>
  );
}

export default ProDoctorovBadge;
