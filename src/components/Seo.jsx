import React from "react";

import { useSiteMetaData } from "../hooks/useSiteMetadata";
import PropTypes from "prop-types";
import {
  buildMetaDescription,
  cleanMetaText,
  formatSeoTitle,
} from "../utils/seoHelpers";

const Seo = ({
  title,
  description = "",
  meta = [],
  cover,
  breadCrumbSchema,
  pathname,
  children,
  lang = "ru",
  ogtype = "website",
  articleSchema,
  customSchema,
  publishedAt,
  updatedAt,
  authorName,
}) => {
  const {
    siteMetadata: {
      title: defaultTitle,
      description: defaultDescription,
      author,
      url,
      lang: siteLang,
      locale,
      telephone,
      yandexVerf,
      facebookVerf,
      bingVerf,
      themeColor,
    },
    strapi: { siteName, defaultSeo },
  } = useSiteMetaData();

  const baseUrl = (url || "https://www.ogcclinic.ru").replace(/\/$/, "");
  const normalizedPath = pathname
    ? pathname.startsWith("/")
      ? pathname.endsWith("/")
        ? pathname
        : `${pathname}/`
      : `/${pathname}/`
    : "/";
  const defaultCoverSrc =
    defaultSeo?.shareImage?.localFile?.childImageSharp?.resize?.src;
  const defaultCoverUrl = defaultCoverSrc
    ? defaultCoverSrc.startsWith("http")
      ? defaultCoverSrc
      : `${baseUrl}${defaultCoverSrc}`
    : `${baseUrl}/ogc-logo.png`;
  const formattedPhone = "+7-843-206-07-07";

  const rawPageTitle = cleanMetaText(title);
  const resolvedDefaultTitle = cleanMetaText(siteName || defaultTitle);
  const formattedTitle = formatSeoTitle(rawPageTitle, {
    defaultTitle: resolvedDefaultTitle,
    maxLength: 68,
  });
  const formattedDescription = buildMetaDescription({
    primary: description || defaultSeo.description || defaultDescription,
    fallback: defaultDescription,
    minLength: 135,
    maxLength: 160,
  });

  const seo = {
    description: formattedDescription,
    url: `${baseUrl}/`,
    baseUrl,
    pageUrl: `${baseUrl}${normalizedPath}`,
    pageTitle: rawPageTitle,
    documentTitle: formattedTitle,
    defaultTitle: resolvedDefaultTitle,
    cover: cover
      ? cover.startsWith("http")
        ? cover
        : `${baseUrl}${cover}`
      : defaultCoverUrl,
    ogtype: ogtype,
    meta: meta.length > 0 ? meta : defaultSeo.meta,
    author,
    lang,
    locale,
    themeColor,
    facebookVerf,
    yandexVerf,
    bingVerf,
    telephone: telephone || formattedPhone,
  };

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness", "Organization"],
    "@id": `${baseUrl}/#organization`,
    name: `${seo.defaultTitle}`,
    alternateName: "OGC clinic",
    legalName: "Общество с ограниченной ответственностью «Здоровье красоты»",
    description:
      "Косметологическая клиника экспертного уровня в Казани: оригинальные аппаратные (Ulthera System, Ultraformer MPT, BBL HERO, Fotona, Clarity II, Emsculpt, Volnewmer, HELEO4, Hydrafacial) и инъекционные методики эстетической медицины.",
    logo: {
      "@type": "ImageObject",
      "@id": `${baseUrl}/#logo`,
      url: `${baseUrl}/ogc-logo.png`,
      width: 512,
      height: 512,
    },
    image: defaultCoverUrl,
    url: `${baseUrl}/`,
    telephone: formattedPhone,
    email: "info@gorchakova-clinic.ru",
    taxID: "1660201210",
    foundingDate: "2014",
    priceRange: "₽₽₽",
    founder: {
      "@type": "Person",
      "@id": `${baseUrl}/about/gorchakova-olga-aleksandrovna/#person`,
      name: "Горчакова Ольга Александровна",
      url: `${baseUrl}/about/gorchakova-olga-aleksandrovna/`,
    },
    medicalSpecialty: ["https://schema.org/Dermatology"],
    knowsAbout: [
      "Аппаратная косметология",
      "Инъекционная косметология",
      "Лазерная дерматология и косметология",
      "Ультразвуковой SMAS-лифтинг (Ulthera System, Ultraformer MPT)",
      "Фотоомоложение BBL HERO",
      "Контурная пластика и ботулинотерапия",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Николая Ершова, д. 57г, пом. 1000",
      addressLocality: "Казань",
      addressRegion: "Республика Татарстан",
      postalCode: "420061",
      addressCountry: "RU",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: formattedPhone,
      email: "info@gorchakova-clinic.ru",
      contactType: "customer service",
      availableLanguage: ["Russian"],
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 55.801212,
      longitude: 49.174007,
    },
    hasMap: "https://yandex.ru/profile/1393521901",
    areaServed: [
      {
        "@type": "City",
        name: "Казань",
      },
      {
        "@type": "AdministrativeArea",
        name: "Республика Татарстан",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://t.me/ogcclinic",
      "https://vk.com/ogcclinic",
      "https://www.youtube.com/channel/UCImB6JGxRVEkkBW1WhzOVUw",
      "https://www.facebook.com/ogcclinic",
      "https://www.instagram.com/ogcclinic/",
      "https://prodoctorov.ru/kazan/lpu/117014-klinika-doktora-gorchakovoy/",
      "https://yandex.ru/profile/1393521901",
      "https://2gis.ru/kazan/firm/70000001017617277",
      "https://kazan.flamp.ru/firm/klinika_doktora_gorchakovojj_ooo_zdorove_krasoty-70000001017617277",
      "https://napopravku.ru/kazan/clinics/klinika-doktora-gorchakovoy/",
      "https://zoon.ru/kazan/medicina/klinika_doktora_gorchakovyh_na_ulitse_nikolaya_ershova_57g/",
    ],
  };

  return (
    <>
      <title>{seo.documentTitle}</title>
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.cover} />
      <meta
        property="og:title"
        content={seo.pageTitle || seo.defaultTitle}
      />
      <meta property="og:image" content={seo.cover} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta
        property="og:image:alt"
        content={seo.pageTitle || seo.defaultTitle}
      />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.pageUrl} />
      <meta property="og:type" content={seo.ogtype} />
      <meta property="og:locale" content={seo.locale} />
      <meta property="og:site_name" content={seo.defaultTitle} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.pageTitle || seo.defaultTitle} />
      <meta name="twitter:url" content={seo.pageUrl} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.cover} />
      <meta name="twitter:creator" content="@ogcclinic" />
      <meta name="msapplication-TileImage" content={seo.cover} />
      {seo.yandexVerf && (
        <meta name="yandex-verification" content={seo.yandexVerf} />
      )}
      {seo.facebookVerf && (
        <meta name="facebook-domain-verification" content={seo.facebookVerf} />
      )}
      {seo.bingVerf && <meta name="msvalidate.01" content={seo.bingVerf} />}

      <script type="application/ld+json">{JSON.stringify(schemaOrg)}</script>
      {breadCrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadCrumbSchema)}
        </script>
      )}
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}
      {customSchema && (
        <script type="application/ld+json">
          {JSON.stringify(customSchema)}
        </script>
      )}
      {seo.ogtype === "article" && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {seo.ogtype === "article" && updatedAt && (
        <meta property="article:modified_time" content={updatedAt} />
      )}
      {seo.ogtype === "article" && authorName && (
        <meta property="article:author" content={authorName} />
      )}
      {seo.meta &&
        seo.meta.map((tag) => {
          return <meta name={tag.name} content={tag.content} key={tag.id} />;
        })}
      {children}
    </>
  );
};

export default Seo;

Seo.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  title: PropTypes.string,
  cover: PropTypes.string,
};
