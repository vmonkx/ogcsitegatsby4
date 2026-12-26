import { graphql } from "gatsby";
import React from "react";
import DocContent from "../../components/DocContent";
import Layout from "../../components/Layout";
import Seo from "../../components/Seo";
import NavigationBack from "../../components/NavigationBack";
import Container from "../../components/Container";
import { SectionMain } from "../../components/Styled/Section";
import { buildMetaDescription } from "../../utils/seoHelpers";

const DOC_META_DESCRIPTIONS = {
  info: "Официальные сведения о медицинской организации ООО «Здоровье красоты» (OGC clinic, Казань): ИНН 1660201210, лицензия, адрес, режим работы и контакты.",
  privacy:
    "Политика обработки и защиты персональных данных пользователей сайта ООО «Здоровье красоты» (OGC clinic, Казань): порядок сбора, хранения и права субъектов.",
};

function DocPageTemplate({ data }) {
  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to="/" title="главной странице" />
          <DocContent doc={data.strapiDoc} />
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default DocPageTemplate;

export const query = graphql`
  query ($slug: String!) {
    strapiDoc(slug: { eq: $slug }) {
      id
      slug
      title
      content {
        data {
          childMarkdownRemark {
            html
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

export const Head = ({ location, data }) => {
  const doc = data.strapiDoc;
  const metaDescription = buildMetaDescription({
    primary: DOC_META_DESCRIPTIONS[doc?.slug] || "",
    extras: [
      doc?.content?.data?.childMarkdownRemark?.html,
      "Официальные документы Клиники доктора Горчаковой (OGC clinic, ООО «Здоровье красоты») в Казани.",
    ],
    minLength: 135,
    maxLength: 160,
  });

  return (
    <Seo
      title={doc?.title}
      description={metaDescription}
      pathname={location.pathname}
    />
  );
};
