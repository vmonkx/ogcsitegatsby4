import { Link } from "gatsby"
import React from "react"
import styled from "styled-components"
import Container from "./Container"

const PagintionStyled = styled.nav`
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: center;
  flex-wrap: wrap;

  & > * {
    padding: 1rem;
    text-decoration: none;

    margin: 0;
    &[aria-current],
    &.current {
      color: ${(props) => props.theme.secondary};
    }
    &[aria-disabled="true"] {
      pointer-events: none;
      color: ${(props) => props.theme.primaryColor.color100};
    }
  }
`;

function Pagination({ pageSize, totalCount, currentPage, skip, base }) {
  const totalPages = Math.ceil(totalCount / pageSize);
  const normalizedBase = base.replace(/\/$/, "");
  const pageUrl = (page) =>
    page <= 1 ? `${normalizedBase}/` : `${normalizedBase}/${page}/`;

  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;

  const hasPrevPage = prevPage >= 1;
  const hasNextPage = nextPage <= totalPages;

  return (
    <Container>
      <PagintionStyled aria-label="Пагинация блога">
        {hasPrevPage ? (
          <Link to={pageUrl(prevPage)} rel="prev">
            &#8592; Назад
          </Link>
        ) : (
          <span aria-disabled="true">&#8592; Назад</span>
        )}
        {Array.from({ length: totalPages }).map((_, i) => {
          const pageNum = i + 1;
          const isCurrent = currentPage === pageNum;
          return (
            <Link
              className={isCurrent ? "current" : ""}
              aria-current={isCurrent ? "page" : undefined}
              to={pageUrl(pageNum)}
              key={pageNum}
            >
              {pageNum}
            </Link>
          );
        })}
        {hasNextPage ? (
          <Link to={pageUrl(nextPage)} rel="next">
            Вперед &#8594;
          </Link>
        ) : (
          <span aria-disabled="true">Вперед &#8594;</span>
        )}
      </PagintionStyled>
    </Container>
  );
}

export default Pagination
