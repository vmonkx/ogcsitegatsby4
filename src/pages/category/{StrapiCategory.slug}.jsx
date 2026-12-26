import React from "react";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import Container from "../../components/Container";
import CategoryList from "../../components/CategoryList";
import CategoryItem from "../../components/CategoryItem";
import Layout from "../../components/Layout";
import { SectionMain } from "../../components/Styled/Section";

import NavigationBack from "../../components/NavigationBack";
import Seo from "../../components/Seo";
import HeaderSection from "../../components/HeaderSection";
import { buildMetaDescription } from "../../utils/seoHelpers";

function CategoryPageTemplate({ pageContext, data }) {
  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to="/services" title="услугам" />
          <HeaderSection
            as="h1"
            title={data.strapiCategory.name}
            descr={data.strapiCategory.description}
          />
          <CategoryList>
            {data.strapiCategory.services.map((service) => (
              <CategoryItem
                key={service.id}
                name={service.name}
                cover={getImage(service.cover?.localFile)}
                coverColor={service.coverColor}
                slug={`/services/${service.slug}`}
              />
            ))}
          </CategoryList>
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default CategoryPageTemplate;

export const query = graphql`
  query ($slug: String!) {
    strapiCategory(slug: { eq: $slug }) {
      id
      name
      description
      slug
      services {
        id
        slug
        name
        cover {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                aspectRatio: 1.6
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
        coverColor {
          gradientStart
          gradientEnd
        }
      }
      seo {
        description
        title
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
    }
    site {
      siteMetadata {
        url
      }
    }
  }
`;

export const Head = ({ location, params, data, pageContext }) => {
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
        name: "Услуги клиники",
        item: `${siteUrl}/services/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${data.strapiCategory.name}`,
        item: pageUrl,
      },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#collection`,
    name: data.strapiCategory.name,
    description:
      data.strapiCategory.seo?.description || data.strapiCategory.description,
    url: pageUrl,
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: (data.strapiCategory.services || []).map(
        (service, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: service.name,
          url: `${siteUrl}/services/${service.slug}/`,
        })
      ),
    },
  };

  const metaDescription = buildMetaDescription({
    primary: data.strapiCategory.seo?.description,
    extras: [
      data.strapiCategory.description,
      "Оригинальные методики, опытные врачи-дерматокосметологи и запись на консультацию в OGC clinic (Казань).",
    ],
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={data.strapiCategory.seo?.title || data.strapiCategory.name}
      description={metaDescription}
      meta={data.strapiCategory.seo?.meta}
      cover={
        data.strapiCategory.seo?.shareImage?.localFile?.childImageSharp?.resize
          ?.src
      }
      breadCrumbSchema={breadCrumbSchema}
      customSchema={collectionSchema}
      pathname={normalizedPath}
    />
  );
};
