import React from "react";
import { graphql } from "gatsby";
import Accordion from "../components/Accordion";
import Container from "../components/Container";
import HeaderService from "../components/HeaderService";
import Layout from "../components/Layout";

import {
  PriceListContainer,
  PriceHeaderCategory,
  PriceHeaderDescription,
  PriceSectionStyled,
  PriceContentWrap,
  PriceHeaderWrapper,
  PriceHeaderService,
  PriceItemWrap,
} from "../components/Styled/PriceSectionStyled";
import { SectionMain } from "../components/Styled/Section";
import NavigationBack from "../components/NavigationBack";
import { PrimaryLinkStyled } from "../components/Styled/Link";
import Seo from "../components/Seo";
import { isCategoryHidden } from "../utils/hiddenCategories";

const getVisiblePriceCategories = (groups = []) =>
  groups
    .map((category) => ({
      ...category,
      nodes: (category.nodes || []).filter(
        (service) => !isCategoryHidden(service.category?.documentId)
      ),
    }))
    .filter((category) => category.nodes.length > 0);

function PricePage({ data: { allStrapiService } }) {
  const categories = getVisiblePriceCategories(allStrapiService.group);

  const getServicePriceList = (prices) => {
    return (
      <div>
        <Accordion items={prices} />
      </div>
    );
  };

  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to={`/`} title="Главной странице" />
          <HeaderService title="Стоимость услуг в клинике" />
          <PriceListContainer>
            {categories.map((category, index) => (
              <PriceSectionStyled key={index}>
                <>
                  <PriceHeaderWrapper>
                    <PriceHeaderCategory>
                      {category.fieldValue}
                    </PriceHeaderCategory>
                    <PriceHeaderDescription>
                      Нажмите на название процедуры ниже, чтобы
                      развернуть/свернуть содержимое.
                    </PriceHeaderDescription>
                  </PriceHeaderWrapper>
                  <PriceContentWrap>
                    {category.nodes?.map((service) => (
                      <PriceItemWrap key={service.id}>
                        <PriceHeaderService>
                          <PrimaryLinkStyled to={`/services/${service.slug}`}>
                            {service.name}
                          </PrimaryLinkStyled>
                        </PriceHeaderService>

                        {getServicePriceList(service.prices)}
                      </PriceItemWrap>
                    ))}
                  </PriceContentWrap>
                </>
              </PriceSectionStyled>
            ))}
          </PriceListContainer>
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default PricePage;

export const query = graphql`{
  allStrapiService(sort: {strapi_id: ASC}) {
    group(field: {category: {name: SELECT}}) {
      fieldValue
      nodes {
        id
        name
        slug
        category {
          documentId
        }
        prices {
          id
          title
          priceItem {
            code
            
            id
            duration
            name
            price
          }
        }
      }
    }
  }
}`;

export const Head = ({ location, data: { allStrapiService } }) => {
  const siteUrl = "https://www.ogcclinic.ru";
  const categories = getVisiblePriceCategories(allStrapiService.group);
  let positionCounter = 1;
  const itemListElement = categories.flatMap((category) =>
    (category.nodes || []).flatMap((service) =>
      (service.prices || []).flatMap((priceGroup) =>
        (priceGroup.priceItem || []).reduce((acc, priceItem) => {
          const cleaned = priceItem?.price
            ? String(priceItem.price).replace(/\s+/g, "").replace(",", ".")
            : "";
          const num = parseFloat(cleaned);
          if (!Number.isFinite(num) || num <= 0) {
            return acc;
          }
          const rawName = priceItem.name || priceGroup.title || service.name;
          const fullName =
            rawName &&
            service.name &&
            !rawName.toLowerCase().includes(service.name.toLowerCase())
              ? `${service.name} — ${rawName}`
              : rawName;
          acc.push({
            "@type": "ListItem",
            position: positionCounter++,
            item: {
              "@type": "Service",
              name: fullName,
              url: `${siteUrl}/services/${service.slug}/`,
              provider: {
                "@id": `${siteUrl}/#organization`,
              },
              ...(priceItem.code && { identifier: priceItem.code }),
              offers: {
                "@type": "Offer",
                price: String(Math.round(num)),
                priceCurrency: "RUB",
                availability: "https://schema.org/InStock",
              },
            },
          });
          return acc;
        }, [])
      )
    )
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteUrl}/price/#pricelist`,
    name: "Прайс-лист на услуги OGC clinic",
    numberOfItems: itemListElement.length,
    itemListElement,
  };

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
        name: "Стоимость услуг",
        item: `${siteUrl}/price/`,
      },
    ],
  };

  return (
    <Seo
      title="Цены на услуги косметологии в Казани"
      description="Актуальный прайс-лист OGC clinic в Казани с кодами номенклатуры Минздрава РФ: цены на аппаратный SMAS-лифтинг, лазерные, инъекционные и уходовые процедуры."
      pathname={location.pathname}
      breadCrumbSchema={breadCrumbSchema}
      customSchema={schemaData}
    />
  );
};
