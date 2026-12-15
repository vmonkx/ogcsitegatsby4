import React from "react";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import styled from "styled-components";
import { Section } from "./Styled/Section";

const BlockWrap = styled.aside`
  padding-top: 8px;
`;

const HeaderGroup = styled.div`
  margin-bottom: 28px;

  @media ${(props) => props.theme.media.medium} {
    margin-bottom: 36px;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(props) => props.theme.secondary};
`;

const ReviewHeading = styled.h2`
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin: 0 0 10px;
  color: ${(props) => props.theme.primaryColor.color600};
`;

const ReviewSubtitle = styled.p`
  max-width: 58ch;
  font-size: 0.95rem;
  line-height: 1.55;
  margin: 0;
  color: ${(props) => props.theme.primaryColor.color400};
`;

const DoctorsGrid = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px 24px;
  list-style: none;
  margin: 0 0 28px;
  padding: 0;

  @media ${(props) => props.theme.media.medium} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 28px;
  }

  @media ${(props) => props.theme.media.large} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px 24px;
  }
`;

const DoctorItem = styled.li`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const DoctorCardLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 -12px;
  padding: 10px 12px;
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 180ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 120ms cubic-bezier(0.23, 1, 0.32, 1);

  .doc-chevron {
    margin-left: auto;
    flex-shrink: 0;
    font-size: 1.15rem;
    line-height: 1;
    color: ${(props) => props.theme.primaryColor.color300};
    opacity: 0;
    transform: translateX(-4px);
    transition: opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
      transform 180ms cubic-bezier(0.23, 1, 0.32, 1),
      color 160ms ease;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: rgba(114, 108, 134, 0.06);
    }

    &:hover .doc-name {
      color: ${(props) => props.theme.secondary};
    }

    &:hover .doc-chevron {
      opacity: 1;
      transform: translateX(0);
      color: ${(props) => props.theme.secondary};
    }
  }

  &:active {
    transform: scale(0.985);
    background-color: rgba(114, 108, 134, 0.1);
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondary};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: background-color 180ms ease;

    &:active {
      transform: none;
    }

    .doc-chevron,
    &:hover .doc-chevron {
      transform: none;
    }
  }
`;

const AvatarWrap = styled.div`
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  background-color: rgba(114, 108, 134, 0.08);
  box-shadow: 0 3px 12px rgba(17, 17, 34, 0.08);
  -webkit-mask-image: -webkit-radial-gradient(white, black);

  .gatsby-image-wrapper {
    width: 100%;
    height: 100%;
  }
`;

const DoctorMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;

  .doc-name {
    font-size: 0.98rem;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.01em;
    color: ${(props) => props.theme.primaryColor.color600};
    transition: color 160ms ease;
  }

  .doc-spec {
    font-size: 0.84rem;
    line-height: 1.35;
    color: ${(props) => props.theme.primaryColor.color400};
  }
`;

const MedicalDisclaimer = styled.p`
  max-width: 68ch;
  font-size: 0.85rem;
  line-height: 1.55;
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid rgba(114, 108, 134, 0.12);
  color: ${(props) => props.theme.primaryColor.color400};
`;

function formatSpecialty(spec) {
  return (spec || "").replace(/\.+$/, "").trim();
}

function ServiceSpecialists({ serviceName, specialists = [], isFallback = false }) {
  if (!specialists.length) return null;

  return (
    <Section>
      <BlockWrap aria-label="Врачи и медицинский контроль">
        <HeaderGroup>
          <Eyebrow>
            {isFallback ? "Медицинский контроль" : "Врачи направления"}
          </Eyebrow>
          <ReviewHeading>
            {isFallback
              ? "Протоколы проверены врачами клиники"
              : `Кто проводит процедуру «${serviceName}»`}
          </ReviewHeading>
          <ReviewSubtitle>
            Все протоколы и медицинская информация на странице проверены
            сертифицированными врачами-дерматовенерологами и косметологами OGC
            clinic.
          </ReviewSubtitle>
        </HeaderGroup>

        <DoctorsGrid>
          {specialists.map((doc) => {
            const portrait =
              getImage(doc.miniature?.localFile) ||
              getImage(doc.cover?.localFile);
            return (
              <DoctorItem key={doc.id}>
                <DoctorCardLink to={`/about/${doc.slug}/`}>
                  {portrait && (
                    <AvatarWrap>
                      <GatsbyImage
                        image={portrait}
                        alt={doc.name}
                        imgStyle={{ objectPosition: "50% 20%" }}
                      />
                    </AvatarWrap>
                  )}
                  <DoctorMeta>
                    <span className="doc-name">{doc.name}</span>
                    <span className="doc-spec">
                      {formatSpecialty(doc.specialty)}
                    </span>
                  </DoctorMeta>
                  <span className="doc-chevron" aria-hidden="true">
                    ›
                  </span>
                </DoctorCardLink>
              </DoctorItem>
            );
          })}
        </DoctorsGrid>

        <MedicalDisclaimer>
          Перед процедурой врач-косметолог оценивает показания и
          противопоказания и подбирает протокол индивидуально.
        </MedicalDisclaimer>
      </BlockWrap>
    </Section>
  );
}

export default ServiceSpecialists;
