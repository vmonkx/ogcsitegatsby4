import React from "react";
import { graphql } from "gatsby";

import Layout from "../components/Layout";

import LastNews from "../components/LastNews";
import FeaturedServices from "../components/FeaturedServices";
import FeaturedPromo from "../components/FeaturedPromo";
import MainAdvantages from "../components/MainAdvantages";
import ClinicIntro from "../components/ClinicIntro";
import BackgroundHero from "../components/BackgroundHero";

import Seo from "../components/Seo";
import { getImage, getSrc } from "gatsby-plugin-image";
import InstagramSection from "../components/InstagramSection";

const IndexPage = ({ data: { strapiMainPage } }) => {
  const { hero, MainAdvantage, clinicIntroTitle, clinicIntro } = strapiMainPage;

  return (
    <Layout>
      <BackgroundHero
        image={getImage(hero.cover?.localFile)}
        title={hero.title}
        info={hero.info}
      />
      <MainAdvantages advantages={MainAdvantage} />
      <ClinicIntro
        title={clinicIntroTitle}
        content={clinicIntro?.data?.clinicIntro}
      />
      <FeaturedServices />
      <FeaturedPromo />
      <LastNews />
      <InstagramSection />
    </Layout>
  );
};

export default IndexPage;

export const query = graphql`
  query {
    strapiMainPage {
      clinicIntroTitle
      clinicIntro {
        data {
          clinicIntro
        }
      }
      hero {
        info
        title
        cover {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                width: 1920
                breakpoints: [640, 1080, 1440, 1920]
                quality: 80
                placeholder: BLURRED
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
      MainAdvantage {
        title
        id
        content {
          data {
            content
            childMarkdownRemark {
              html
            }
          }
        }
        numbersAdvantage {
          strapi_json_value {
            descr
            number
          }
        }
        image {
          id
          mime
          url
          localFile {
            childImageSharp {
              gatsbyImageData(
                placeholder: BLURRED
                aspectRatio: 1.6
                breakpoints: [750, 1080, 1366, 1920]
                transformOptions: { fit: COVER, cropFocus: ENTROPY }
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
    }
  }
`;

export const Head = ({ data }) => {
  const baseUrl = "https://www.ogcclinic.ru";
  const heroSrc = getSrc(data?.strapiMainPage?.hero?.cover?.localFile);
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: "Клиника доктора Горчаковой - OGC clinic",
    url: `${baseUrl}/`,
    inLanguage: "ru-RU",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/search/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Seo pathname="/" customSchema={websiteSchema}>
      {heroSrc && (
        <link
          rel="preload"
          as="image"
          href={heroSrc}
          fetchPriority="high"
        />
      )}
    </Seo>
  );
};
