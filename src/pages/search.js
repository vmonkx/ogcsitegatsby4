import React, { useEffect, useState } from "react";
import { graphql, Link } from "gatsby";
import styled from "styled-components";
import { FaSearch } from "@react-icons/all-files/fa/FaSearch";
import Layout from "../components/Layout";
import Container from "../components/Container";
import HeaderService from "../components/HeaderService";
import NavigationBack from "../components/NavigationBack";
import SearchServiceList from "../components/SearchServiceList";
import Seo from "../components/Seo";
import { SectionMain } from "../components/Styled/Section";
import { useFlexSearch } from "../hooks/useFlexSearch";

const SearchBoxWrap = styled.form`
  max-width: 680px;
  margin: 0 auto 28px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 18px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid rgba(114, 108, 134, 0.22);
  box-shadow: 0 4px 18px rgba(17, 17, 34, 0.05);
  transition: border-color 180ms ease, box-shadow 180ms ease;

  &:focus-within {
    border-color: ${(props) => props.theme.secondary};
    box-shadow: 0 6px 22px rgba(227, 2, 119, 0.1);
  }

  .search-icon {
    flex-shrink: 0;
    color: ${(props) => props.theme.primaryColor.color300};
    font-size: 1rem;
  }

  input {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-size: 1rem;
    line-height: 1.5;
    padding: 10px 0;
    color: ${(props) => props.theme.primaryColor.color600};

    &::placeholder {
      color: ${(props) => props.theme.primaryColor.color300};
    }
  }

  button[type="button"] {
    flex-shrink: 0;
    border: none;
    background: transparent;
    color: ${(props) => props.theme.primaryColor.color400};
    font-size: 0.875rem;
    font-weight: 500;
    padding: 8px 12px;
    border-radius: 10px;
    cursor: pointer;
    transition: color 150ms ease, background-color 150ms ease;

    &:hover {
      color: ${(props) => props.theme.secondary};
      background-color: rgba(114, 108, 134, 0.08);
    }
  }
`;

const SuggestionsWrap = styled.div`
  max-width: 680px;
  margin: 0 auto 36px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;

const SuggestionChip = styled.button`
  border: 1px solid rgba(114, 108, 134, 0.18);
  background: #ffffff;
  color: ${(props) => props.theme.primaryColor.color500};
  font-size: 0.875rem;
  font-weight: 500;
  padding: 7px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease,
    transform 120ms cubic-bezier(0.23, 1, 0.32, 1);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      border-color: ${(props) => props.theme.secondary};
      color: ${(props) => props.theme.secondary};
    }
  }

  &:active {
    transform: scale(0.97);
  }
`;

const ResultsSection = styled.div`
  max-width: 680px;
  margin: 0 auto;

  .results-count {
    font-size: 0.9rem;
    color: ${(props) => props.theme.primaryColor.color400};
    margin: 0 0 16px;
  }

  .empty-state {
    text-align: center;
    padding: 32px 16px;
    color: ${(props) => props.theme.primaryColor.color400};

    a {
      color: ${(props) => props.theme.secondary};
      font-weight: 500;
      text-decoration: none;
    }
  }
`;

const POPULAR_QUERIES = [
  "Ulthera",
  "Ultraformer",
  "BBL",
  "Fotona",
  "Volnewmer",
  "Hydrafacial",
  "Emsculpt",
  "Губы",
];

function getInitialQuery(location) {
  const search =
    location?.search ||
    (typeof window !== "undefined" ? window.location.search : "");
  if (!search) return "";
  try {
    return new URLSearchParams(search).get("q") || "";
  } catch {
    return "";
  }
}

function SearchPage({ data, location }) {
  const { index, store } = data.localSearchPages;
  const [searchQuery, setSearchQuery] = useState(() =>
    getInitialQuery(location)
  );

  useEffect(() => {
    const q = getInitialQuery(location);
    if (q && q !== searchQuery) {
      setSearchQuery(q);
    }
  }, [location?.search]);

  const updateQuery = (next) => {
    setSearchQuery(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next.trim()) {
        url.searchParams.set("q", next.trim());
      } else {
        url.searchParams.delete("q");
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  const results = useFlexSearch(searchQuery.trim(), index, store);
  const trimmed = searchQuery.trim();

  return (
    <Layout>
      <SectionMain>
        <Container>
          <NavigationBack to="/" title="Главной странице" />
          <HeaderService title="Поиск по услугам клиники" />

          <SearchBoxWrap
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <FaSearch className="search-icon" aria-hidden="true" />
            <input
              type="search"
              name="q"
              value={searchQuery}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Например: SMAS-лифтинг, Fotona, BBL, биоревитализация"
              aria-label="Поиск процедур OGC clinic"
              autoComplete="off"
            />
            {searchQuery && (
              <button type="button" onClick={() => updateQuery("")}>
                Очистить
              </button>
            )}
          </SearchBoxWrap>

          {!trimmed && (
            <SuggestionsWrap aria-label="Популярные запросы">
              {POPULAR_QUERIES.map((q) => (
                <SuggestionChip
                  key={q}
                  type="button"
                  onClick={() => updateQuery(q)}
                >
                  {q}
                </SuggestionChip>
              ))}
            </SuggestionsWrap>
          )}

          <ResultsSection>
            {trimmed && results.length > 0 && (
              <>
                <p className="results-count">
                  Найдено процедур по запросу «{trimmed}»: {results.length}
                </p>
                <SearchServiceList services={results} />
              </>
            )}

            {trimmed && results.length === 0 && (
              <div className="empty-state">
                <p>
                  По запросу «{trimmed}» ничего не найдено. Посмотрите{" "}
                  <Link to="/services/">полный каталог услуг</Link> или{" "}
                  <Link to="/price/">прайс-лист клиники</Link>.
                </p>
              </div>
            )}
          </ResultsSection>
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default SearchPage;

export const query = graphql`
  query SearchPageQuery {
    localSearchPages {
      index
      store
    }
    site {
      siteMetadata {
        url
      }
    }
  }
`;

export const Head = ({ location, data }) => {
  const siteUrl = (
    data?.site?.siteMetadata?.url || "https://www.ogcclinic.ru"
  ).replace(/\/$/, "");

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
        name: "Поиск по услугам",
        item: `${siteUrl}/search/`,
      },
    ],
  };

  return (
    <Seo
      title="Поиск по услугам клиники"
      description="Быстрый поиск аппаратных, лазерных, инъекционных и эстетических процедур в Клинике доктора Горчаковой — OGC clinic в Казани. Найдите нужную методику онлайн."
      pathname={location.pathname}
      breadCrumbSchema={breadCrumbSchema}
    >
      <meta name="robots" content="noindex, follow" />
    </Seo>
  );
};
