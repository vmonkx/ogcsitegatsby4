import React from "react";
import { graphql } from "gatsby";
import Layout from "../../components/Layout";
import Container from "../../components/Container";
import HeaderService from "../../components/HeaderService";
import ContentService from "../../components/ContentService";
import ServiceAdvantage from "../../components/ServiceAdvantage";
import ServiceCompareResults from "../../components/ServiceCompareResults";
import { SectionMain, Section } from "../../components/Styled/Section";
import QuickOrder from "../../components/QuickOrder";

import ServiceVideoSection from "../../components/ServiceVideoSection";
import ServicePrice from "../../components/ServicePrice";
import ServiceResults from "../../components/ServiceResults";
import ServiceSpecialists from "../../components/ServiceSpecialists";
import ServiceFaq from "../../components/ServiceFaq";

import NavigationBack from "../../components/NavigationBack";
import Seo from "../../components/Seo";
import { HeaderSectionStyled } from "../../components/Styled/HeaderStyled";
import { isCategoryHidden } from "../../utils/hiddenCategories";
import {
  extractServiceFaqs,
  buildServiceVideoSchemas,
} from "../../utils/serviceSchemaHelpers";
import { buildMetaDescription } from "../../utils/seoHelpers";

function ServicePageTemplate({ location, pageContext, data }) {
  const {
    category,
    name,
    slug,
    advancedContent,
    compareSection,
    resultSection,
    video,
    prices,
    faq,
  } = data.strapiService;

  const allPersonal = data.allStrapiPersonal?.nodes || [];
  const assignedSpecialists = allPersonal
    .filter((doc) => (doc.services || []).some((s) => s?.slug === slug))
    .sort((a, b) => {
      const aChief = a.slug === "gorchakova-olga-aleksandrovna" ? -1 : 0;
      const bChief = b.slug === "gorchakova-olga-aleksandrovna" ? -1 : 0;
      return aChief - bChief;
    });
  const chiefDoctor = allPersonal.find(
    (doc) => doc.slug === "gorchakova-olga-aleksandrovna"
  );
  const displayedSpecialists =
    assignedSpecialists.length > 0
      ? assignedSpecialists
      : chiefDoctor
        ? [chiefDoctor]
        : allPersonal.slice(0, 1);

  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack
            to={
              category && !isCategoryHidden(category.documentId)
                ? `/category/${category.slug}`
                : `/services`
            }
            title={
              category && !isCategoryHidden(category.documentId)
                ? category.name
                : "услугам"
            }
          />
          <HeaderService title={name} />
          <ContentService content={data.strapiService}></ContentService>
          {advancedContent &&
            advancedContent.map((advantage) => (
              <ServiceAdvantage key={advantage.id} content={advantage} />
            ))}
          <Section>
            {compareSection || resultSection ? (
              <HeaderSectionStyled>
                Результаты процедуры {name}:
              </HeaderSectionStyled>
            ) : null}

            {compareSection && (
              <ServiceCompareResults content={compareSection} title={name} />
            )}
            {resultSection && <ServiceResults content={resultSection} />}
          </Section>

          {video?.map((video, index) => (
            <ServiceVideoSection
              key={video.id}
              content={video}
              $right={index % 2 !== 0}
            />
          ))}
          {prices && <ServicePrice content={prices} />}
          <ServiceSpecialists
            serviceName={name}
            specialists={displayedSpecialists}
            isFallback={assignedSpecialists.length === 0}
          />
          <ServiceFaq items={faq} />
          <QuickOrder textMessage={`Хочу записаться на процедуру "${name}"`} />
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default ServicePageTemplate;

export const query = graphql`
  query ($slug: String!) {
    strapiService(slug: { eq: $slug }) {
      id
      name
      slug
      publishedAt
      updatedAt
      faq {
        id
        question
        answer
      }
      article {
        id
        subtitle
        text {
          data {
            text
          }
        }
        image {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: FULL_WIDTH
                placeholder: BLURRED
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
      advancedContent {
        id
        title
        listAdvantage {
          id
          text
        }
        image {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 400
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
      compareSection {
        description
        id
        after {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 600
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
        before {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 600
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
      resultSection {
        description
        id
        image {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 600
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }

      video {
        description
        id
        title
        url
      }
      prices {
        id
        title
        priceItem {
          
          code
          duration
          id
          name
          price
        }
      }
      seo {
        lang
        description
        title
        meta {
          id
          content
          name
        }
        shareImage {
          id
          mime
          url
          localFile {
            childImageSharp {
              resize(width: 1200, quality: 90) {
                src
              }
            }
          }
        }
      }
      category {
        documentId
        name
        slug
      }
    }

    allStrapiPersonal(sort: { strapi_id: ASC }) {
      nodes {
        id
        name
        slug
        specialty
        miniature {
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 144
                height: 144
                transformOptions: { fit: COVER, cropFocus: NORTH }
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
        cover {
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 144
                height: 144
                transformOptions: { fit: COVER, cropFocus: NORTH }
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
        services {
          slug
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
  const { strapiService } = data;
  const siteUrl = (
    data.site?.siteMetadata?.url || "https://www.ogcclinic.ru"
  ).replace(/\/$/, "");
  const normalizedPath = location.pathname.endsWith("/")
    ? location.pathname
    : `${location.pathname}/`;
  const pageUrl = `${siteUrl}${normalizedPath}`;
  const visibleCategory =
    strapiService.category && !isCategoryHidden(strapiService.category.documentId)
      ? strapiService.category
      : null;

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Главная",
      item: `${siteUrl}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Услуги клиники",
      item: `${siteUrl}/services/`,
    },
  ];
  if (visibleCategory) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: visibleCategory.name,
      item: `${siteUrl}/category/${visibleCategory.slug}/`,
    });
  }
  breadcrumbItems.push({
    "@type": "ListItem",
    position: breadcrumbItems.length + 1,
    name: `${strapiService.name}`,
    item: pageUrl,
  });

  const breadCrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  // Collect valid non-zero offers for MedicalProcedure/Service schema
  const validOffers = (strapiService.prices || []).flatMap((priceGroup) =>
    (priceGroup.priceItem || []).reduce((acc, item) => {
      const cleaned = item?.price
        ? String(item.price).replace(/\s+/g, "").replace(",", ".")
        : "";
      const num = parseFloat(cleaned);
      if (Number.isFinite(num) && num > 0) {
        acc.push({
          "@type": "Offer",
          name: item.name
            ? `${strapiService.name} — ${item.name}`
            : `${strapiService.name} — ${priceGroup.title || ""}`.trim(),
          ...(item.code && { sku: item.code }),
          price: String(Math.round(num)),
          priceCurrency: "RUB",
          availability: "https://schema.org/InStock",
          url: pageUrl,
        });
      }
      return acc;
    }, [])
  );

  const numericPrices = validOffers.map((o) => Number(o.price));
  const coverSrc =
    strapiService.seo?.shareImage?.localFile?.childImageSharp?.resize?.src;
  const serviceImageUrl = coverSrc
    ? coverSrc.startsWith("http")
      ? coverSrc
      : `${siteUrl}${coverSrc}`
    : undefined;

  const serviceNode = {
    "@type": ["MedicalProcedure", "Service"],
    "@id": `${pageUrl}#service`,
    name: strapiService.name,
    description: strapiService.seo?.description || strapiService.name,
    url: pageUrl,
    ...(serviceImageUrl && { image: serviceImageUrl }),
    ...(visibleCategory && { serviceType: visibleCategory.name }),
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: "Казань",
    },
    ...(validOffers.length > 0 && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "RUB",
        lowPrice: String(Math.min(...numericPrices)),
        highPrice: String(Math.max(...numericPrices)),
        offerCount: validOffers.length,
        availability: "https://schema.org/InStock",
        offers: validOffers,
      },
    }),
  };

  const faqEntities = extractServiceFaqs(
    strapiService.article,
    strapiService.name,
    strapiService.faq
  );
  const videoSchemas = buildServiceVideoSchemas({
    videos: strapiService.video,
    serviceName: strapiService.name,
    serviceDescription: strapiService.seo?.description,
    pageUrl,
    siteUrl,
    uploadDate: strapiService.publishedAt || strapiService.updatedAt,
  });

  const graphNodes = [serviceNode];
  if (faqEntities.length >= 2) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqEntities,
    });
  }
  if (videoSchemas.length > 0) {
    graphNodes.push(...videoSchemas);
  }

  const serviceSchema =
    graphNodes.length === 1
      ? { "@context": "https://schema.org", ...serviceNode }
      : { "@context": "https://schema.org", "@graph": graphNodes };

  const firstArticleText =
    (strapiService.article || []).find((block) => block?.text?.data?.text)?.text
      ?.data?.text || "";
  const minPrice =
    numericPrices.length > 0 ? Math.min(...numericPrices) : null;
  const priceHint = minPrice
    ? `Стоимость процедуры от ${minPrice.toLocaleString("ru-RU")} ₽ в OGC clinic (Казань).`
    : "Приём врачей-дерматокосметологов в OGC clinic (Казань).";
  const metaDescription = buildMetaDescription({
    primary: strapiService.seo?.description,
    extras: [
      firstArticleText,
      priceHint,
      "Оригинальное оборудование и сертифицированные врачи. Запись на консультацию по телефону +7 (843) 206-07-07.",
    ],
    fallback: `${strapiService.name} в Клинике доктора Горчаковой — OGC clinic в Казани. ${priceHint}`,
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={strapiService.seo?.title || strapiService.name}
      description={metaDescription}
      pathname={normalizedPath}
      meta={strapiService.seo?.meta}
      cover={coverSrc}
      breadCrumbSchema={breadCrumbSchema}
      customSchema={serviceSchema}
    />
  );
};
