import React from "react";
import { graphql } from "gatsby";
import Container from "../../components/Container";
import Layout from "../../components/Layout";
import { SectionMain } from "../../components/Styled/Section";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import NavigationBack from "../../components/NavigationBack";
import { ImageStyled } from "../../components/Styled/ImageStyled";
import { GridContainerStyled } from "../../components/Styled/GridContainerStyled";
import { ButtonSecondary } from "../../components/Styled/Button";
import { useModalWindow } from "../../contexts/ModalProvider";

import Seo from "../../components/Seo";
import { PrimaryLinkStyled, LinkStyl } from "../../components/Styled/Link";
import {
  HeaderCategory,
  HeaderSectionStyled,
} from "../../components/Styled/HeaderStyled";
import {
  SpecialistSectionStyled,
  SpecialistWrapperInfoStyled,
  SpecialistSpecialStyled,
  SpecialistWrapperImageStyled,
  SpecialistParticularInfoWrap,
  SpecialistGridContent,
  SpecialistServiceArrayStyled,
} from "../../components/Styled/SpecialistStyled";

import RussianName from "../../utils/getName";
import { isCategoryHidden } from "../../utils/hiddenCategories";
import { buildMetaDescription } from "../../utils/seoHelpers";

function SpecialistTemplatePage({ data, pageContext, location }) {
  const { toggle, setTextMessage } = useModalWindow();

  const { strapiPersonal } = data;
  if (!strapiPersonal) return null;

  const categoriesPersonalArray = (strapiPersonal.services || []).reduce(
    (prev, service) => {
      if (!service || !service.category) return prev;
      if (isCategoryHidden(service.category.documentId)) return prev;
      if (prev.some((category) => category.id === service.category.id)) {
        prev.forEach((category) => {
          if (category.id === service.category.id) {
            category.service.push({
              id: service.id,
              slug: service.slug,
              name: service.name,
            });
            return prev;
          }
        });
      } else {
        const temp = {
          ...service.category,
          service: [
            {
              id: service.id,
              slug: service.slug,
              name: service.name,
            },
          ],
        };

        prev.push(temp);
      }

      return prev;
    },
    []
  );

  const handleClickOrder = () => {
    const rn = new RussianName(strapiPersonal.name);
    const name = rn.fullName(rn.gcaseDat);

    setTextMessage(`Хочу записаться к доктору ${name}`);
    toggle();
  };

  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to={`/about`} title="О клинике" />

          <SpecialistSectionStyled>
            <SpecialistWrapperInfoStyled>
              <div>
                <HeaderSectionStyled as="h1">
                  {strapiPersonal.name}
                </HeaderSectionStyled>
                <SpecialistSpecialStyled>
                  {strapiPersonal.specialty}
                </SpecialistSpecialStyled>
              </div>

              <div className="personal-description">
                <p>{strapiPersonal.description}</p>
              </div>
              <div className="personal-action">
                <ButtonSecondary onClick={handleClickOrder}>
                  Записаться
                </ButtonSecondary>
              </div>
            </SpecialistWrapperInfoStyled>

            <SpecialistWrapperImageStyled>
              <ImageStyled>
                <GatsbyImage
                  image={getImage(strapiPersonal.cover.localFile)}
                  alt={strapiPersonal.name}
                ></GatsbyImage>
              </ImageStyled>
            </SpecialistWrapperImageStyled>
          </SpecialistSectionStyled>

          <SpecialistParticularInfoWrap>
            <GridContainerStyled gap="2rem">
              <SpecialistGridContent>
                <HeaderCategory>Образование</HeaderCategory>
                {strapiPersonal.diploma ? (
                  <div>
                    <h3>Диплом</h3>
                    <p>{strapiPersonal.diploma}</p>
                  </div>
                ) : null}
                {strapiPersonal.internship ? (
                  <div>
                    <h3>Интернатура / ординатура</h3>
                    <p>{strapiPersonal.internship}</p>
                  </div>
                ) : null}

                {strapiPersonal.retraining?.length ? (
                  <div>
                    <h3>Диплом о профессиональной переподготовке</h3>
                    {strapiPersonal.retraining.map((retrain) => (
                      <p key={retrain.id}>{retrain.title}</p>
                    ))}
                  </div>
                ) : null}
                {strapiPersonal.certificates?.length ? (
                  <div>
                    <h3>Сертификаты</h3>
                    {strapiPersonal.certificates.map((certificate) => (
                      <p key={certificate.id}>{certificate.title}</p>
                    ))}
                  </div>
                ) : null}
                {strapiPersonal.stateCertificate?.length ? (
                  <div>
                    <h3>Удостоверение государственного образца</h3>
                    {strapiPersonal.stateCertificate.map((certificate) => (
                      <p key={certificate.id}>{certificate.title}</p>
                    ))}
                  </div>
                ) : null}
                {strapiPersonal.courses?.length ? (
                  <div>
                    <h3>Курсы, семинары</h3>
                    {strapiPersonal.courses.map((course) => (
                      <p key={course.id}>{course.title}</p>
                    ))}
                  </div>
                ) : null}
              </SpecialistGridContent>
              {categoriesPersonalArray.length > 0 && (
                <SpecialistGridContent>
                  <HeaderCategory>Процедуры и услуги</HeaderCategory>
                  {categoriesPersonalArray.map((category) => {
                    return (
                      <div key={category.id}>
                        <h3>
                          <PrimaryLinkStyled to={`/category/${category.slug}`}>
                            {category.name}
                          </PrimaryLinkStyled>
                        </h3>
                        <SpecialistServiceArrayStyled>
                          {category.service.map((serv) => (
                            <LinkStyl to={`/services/${serv.slug}`} key={serv.id}>
                              {serv.name}
                            </LinkStyl>
                          ))}
                        </SpecialistServiceArrayStyled>
                      </div>
                    );
                  })}
                </SpecialistGridContent>
              )}
            </GridContainerStyled>
          </SpecialistParticularInfoWrap>
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default SpecialistTemplatePage;

export const query = graphql`
  query ($slug: String!) {
    strapiPersonal(slug: { eq: $slug }) {
      id
      name
      slug
      description
      diploma
      specialty
      internship
      retraining {
        id
        title
      }
      courses {
        id
        title
      }
      certificates {
        id
        title
      }
      stateCertificate {
        id
        title
      }
      cover {
        id
        mime
        url
        localFile {
          childImageSharp {
            gatsbyImageData(
              layout: CONSTRAINED
              placeholder: BLURRED

              height: 400
              formats: [AUTO, WEBP, AVIF]
            )
          }
        }
      }
      services {
        id
        name
        slug
        category {
          id
          documentId
          name
          slug
        }
      }
      seo {
        lang
        description
        title
        shareImage {
          id
          mime
          url
          localFile {
            childImageSharp {
              resize(width: 600, quality: 90) {
                src
              }
            }
          }
        }
      }
    }

    site {
      siteMetadata {
        url
      }
    }
  }
`;

export const Head = ({ location, params, data, pageContext }) => {
  const { strapiPersonal } = data || {};
  if (!strapiPersonal) return null;
  const siteUrl = (
    data.site?.siteMetadata?.url || "https://www.ogcclinic.ru"
  ).replace(/\/$/, "");
  const normalizedPath = location.pathname.endsWith("/")
    ? location.pathname
    : `${location.pathname}/`;
  const pageUrl = `${siteUrl}${normalizedPath}`;

  const breadCrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "О клинике",
        item: `${siteUrl}/about/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${strapiPersonal.name}`,
        item: pageUrl,
      },
    ],
  };

  const imageUrl =
    strapiPersonal.seo?.shareImage?.localFile?.childImageSharp?.resize?.src ||
    strapiPersonal.cover?.url;
  const finalImageUrl = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${siteUrl}${imageUrl}`
    : undefined;

  const isPhysician = /врач/i.test(strapiPersonal.specialty || "");
  const credentials = [];
  if (strapiPersonal.diploma) {
    credentials.push({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: strapiPersonal.diploma,
    });
  }
  if (strapiPersonal.internship) {
    credentials.push({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "residency",
      name: strapiPersonal.internship,
    });
  }
  (strapiPersonal.retraining || []).forEach((item) => {
    if (item?.title) {
      credentials.push({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: item.title,
      });
    }
  });
  (strapiPersonal.certificates || []).forEach((item) => {
    if (item?.title) {
      credentials.push({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: item.title,
      });
    }
  });

  const knowsAbout = Array.from(
    new Set(
      (strapiPersonal.services || [])
        .map((s) => s?.name)
        .filter(Boolean)
    )
  ).slice(0, 12);

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profilepage`,
    url: pageUrl,
    name: `${strapiPersonal.name} — ${strapiPersonal.specialty}`,
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    mainEntity: {
      "@type": isPhysician ? ["Person", "Physician"] : "Person",
      "@id": `${pageUrl}#person`,
      name: strapiPersonal.name,
      jobTitle: strapiPersonal.specialty,
      description: strapiPersonal.description,
      ...(isPhysician && { medicalSpecialty: "https://schema.org/Dermatology" }),
      ...(finalImageUrl && { image: finalImageUrl }),
      ...(credentials.length > 0 && { hasCredential: credentials }),
      ...(knowsAbout.length > 0 && { knowsAbout }),
      url: pageUrl,
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  };

  const topServicesHint =
    knowsAbout.length > 0
      ? `Процедуры: ${knowsAbout.slice(0, 3).join(", ")}.`
      : "";
  const primaryDescription = strapiPersonal.seo?.description
    ? `${strapiPersonal.name} — ${strapiPersonal.seo.description}`
    : `${strapiPersonal.name} — ${strapiPersonal.specialty} клиники OGC clinic в Казани`;
  const metaDescription = buildMetaDescription({
    primary: primaryDescription,
    extras: [
      strapiPersonal.description,
      topServicesHint,
      "Запись на консультацию в Клинике доктора Горчаковой (Казань) по телефону +7 (843) 206-07-07.",
    ],
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={strapiPersonal.seo?.title || strapiPersonal.name}
      description={metaDescription}
      cover={
        strapiPersonal.seo?.shareImage?.localFile?.childImageSharp?.resize?.src ||
        strapiPersonal.cover?.url
      }
      breadCrumbSchema={breadCrumbSchema}
      customSchema={profileSchema}
      ogtype="profile"
      pathname={normalizedPath}
    />
  );
};
