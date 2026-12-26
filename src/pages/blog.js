import React from "react";
import { graphql } from "gatsby";
import ArticleList from "../components/ArticleList";
import Container from "../components/Container";
import HeaderService from "../components/HeaderService";
import Layout from "../components/Layout";

import { SectionMain } from "../components/Styled/Section";
import Pagination from "../components/Pagination";
import NavigationBack from "../components/NavigationBack";
import Seo from "../components/Seo";

function BlogPage({ data: { allStrapiArticle }, pageContext }) {
  const articles = allStrapiArticle.edges;
  const { totalCount } = allStrapiArticle;

  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to={`/`} title="Главной странице" />
          <HeaderService title="Блог" />
          <ArticleList articles={articles} />
          <Pagination
            pageSize={parseInt(process.env.GATSBY_PAGE_SIZE)}
            totalCount={totalCount}
            currentPage={pageContext.currentPage || 1}
            skip={pageContext.skip}
            base="/blog"
          />
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default BlogPage;

export const query = graphql`
  query ($skip: Int = 0, $pageSize: Int = 6) {
    allStrapiArticle(
      skip: $skip
      limit: $pageSize
      sort: { publishedAt: DESC }
    ) {
      totalCount
      edges {
        node {
          id
          description
          slug
          title
          publishedAt
          image {
            id
            url
            mime
            localFile {
              childImageSharp {
                gatsbyImageData(
                  layout: CONSTRAINED
                  placeholder: BLURRED
                  breakpoints: [400, 600, 800]
                  formats: [AUTO, WEBP, AVIF]
                )
              }
            }
          }
          personal {
            name
            specialty
            miniature {
              id
              mime
              url
              localFile {
                childImageSharp {
                  gatsbyImageData(
                    layout: CONSTRAINED
                    placeholder: BLURRED
                    width: 200
                    formats: [AUTO, WEBP, AVIF]
                  )
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const Head = ({ location, data, pageContext }) => {
  const siteUrl = "https://www.ogcclinic.ru";
  const currentPage = pageContext?.currentPage || 1;
  const pageSize =
    pageContext?.pageSize || Number(process.env.GATSBY_PAGE_SIZE) || 5;
  const totalCount = data?.allStrapiArticle?.totalCount || 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const titlePage =
    currentPage > 1
      ? `Блог клиники — страница ${currentPage} из ${totalPages}`
      : "Блог клиники косметологии в Казани";

  const descriptionPage =
    currentPage > 1
      ? `Страница ${currentPage} из ${totalPages} блога OGC clinic в Казани: статьи врачей-дерматокосметологов об аппаратных и инъекционных процедурах, уходе и новинках.`
      : "Блог OGC clinic (Клиники доктора Горчаковой) в Казани: разборы аппаратных и инъекционных методик, рекомендации врачей-косметологов, новости и события клиники.";

  const prevUrl =
    currentPage === 2
      ? `${siteUrl}/blog/`
      : currentPage > 2
        ? `${siteUrl}/blog/${currentPage - 1}/`
        : null;
  const nextUrl =
    currentPage < totalPages ? `${siteUrl}/blog/${currentPage + 1}/` : null;

  return (
    <Seo
      title={titlePage}
      description={descriptionPage}
      pathname={location.pathname}
    >
      {prevUrl && <link rel="prev" href={prevUrl} />}
      {nextUrl && <link rel="next" href={nextUrl} />}
    </Seo>
  );
};
