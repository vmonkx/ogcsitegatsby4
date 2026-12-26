import React from "react";
import { graphql } from "gatsby";
import Layout from "../../components/Layout";
import PromoSingle from "../../components/PromoSingle";

import { SectionMain } from "../../components/Styled/Section";
import Seo from "../../components/Seo";
import { buildMetaDescription } from "../../utils/seoHelpers";

function promo({ data, location }) {
  if (!data?.strapiPromo) {
    return null;
  }
  return (
    <Layout>
      <SectionMain>
        <PromoSingle promo={data.strapiPromo} />
      </SectionMain>
    </Layout>
  );
}

export default promo;

export const query = graphql`
  query ($slug: String!) {
    strapiPromo(slug: { eq: $slug }) {
      name
      slug
      id
      article {
        data {
          childMarkdownRemark {
            html
          }
        }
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
              aspectRatio: 1
              formats: [AUTO, WEBP, AVIF]
            )
          }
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
        meta {
          id
          name
          content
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
  if (!data?.strapiPromo) return null;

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
        name: "Все акции клиники",
        item: `${siteUrl}/promo/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${data.strapiPromo.name || ""}`,
        item: pageUrl,
      },
    ],
  };

  const meta = data.strapiPromo.seo?.meta || [];
  const metaDescription = buildMetaDescription({
    primary: data.strapiPromo.seo?.description,
    extras: [
      data.strapiPromo.article?.data?.childMarkdownRemark?.html,
      "Специальное предложение Клиники доктора Горчаковой (OGC clinic) в Казани. Запись на приём по телефону +7 (843) 206-07-07.",
    ],
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={data.strapiPromo.seo?.title || data.strapiPromo.name}
      description={metaDescription}
      cover={
        data.strapiPromo.seo?.shareImage?.localFile?.childImageSharp?.resize
          ?.src
      }
      breadCrumbSchema={breadCrumbSchema}
      pathname={normalizedPath}
      meta={meta}
    />
  );
};
