import React from "react";
import { Link } from "gatsby";
import styled, { keyframes } from "styled-components";
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image";
import Container from "./Container";
import { SectionMain } from "./Styled/Section";
import MarkdownArticle from "./MarkdownArticle";
import Video from "./Video";
import NavigationBack from "./NavigationBack";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 30px;
  padding: 70px 30px;
  background-color: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02), 0 4px 16px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.04);
  position: relative;

  > * {
    opacity: 0;
    animation: ${fadeUp} 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  > *:nth-child(1) { animation-delay: 0ms; }
  > *:nth-child(2) { animation-delay: 60ms; }
  > *:nth-child(3) { animation-delay: 120ms; }
  > *:nth-child(4) { animation-delay: 180ms; }
  > *:nth-child(5) { animation-delay: 240ms; }
  > *:nth-child(6) { animation-delay: 300ms; }
`;

const BannerWrapper = styled.div`
  width: 100%;
  border-radius: 30px;
  overflow: hidden;
  margin-bottom: 2rem;
  position: relative;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
  -webkit-mask-image: -webkit-radial-gradient(white, black);
  background-color: #f8f9fa;

  ${(props) =>
    props.$isPortrait
      ? `
    height: 480px;
    display: flex;
    align-items: center;
    justify-content: center;

    @media ${props.theme.media?.small || "screen and (min-width: 590px)"} {
      height: 540px;
    }

    @media ${props.theme.media?.medium || "screen and (min-width: 767px)"} {
      height: 600px;
    }

    @media ${props.theme.media?.large || "screen and (min-width: 960px)"} {
      height: 650px;
    }
  `
      : `
    height: auto;
  `}
`;

const BlurredBackground = styled.div`
  position: absolute;
  inset: -30px;
  background-image: url(${(props) => props.$src});
  background-size: cover;
  background-position: center;
  filter: blur(28px) brightness(0.85) saturate(1.15);
  opacity: 0.7;
  transform: scale(1.15);
  pointer-events: none;
  z-index: 1;
`;

const MainImageWrapper = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  height: ${(props) => (props.$isPortrait ? "100%" : "auto")};
  display: flex;
  align-items: center;
  justify-content: center;

  ${(props) =>
    props.$isPortrait
      ? `
    padding: 16px;
    .gatsby-image-wrapper {
      height: 100% !important;
      max-height: 100%;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22), 0 2px 10px rgba(0, 0, 0, 0.1);
    }
  `
      : `
    .gatsby-image-wrapper {
      width: 100%;
      height: auto;
      display: block;
    }
  `}
`;

const HeaderArticle = styled.h1`
  font-size: 2.1rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-align: center;
  ${(props) => props.theme.primaryTextGradient};
  margin: 0;
  margin-bottom: 15px;
  @media ${(props) => props.theme.media.medium} {
    font-size: 3rem;
  }
`;

const DescrArticle = styled.p`
  font-size: 0.9rem;
  color: ${(props) => props.theme.secondary};
  text-align: center;
  ${(props) => props.theme.secondaryTextGradient};
  margin: 0;
  @media ${(props) => props.theme.media.medium} {
    font-size: 1.2rem;
  }
`;

const BylineBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  margin: 2rem 0 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(114, 108, 134, 0.12);

  @media ${(props) => props.theme.media.medium} {
    flex-direction: row;
    align-items: center;
    margin: 2.25rem 0 2.25rem;
  }
`;

const MetaDatesCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;

  @media ${(props) => props.theme.media.medium} {
    align-items: flex-end;
    text-align: right;
  }

  .date-primary {
    font-size: 0.9rem;
    font-weight: 500;
    line-height: 1.35;
    color: ${(props) => props.theme.primaryColor.color400};
  }

  .date-updated {
    font-size: 0.78rem;
    font-weight: 400;
    line-height: 1.35;
    color: ${(props) => props.theme.primaryColor.color300};
  }
`;

const AuthorLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 1.1rem;
  text-decoration: none;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
  transition: opacity 140ms ease;

  @media (hover: hover) and (pointer: fine) {
    &:hover .author-name {
      color: ${(props) => props.theme.secondary};
    }
  }

  &:active {
    opacity: 0.75;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondary};
    outline-offset: 4px;
    border-radius: 12px;
  }
`;

const AuthorWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1.1rem;
  min-width: 0;

  .author-image {
    width: 56px;
    height: 56px;
    flex-shrink: 0;

    .gatsby-image-wrapper {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      -webkit-mask-image: -webkit-radial-gradient(white, black);
    }
  }

  .author-title {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;

    .author-name {
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1.25;
      margin: 0;
      color: ${(props) => props.theme.primaryColor.color600};
      transition: color 160ms ease;
    }

    .author-spec {
      font-size: 0.9rem;
      line-height: 1.35;
      color: ${(props) => props.theme.secondary};
      margin: 0;
    }

    @media ${(props) => props.theme.media.medium} {
      .author-name {
        font-size: 1.15rem;
      }

      .author-spec {
        font-size: 0.95rem;
      }
    }
  }
`;

const RU_MONTHS = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

function formatRuDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getUTCDate()} ${RU_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function ArticleBlog({ article }) {
  const imageData = getImage(article.image?.localFile);
  const isPortrait = imageData ? imageData.height > imageData.width : false;
  const bgUrl = getSrc(article.image?.localFile) || article.image?.url;
  const publishedLabel = formatRuDate(article.publishedAt);
  const updatedLabel = formatRuDate(article.updatedAt);
  const showUpdated =
    updatedLabel && publishedLabel && updatedLabel !== publishedLabel;
  const authorSlug = article.personal?.slug;
  const authorAvatar = getImage(article.personal?.miniature?.localFile);

  const authorInner = (
    <>
      {authorAvatar && (
        <div className="author-image">
          <GatsbyImage
            image={authorAvatar}
            alt={`Автор статьи ${article.personal.name}`}
          />
        </div>
      )}
      <div className="author-title">
        <p className="author-name">{article.personal.name}</p>
        <p className="author-spec">{article.personal.specialty}</p>
      </div>
    </>
  );

  return (
    <SectionMain>
      <Container>
        <NavigationBack to={`/blog/`} title="блог" />
        <Wrapper as="article">
          <HeaderArticle>{article.title}</HeaderArticle>
          <DescrArticle>{article.description}</DescrArticle>
          {(article.personal || publishedLabel) && (
            <BylineBar>
              {article.personal && (
                <AuthorWrapper>
                  {authorSlug ? (
                    <AuthorLink to={`/about/${authorSlug}/`} rel="author">
                      {authorInner}
                    </AuthorLink>
                  ) : (
                    authorInner
                  )}
                </AuthorWrapper>
              )}
              {publishedLabel && (
                <MetaDatesCol>
                  <time className="date-primary" dateTime={article.publishedAt}>
                    {publishedLabel}
                  </time>
                  {showUpdated && (
                    <span className="date-updated">
                      Обновлено{" "}
                      <time dateTime={article.updatedAt}>{updatedLabel}</time>
                    </span>
                  )}
                </MetaDatesCol>
              )}
            </BylineBar>
          )}
          {imageData && (
            <BannerWrapper $isPortrait={isPortrait}>
              {isPortrait && bgUrl && <BlurredBackground $src={bgUrl} />}
              <MainImageWrapper $isPortrait={isPortrait}>
                <GatsbyImage
                  image={imageData}
                  alt={`Статья - "${article.title}"`}
                  imgStyle={{
                    objectFit: isPortrait ? "contain" : "cover",
                  }}
                />
              </MainImageWrapper>
            </BannerWrapper>
          )}

          <MarkdownArticle
            article={article.content.data.childMarkdownRemark.html}
          />
          {article.video && (
            <Video url={article.video.url} title={article.video.title} />
          )}
        </Wrapper>
      </Container>
    </SectionMain>
  );
}

export default ArticleBlog;
