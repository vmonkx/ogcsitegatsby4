/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/node-apis/
 */

// You can delete this file if you're not using it

/* module.exports.onCreateNode = async ({
  node,
  actions,
  createNodeId,
  createContentDigest,
}) => {
  if (node.internal.type === "StrapiArticle") {
    console.log("NODE", node.MainAdvantage)
    const newPost = {
      ...node,
      id: node.id + "-markdown",
      parent: node.id,
      children: [],
      internal: {
        type: "newPost",
        mediaType: "text/markdown",
        content: node.content,
        contentDigest: crypto
          .createHash(`md5`)
          .update(node.content || " ")
          .digest(`hex`),
      },
    }
    actions.createNode(newPost)
    actions.createParentChildLink({
      parent: node,
      child: newPost,
    })
  }
} */

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;

  const typeDefs = `
    type STRAPI_PERSONAL implements Node @infer {
      services: [STRAPI_SERVICE] @link(by: "id", from: "services___NODE")
      seo: STRAPI__COMPONENT_SERVICE_COMPONENTS_SEO @link(by: "id", from: "seo___NODE")
    }

    type STRAPI__COMPONENT_SERVICE_COMPONENTS_SEO implements Node @infer {
      title: String
      description: String
      lang: String
      meta: [STRAPI__COMPONENT_SERVICE_COMPONENTS_META] @link(by: "id", from: "meta___NODE")
      shareImage: STRAPI__MEDIA @link(by: "id", from: "shareImage___NODE")
    }

    type STRAPI__COMPONENT_SERVICE_COMPONENTS_META implements Node @infer {
      name: String
      content: String
    }

    type StrapiPromo implements Node @infer {
      name: String
      slug: String
      featured: Boolean
      description: StrapiPromoDescription
      article: StrapiPromoArticle
      image: StrapiPromoImage
      seo: StrapiPromoSeo
    }

    type StrapiPromoDescription {
      data: StrapiPromoDescriptionData
    }

    type StrapiPromoDescriptionData {
      data: String
      childMarkdownRemark: MarkdownRemark
    }

    type StrapiPromoArticle {
      data: StrapiPromoArticleData
    }

    type StrapiPromoArticleData {
      data: String
      childMarkdownRemark: MarkdownRemark
    }

    type StrapiPromoImage {
      id: ID
      mime: String
      url: String
      localFile: File @link(by: "id", from: "localFile___NODE")
    }

    type StrapiPromoSeo {
      title: String
      description: String
      shareImage: StrapiPromoImage
      meta: [StrapiPromoSeoMeta]
    }

    type StrapiPromoSeoMeta {
      id: ID
      name: String
      content: String
    }

    type STRAPI_MAIN_PAGE_CLINICINTRO_TEXTNODE implements Node @infer {
      clinicIntro: String
    }

    type STRAPI_MAIN_PAGEClinicIntro {
      data: STRAPI_MAIN_PAGE_CLINICINTRO_TEXTNODE @link(by: "id", from: "data___NODE")
    }

    type STRAPI_MAIN_PAGE implements Node @infer {
      clinicIntroTitle: String
      clinicIntro: STRAPI_MAIN_PAGEClinicIntro
    }

    type STRAPI__COMPONENT_SERVICE_COMPONENTS_FAQ_ITEM implements Node @infer {
      id: ID!
      question: String
      answer: String
    }

    type STRAPI_SERVICE implements Node @infer {
      faq: [STRAPI__COMPONENT_SERVICE_COMPONENTS_FAQ_ITEM] @link(by: "id", from: "faq___NODE")
    }
  `;

  createTypes(typeDefs);
};

/* exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    StrapiCategory: {
      coverColor: {
        type: `CoverGradient`,
        async resolve(source, args, context, info) {
          const color = await getAverageColor(source.cover.url, { width: 50 });

          const colorEnd = [].concat(color.value.slice(0, 3), 0).join(",");
          return {
            gradientStart: color.rgba,
            gradientEnd: `rgba(${colorEnd})`,
          };
        },
      },
    },
    StrapiService: {
      coverColor: {
        type: `CoverGradient`,
        async resolve(source, args, context, info) {
          const color = await getAverageColor(source.cover.url, { width: 50 });

          const colorEnd = [].concat(color.value.slice(0, 3), 0).join(",");
          return {
            gradientStart: color.rgba,
            gradientEnd: `rgba(${colorEnd})`,
          };
        },
      },
    },
    StrapiCategoryServices: {
      coverColor: {
        type: `CoverGradient`,
        async resolve(source, args, context, info) {
          const color = await getAverageColor(source.cover.url, { width: 50 });

          const colorEnd = [].concat(color.value.slice(0, 3), 0).join(",");
          return {
            gradientStart: color.rgba,
            gradientEnd: `rgba(${colorEnd})`,
          };
        },
      },
    },
  });
};
 */
const path = require(`path`);
const { isCategoryHidden } = require(`./src/utils/hiddenCategories`);

exports.onCreatePage = ({ page, actions, getNode }) => {
  const { deletePage } = actions;

  if (page.path.startsWith("/category/") && page.context?.id) {
    const categoryNode = getNode(page.context.id);
    if (
      categoryNode &&
      categoryNode.internal?.type === "STRAPI_CATEGORY" &&
      isCategoryHidden(categoryNode.documentId)
    ) {
      deletePage(page);
    }
  }
};

async function turnArticleIntoPages({ graphql, actions }) {
  const result = await graphql(`
    query {
      allStrapiArticle {
        totalCount
      }
    }
  `);

  const pageSize = parseInt(process.env.GATSBY_PAGE_SIZE);
  const pageCount = Math.ceil(
    result.data.allStrapiArticle.totalCount / pageSize
  );

  Array.from({ length: pageCount }).forEach((_, i) => {
    if (i === 0) return; // /blog/ is already served by src/pages/blog.js
    actions.createPage({
      path: `/blog/${i + 1}/`,
      component: path.resolve(`./src/pages/blog.js`),

      context: {
        skip: i * pageSize,
        currentPage: i + 1,
        pageSize,
      },
    });
  });
}

exports.createPages = async ({ graphql, actions }) => {
  await turnArticleIntoPages({ graphql, actions });
};

exports.onPostBuild = async ({ graphql }) => {
  const fs = require("fs");
  const path = require("path");
  const siteUrl = (process.env.SITE_URL || "https://www.ogcclinic.ru").replace(
    /\/$/,
    ""
  );

  const cleanText = (str, maxLen = 180) => {
    if (!str) return "";
    const normalized = String(str)
      .replace(/\s+/g, " ")
      .replace(/\s+,/g, ",")
      .trim();
    if (normalized.length <= maxLen) return normalized;
    return `${normalized.slice(0, maxLen).replace(/\s+\S*$/, "")}…`;
  };

  const getPriceRangeText = (prices = []) => {
    const nums = prices.flatMap((group) =>
      (group.priceItem || []).reduce((acc, item) => {
        const cleaned = item?.price
          ? String(item.price).replace(/\s+/g, "").replace(",", ".")
          : "";
        const n = parseFloat(cleaned);
        if (Number.isFinite(n) && n > 0) acc.push(Math.round(n));
        return acc;
      }, [])
    );
    if (nums.length === 0) return "";
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    return min === max
      ? `Стоимость: ${min.toLocaleString("ru-RU")} ₽.`
      : `Стоимость: от ${min.toLocaleString("ru-RU")} до ${max.toLocaleString("ru-RU")} ₽.`;
  };

  const result = await graphql(`
    {
      allStrapiService(sort: { updatedAt: DESC }) {
        edges {
          node {
            name
            slug
            featured
            category {
              documentId
              name
              slug
            }
            seo {
              description
            }
            prices {
              priceItem {
                price
              }
            }
          }
        }
      }
      allStrapiCategory(sort: { name: ASC }) {
        edges {
          node {
            documentId
            name
            slug
            description
            seo {
              description
            }
          }
        }
      }
      allStrapiPersonal(sort: { strapi_id: ASC }) {
        edges {
          node {
            id
            name
            slug
            specialty
            description
            diploma
            internship
            cover {
              url
            }
            miniature {
              url
            }
            services {
              name
            }
          }
        }
      }
    }
  `);

  const allServices = (result.data?.allStrapiService?.edges || [])
    .map(({ node }) => node)
    .filter((s) => !isCategoryHidden(s.category?.documentId));

  const featuredServices = allServices.filter((s) => s.featured);

  const visibleCategories = (result.data?.allStrapiCategory?.edges || [])
    .map(({ node }) => node)
    .filter((c) => !isCategoryHidden(c.documentId));

  const specialists = (result.data?.allStrapiPersonal?.edges || []).map(
    ({ node }) => node
  );

  const popularServicesText = featuredServices
    .map((node) => {
      const priceText = getPriceRangeText(node.prices);
      const descr = cleanText(node.seo?.description, 160);
      const tail = [descr, priceText].filter(Boolean).join(" ");
      return `- [${node.name}](${siteUrl}/services/${node.slug}/)${tail ? `: ${tail}` : ""}`;
    })
    .join("\n");

  const categoriesText = visibleCategories
    .map((cat) => {
      const descr = cleanText(cat.seo?.description || cat.description, 150);
      return `- [${cat.name}](${siteUrl}/category/${cat.slug}/)${descr ? `: ${descr}` : ""}`;
    })
    .join("\n");

  const specialistsShortText = specialists
    .map(
      (doc) =>
        `- [${doc.name}](${siteUrl}/about/${doc.slug}/): ${cleanText(doc.specialty, 120)}`
    )
    .join("\n");

  const llmsContent = `# OGC Clinic (Клиника доктора Горчаковой)

> Медицинская клиника экспертной косметологии и дерматологии в Казани (ООО «Здоровье красоты»). Более 20 оригинальных аппаратных методик с одобрением FDA и более 40 инъекционных протоколов.

## Основные разделы сайта

- [Главная страница](${siteUrl}/): Обзор клиники OGC Clinic, ключевых направлений, преимуществ и актуальных предложений.
- [Все услуги](${siteUrl}/services/): Полный каталог процедур аппаратной, инъекционной, лазерной и эстетической косметологии.
- [О клинике и врачи](${siteUrl}/about/): Информация о клинике и команда сертифицированных специалистов с высшим медицинским образованием.
- [Цены](${siteUrl}/price/): Актуальный прайс-лист с кодами номенклатуры Минздрава РФ на все услуги клиники.
- [Акции](${siteUrl}/promo/): Действующие специальные предложения и сезонные программы.
- [Блог](${siteUrl}/blog/): Новости клиники, обзоры технологий и профессиональные мероприятия врачей.
- [Отзывы](${siteUrl}/reviews/): Ссылки на верифицированные профили клиники с отзывами на Яндекс Картах, 2ГИС, ПроДокторов и Flamp.
- [Контакты](${siteUrl}/contacts/): Адрес в Казани, телефон для записи и карта проезда.
- [Сведения о медицинской организации](${siteUrl}/docs/info/): Юридические реквизиты ООО «Здоровье красоты», режим работы и медицинская лицензия.

## Популярные процедуры

${popularServicesText}

## Направления и категории

${categoriesText}

## Специалисты клиники

${specialistsShortText}

## Ключевые факты

- Юридическое лицо: ООО «Здоровье красоты» (ИНН 1660201210, ОГРН 1141690030393), основана в 2014 году
- Основатель и главный врач: Горчакова Ольга Александровна (врач-дерматовенеролог, косметолог, преподаватель кафедры фундаментальной медицины КФУ, сертифицированный тренер-эксперт Merz Aesthetics)
- Отрасль: Медицинская косметология, дерматология, эстетическая медицина
- Расположение: г. Казань, Республика Татарстан, Россия (ул. Николая Ершова, д. 57г, пом. 1000)
- Лицензия: Официальная медицинская лицензия Минздрава Республики Татарстан
- Оборудование: Оригинальные сертифицированные аппараты мировых брендов (Ulthera System, Ultraformer MPT, BBL HERO, Fotona, Clarity II, Emsculpt, Volnewmer, HELEO4, Hydrafacial)
- Полная версия каталога для AI: ${siteUrl}/llms-full.txt

## Контакты

- Веб-сайт: ${siteUrl}/
- Телефон: +7 (843) 206-07-07
- Email: info@gorchakova-clinic.ru
- Адрес: 420061, Россия, Республика Татарстан, г. Казань, ул. Николая Ершова, д. 57г, пом. 1000
- Режим работы: Понедельник – Суббота с 09:00 до 21:00, Воскресенье с 09:00 до 19:00
- Социальные сети и профили: Telegram (https://t.me/ogcclinic), ВКонтакте (https://vk.com/ogcclinic), YouTube (https://www.youtube.com/channel/UCImB6JGxRVEkkBW1WhzOVUw), ПроДокторов (https://prodoctorov.ru/kazan/lpu/117014-klinika-doktora-gorchakovoy/), Яндекс Карты (https://yandex.ru/profile/1393521901), 2ГИС (https://2gis.ru/kazan/firm/70000001017617277)
`;

  // Build comprehensive llms-full.txt with all services grouped by category and full specialist details
  const servicesByCat = visibleCategories
    .map((cat) => {
      const catServices = allServices.filter(
        (s) => s.category?.slug === cat.slug
      );
      if (catServices.length === 0) return "";
      const list = catServices
        .map((s) => {
          const priceText = getPriceRangeText(s.prices);
          const descr = cleanText(s.seo?.description, 220);
          const tail = [descr, priceText].filter(Boolean).join(" ");
          return `- [${s.name}](${siteUrl}/services/${s.slug}/)${tail ? `: ${tail}` : ""}`;
        })
        .join("\n");
      return `### ${cat.name}\nURL категории: ${siteUrl}/category/${cat.slug}/\n\n${list}`;
    })
    .filter(Boolean)
    .join("\n\n");

  const specialistsFullText = specialists
    .map((doc) => {
      const diploma = doc.diploma ? ` Образование: ${cleanText(doc.diploma, 160)}.` : "";
      return `- [${doc.name}](${siteUrl}/about/${doc.slug}/): ${cleanText(doc.specialty, 140)}.${diploma}`;
    })
    .join("\n");

  const llmsFullContent = `# OGC Clinic (Клиника доктора Горчаковой) — Полный справочник для AI

> Медицинская клиника экспертной косметологии и дерматологии в Казани (ООО «Здоровье красоты», ИНН 1660201210, ОГРН 1141690030393). Полный каталог процедур, ценовых диапазонов и специалистов клиники.

## Основные страницы

- [Главная](${siteUrl}/)
- [Все услуги](${siteUrl}/services/)
- [Прайс-лист](${siteUrl}/price/)
- [О клинике и команда](${siteUrl}/about/)
- [Акции](${siteUrl}/promo/)
- [Блог](${siteUrl}/blog/)
- [Отзывы](${siteUrl}/reviews/)
- [Контакты](${siteUrl}/contacts/)
- [Сведения о медицинской организации](${siteUrl}/docs/info/)
- [Политика конфиденциальности](${siteUrl}/docs/privacy/)

## Полный каталог услуг по направлениям

${servicesByCat}

## Команда специалистов

${specialistsFullText}

## Контакты и реквизиты

- Организация: ООО «Здоровье красоты» (OGC Clinic — Клиника доктора Горчаковой)
- ИНН / ОГРН: 1660201210 / 1141690030393
- Адрес: 420061, г. Казань, ул. Николая Ершова, д. 57г, пом. 1000
- Координаты: 55.801212, 49.174007
- Телефон: +7 (843) 206-07-07
- Email: info@gorchakova-clinic.ru
- Режим работы: Пн–Сб 09:00–21:00, Вс 09:00–19:00
- Веб-сайт: ${siteUrl}/
- Профили: https://t.me/ogcclinic | https://vk.com/ogcclinic | https://www.youtube.com/channel/UCImB6JGxRVEkkBW1WhzOVUw | https://prodoctorov.ru/kazan/lpu/117014-klinika-doktora-gorchakovoy/ | https://yandex.ru/profile/1393521901 | https://2gis.ru/kazan/firm/70000001017617277
`;

  fs.writeFileSync(path.join(__dirname, "public", "llms.txt"), llmsContent);
  fs.writeFileSync(
    path.join(__dirname, "public", "llms-full.txt"),
    llmsFullContent
  );

  // Generate Yandex Webmaster Doctors YML feed (/yandex-doctors.xml)
  const escapeXml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

  const now = new Date();
  const ymlDate = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}-${String(now.getUTCDate()).padStart(2, "0")} ${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}`;

  const physicians = specialists.filter((doc) =>
    /врач/i.test(doc.specialty || "")
  );

  const ymlOffers = physicians
    .map((doc, idx) => {
      const nameParts = String(doc.name || "")
        .trim()
        .split(/\s+/);
      const [lastName = "", firstName = "", patronymic = ""] = nameParts;
      const specClean = cleanText(doc.specialty, 140).replace(/\.+$/, "");
      const setIds = [];
      if (/косметолог/i.test(specClean)) setIds.push("cosmetolog");
      if (/дерматовенеролог|дерматолог/i.test(specClean))
        setIds.push("dermatovenerolog");
      if (setIds.length === 0) setIds.push("cosmetolog");

      const rawPic = doc.cover?.url || doc.miniature?.url || "";
      const picUrl = rawPic
        ? rawPic.startsWith("http")
          ? rawPic
          : `${siteUrl}${rawPic}`
        : `${siteUrl}/ogc-logo.png`;

      const serviceNames = (doc.services || [])
        .map((s) => s?.name)
        .filter(Boolean)
        .slice(0, 8)
        .join(", ");
      const fullDescr = [
        cleanText(doc.description, 320),
        serviceNames ? `Процедуры: ${serviceNames}.` : "",
      ]
        .filter(Boolean)
        .join(" ");

      const params = [
        lastName && `<param name="Фамилия">${escapeXml(lastName)}</param>`,
        firstName && `<param name="Имя">${escapeXml(firstName)}</param>`,
        patronymic && `<param name="Отчество">${escapeXml(patronymic)}</param>`,
        `<param name="Специализация">${escapeXml(specClean)}</param>`,
        `<param name="Город">Казань</param>`,
        `<param name="Название клиники">Клиника доктора Горчаковой — OGC clinic</param>`,
        `<param name="Адрес клиники">г. Казань, ул. Николая Ершова, 57г</param>`,
        `<param name="Телефон клиники">+7 (843) 206-07-07</param>`,
        `<param name="Координаты клиники">55.801212, 49.174007</param>`,
        `<param name="Взрослый врач">true</param>`,
        `<param name="Первичный прием">true</param>`,
        doc.diploma &&
          `<param name="Образование">${escapeXml(cleanText(doc.diploma, 220))}</param>`,
        doc.internship &&
          `<param name="Интернатура">${escapeXml(cleanText(doc.internship, 220))}</param>`,
      ]
        .filter(Boolean)
        .map((p) => `        ${p}`)
        .join("\n");

      return `      <offer id="doc-${idx + 1}" available="true">
        <name>${escapeXml(doc.name)}</name>
        <url>${escapeXml(`${siteUrl}/about/${doc.slug}/`)}</url>
        <currencyId>RUR</currencyId>
        <categoryId>1</categoryId>
        <set-ids>${setIds.join(",")}</set-ids>
        <picture>${escapeXml(picUrl)}</picture>
        <description>${escapeXml(fullDescr || specClean)}</description>
${params}
      </offer>`;
    })
    .join("\n");

  const ymlDoctorsContent = `<?xml version="1.0" encoding="UTF-8"?>
<yml_catalog date="${ymlDate}">
  <shop>
    <name>Клиника доктора Горчаковой — OGC clinic</name>
    <company>ООО «Здоровье красоты»</company>
    <url>${escapeXml(`${siteUrl}/`)}</url>
    <email>info@gorchakova-clinic.ru</email>
    <picture>${escapeXml(`${siteUrl}/ogc-logo.png`)}</picture>
    <currencies>
      <currency id="RUR" rate="1"/>
    </currencies>
    <categories>
      <category id="1">Врачи</category>
    </categories>
    <sets>
      <set id="cosmetolog">
        <name>Косметолог</name>
        <url>${escapeXml(`${siteUrl}/about/`)}</url>
      </set>
      <set id="dermatovenerolog">
        <name>Дерматовенеролог</name>
        <url>${escapeXml(`${siteUrl}/about/`)}</url>
      </set>
    </sets>
    <offers>
${ymlOffers}
    </offers>
  </shop>
</yml_catalog>
`;

  fs.writeFileSync(
    path.join(__dirname, "public", "yandex-doctors.xml"),
    ymlDoctorsContent
  );

  // Append IETF Content-Signal directive to robots.txt if generated
  const robotsPath = path.join(__dirname, "public", "robots.txt");
  if (fs.existsSync(robotsPath)) {
    const robotsTxt = fs.readFileSync(robotsPath, "utf8");
    if (!/Content-Signal:/i.test(robotsTxt)) {
      fs.writeFileSync(
        robotsPath,
        `${robotsTxt.trimEnd()}\nContent-Signal: ai-train=yes, search=yes, ai-retrieval=yes\n`
      );
    }
  }

  // Ping IndexNow (Bing + Yandex) automatically on production Vercel deploys
  const indexNowKey =
    process.env.INDEXNOW_KEY || "8f3c9a2e4b7d1f6a5c0e8d2b4a7f9c1e";
  const shouldPingIndexNow =
    (process.env.VERCEL_ENV === "production" ||
      process.env.INDEXNOW_PING === "true") &&
    siteUrl.startsWith("https://") &&
    !siteUrl.includes("localhost");

  if (shouldPingIndexNow) {
    try {
      const sitemapPath = path.join(__dirname, "public", "sitemap-0.xml");
      let urlList = [`${siteUrl}/`, `${siteUrl}/services/`, `${siteUrl}/price/`, `${siteUrl}/about/`];
      if (fs.existsSync(sitemapPath)) {
        const xml = fs.readFileSync(sitemapPath, "utf8");
        const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map(
          (m) => m[1]
        );
        if (matches.length > 0) {
          urlList = matches;
        }
      }
      const host = new URL(siteUrl).hostname;
      const payload = JSON.stringify({
        host,
        key: indexNowKey,
        keyLocation: `${siteUrl}/${indexNowKey}.txt`,
        urlList,
      });

      const https = require("https");
      await new Promise((resolve) => {
        const req = https.request(
          "https://api.indexnow.org/indexnow",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Content-Length": Buffer.byteLength(payload),
            },
            timeout: 8000,
          },
          (res) => {
            res.resume();
            console.log(
              `✅ IndexNow pinged (${urlList.length} URLs) -> HTTP ${res.statusCode}`
            );
            resolve();
          }
        );
        req.on("timeout", () => {
          req.destroy();
          console.warn("⚠️ IndexNow ping timed out (build unaffected)");
          resolve();
        });
        req.on("error", (err) => {
          console.warn(`⚠️ IndexNow ping skipped: ${err.message}`);
          resolve();
        });
        req.write(payload);
        req.end();
      });
    } catch (err) {
      console.warn(`⚠️ IndexNow ping error: ${err.message}`);
    }
  }

  console.log(
    "✅ Generated public/llms.txt, public/llms-full.txt, and updated robots.txt"
  );
};
