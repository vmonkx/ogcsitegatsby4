import React from "react";
import PropTypes from "prop-types";
import { Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import styled from "styled-components";
import { BiChevronRight } from "@react-icons/all-files/bi/BiChevronRight";
import HeaderSection from "./HeaderSection";
import { Section } from "./Styled/Section";

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

const ContentWrap = styled.div`
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
`;

const DoctorsGrid = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
  list-style: none;
  margin: 0 -16px;
  padding: 0;

  @media ${(props) => props.theme.media.medium} {
    grid-template-columns: ${(props) =>
      props.$count === 1 ? "minmax(0, 440px)" : "repeat(2, minmax(0, 1fr))"};
    justify-content: ${(props) => (props.$count === 1 ? "center" : "stretch")};
    gap: 8px 16px;
  }
`;

const DoctorItem = styled.li`
  list-style: none;
  margin: 0;
  padding: 0;
  min-width: 0;
`;

const DoctorChevron = styled.span`
  margin-left: auto;
  margin-right: -4px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: ${(props) => props.theme.primaryColor.color400};
  opacity: 0.6;
  transform: translateX(0);
  transition:
    opacity 150ms ease-out,
    transform 180ms ${EASE_OUT},
    color 150ms ease-out;

  svg {
    width: 20px;
    height: 20px;
    display: block;
  }

  @media (hover: hover) and (pointer: fine) {
    opacity: 0;
    transform: translateX(-4px);
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none;
    transition: opacity 140ms ease-out, color 140ms ease-out;
  }
`;

const AvatarWrap = styled.div`
  width: 60px;
  height: 60px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  background-color: #efedf2;
  outline: 1px solid oklch(0 0 0 / 0.1);
  outline-offset: -1px;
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
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.015em;
    color: ${(props) => props.theme.primaryColor.color800};
    text-wrap: pretty;
    transition: color 150ms ease-out;
  }

  .doc-spec {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: 0;
    color: ${(props) => props.theme.primaryColor.color400};
    text-wrap: pretty;
  }
`;

const DoctorCardLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 76px;
  padding: 12px 16px;
  border-radius: 18px;
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease-out;

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: rgba(108, 105, 124, 0.036);
    }

    &:hover .doc-name {
      color: ${(props) => props.theme.primaryColor.color900};
    }

    &:hover ${DoctorChevron} {
      opacity: 1;
      transform: translateX(0);
      color: ${(props) => props.theme.secondary};
    }
  }

  &:active {
    background-color: rgba(108, 105, 124, 0.07);
  }

  &:active ${DoctorChevron} {
    transform: scale(0.96);
    transition-duration: 100ms;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondary};
    outline-offset: 2px;
    border-radius: 14px;
  }

  @media (prefers-reduced-motion: reduce) {
    &:active ${DoctorChevron} {
      transform: none;
    }
  }
`;

const DisclaimerWrap = styled.div`
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  border-top-color: oklch(0 0 0 / 0.08);
  text-align: center;

  @media (prefers-contrast: more) {
    border-top-color: oklch(0 0 0 / 0.28);
  }
`;

const MedicalDisclaimer = styled.p`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.55;
  margin: 0 auto;
  color: ${(props) => props.theme.primaryColor.color400};
  text-wrap: balance;
`;

function formatSpecialty(spec) {
  return (spec || "").replace(/\.+$/, "").trim();
}

function ServiceSpecialists({ specialists = [], isFallback = false }) {
  if (!specialists.length) return null;

  return (
    <Section aria-labelledby="service-specialists-heading">
      <HeaderSection
        id="service-specialists-heading"
        title={isFallback ? "Врачи клиники" : "Кто проводит процедуру"}
        descr={
          isFallback
            ? "Информация на странице проверена дерматовенерологами и косметологами OGC clinic."
            : "Приём ведут сертифицированные дерматовенерологи и косметологи OGC clinic."
        }
      />

      <ContentWrap>
        <DoctorsGrid $count={specialists.length}>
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
                  <DoctorChevron aria-hidden="true">
                    <BiChevronRight />
                  </DoctorChevron>
                </DoctorCardLink>
              </DoctorItem>
            );
          })}
        </DoctorsGrid>

        <DisclaimerWrap>
          <MedicalDisclaimer>
            Перед процедурой врач оценивает показания и ограничения на
            консультации и осмотре.
          </MedicalDisclaimer>
        </DisclaimerWrap>
      </ContentWrap>
    </Section>
  );
}

ServiceSpecialists.propTypes = {
  serviceName: PropTypes.string,
  specialists: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      slug: PropTypes.string,
      name: PropTypes.string,
      specialty: PropTypes.string,
      miniature: PropTypes.object,
      cover: PropTypes.object,
    })
  ),
  isFallback: PropTypes.bool,
};

export default ServiceSpecialists;
