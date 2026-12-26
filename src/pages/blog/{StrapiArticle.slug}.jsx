import React from "react";
import { graphql } from "gatsby";
import { getSrc } from "gatsby-plugin-image";
import ArticleBlog from "../../components/ArticleBlog";
import Layout from "../../components/Layout";

import Seo from "../../components/Seo";
import { buildMetaDescription } from "../../utils/seoHelpers";

function ArticleBlogTemplate({ data, pageContext, location }) {
  return (
    <Layout>
      <ArticleBlog article={data.strapiArticle} />
    </Layout>
  );
}

export default ArticleBlogTemplate;

export const query = graphql`
  query ($slug: String!) {
    strapiArticle(slug: { eq: $slug }) {
      content {
        data {
          childMarkdownRemark {
            html
          }
        }
      }
      description
      id
      slug
      title
      publishedAt
      updatedAt
      image {
        id
        mime
        url
        localFile {
          childImageSharp {
            gatsbyImageData(
              layout: CONSTRAINED
              placeholder: BLURRED
              breakpoints: [750, 1080, 1366, 1920]
              formats: [AUTO, WEBP, AVIF]
            )
          }
        }
      }
      personal {
        description
        specialty
        name
        slug
        miniature {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                layout: CONSTRAINED
                placeholder: BLURRED
                width: 300
                formats: [AUTO, WEBP, AVIF]
              )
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
  const localCoverSrc = getSrc(data.strapiArticle.image?.localFile);
  const articleImageUrl = localCoverSrc
    ? `${siteUrl}${localCoverSrc}`
    : data.strapiArticle.image?.url?.startsWith("http")
      ? data.strapiArticle.image.url
      : `${siteUrl}${data.strapiArticle.image?.url || "/ogc-logo.png"}`;

  const personal = data.strapiArticle.personal;
  const authorUrl = personal?.slug
    ? `${siteUrl}/about/${personal.slug}/`
    : undefined;
  const isPhysician = /врач/i.test(personal?.specialty || "");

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
        name: "Блог клиники",
        item: `${siteUrl}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${data.strapiArticle.title}`,
        item: pageUrl,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    headline: data.strapiArticle.title,
    description: data.strapiArticle.description,
    image: articleImageUrl,
    inLanguage: "ru-RU",
    author: {
      "@type": isPhysician ? ["Person", "Physician"] : "Person",
      ...(authorUrl && { "@id": `${authorUrl}#person`, url: authorUrl }),
      name: personal?.name || "OGC clinic",
      ...(personal?.specialty && { jobTitle: personal.specialty }),
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    datePublished: data.strapiArticle.publishedAt,
    dateModified:
      data.strapiArticle.updatedAt || data.strapiArticle.publishedAt,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article p"],
    },
  };

  const metaDescription = buildMetaDescription({
    primary: data.strapiArticle.description,
    extras: [
      data.strapiArticle.content?.data?.childMarkdownRemark?.html,
      "Статья специалистов Клиники доктора Горчаковой (OGC clinic) в Казани. Запись на консультацию по телефону +7 (843) 206-07-07.",
    ],
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={data.strapiArticle.title}
      cover={localCoverSrc}
      description={metaDescription}
      breadCrumbSchema={breadCrumbSchema}
      articleSchema={articleSchema}
      publishedAt={data.strapiArticle.publishedAt}
      updatedAt={data.strapiArticle.updatedAt}
      authorName={personal?.name}
      ogtype="article"
      pathname={normalizedPath}
    />
  );
};
