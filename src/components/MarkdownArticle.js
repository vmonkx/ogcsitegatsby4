import React from "react";
import ReactMarkdown from "react-markdown";
import styled from "styled-components";
import quote from "../images/quoteBright.svg";
import rehypeRaw from "rehype-raw";
import Video from "./Video";

const WrapperArticle = styled.article`
  margin-top: 30px;

  blockquote {
    position: relative;
    display: inline-block;
    padding-top: 60px;
    margin: 0;
    font-weight: 600;
    padding-bottom: 20px;
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100px;
      height: 100px;
      background-image: url(${(props) => props.$quote});
      background-size: contain;
      background-position: left;
      background-repeat: no-repeat;
    }

    p {
      display: inline;
    }

    @media screen and (min-width: 768px) {
      padding-top: 20px;
      padding-left: 110px;
      padding-bottom: 20px;
    }
  }

  p {
    a {
      position: relative;
      user-select: none;
      cursor: pointer;
      color: ${(props) => props.theme.primaryColor.color400};
      margin: 0;
      font-size: 1rem;
      text-decoration: none;
      font-weight: 600;
      &:hover {
        transition-delay: 0.6s;
        background-image: linear-gradient(
          0deg,
          rgba(249, 81, 110, 1) 0%,
          rgba(205, 2, 107, 1) 100%
        );
        transition: all 0.4s cubic-bezier(0, 0, 0.23, 1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-position: 0%;
        background-size: 340% 100%;
      }
    }
  }

  h2 {
    text-align: center;
    color: ${(props) => props.theme.secondary};
    ${(props) => props.theme.secondaryTextGradient};
  }

  .eyebrow, span.eyebrow {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${props => props.theme.secondary || "#CD026B"};
    margin-bottom: 6px;
  }

  .badge, mark {
    display: inline-block;
    padding: 2px 9px;
    background: linear-gradient(135deg, rgba(249, 81, 110, 0.12) 0%, rgba(205, 2, 107, 0.08) 100%);
    color: #CD026B;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.9em;
    letter-spacing: -0.01em;
  }

  h3 {
    color: ${(props) => props.theme.secondary};
    ${(props) => props.theme.secondaryTextGradient};
  }

  ul {
    margin: 20px 0;
    padding-left: 0;
    list-style: none;

    li {
      position: relative;
      padding: 16px 14px 16px 2.6rem;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      line-height: 1.6;
      color: #4A4853;
      border-radius: 12px;
      transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1), background-color 220ms ease, box-shadow 220ms ease;

      &::before {
        content: "✓";
        position: absolute;
        top: 1.15rem;
        left: 0.4rem;
        width: 22px;
        height: 22px;
        border-radius: 7px;
        background: linear-gradient(135deg, rgba(249, 81, 110, 0.18) 0%, rgba(205, 2, 107, 0.12) 100%);
        color: #CD026B;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.75rem;
        font-weight: 800;
        box-shadow: inset 0 0 0 1px rgba(205, 2, 107, 0.15);
        transition: background 220ms ease, color 220ms ease, box-shadow 220ms ease;
      }

      &:first-child {
        padding-top: 8px;
        &::before {
          top: 0.65rem;
        }
      }

      &:last-child {
        border-bottom: none;
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          transform: translateX(4px);
          background-color: rgba(255, 255, 255, 0.65);
          box-shadow: 0 4px 14px rgba(180, 160, 210, 0.08);

          &::before {
            background: linear-gradient(135deg, #F9516E 0%, #CD026B 100%);
            color: #FFFFFF;
            box-shadow: 0 2px 8px rgba(205, 2, 107, 0.28);
          }
        }
      }

      strong {
        display: block;
        font-size: 1.08rem;
        font-weight: 700;
        color: #1F1C27;
        margin-bottom: 4px;
        line-height: 1.4;
      }

      p {
        margin: 0;
        font-size: 0.96rem;
        line-height: 1.55;
        color: #555260;
      }
    }
  }

  ol {
    margin: 28px 0;
    padding-left: 0;
    list-style: none;
    counter-reset: article-ol-counter;

    li {
      position: relative;
      counter-increment: article-ol-counter;
      padding-top: 8px;
      padding-left: 0;
      margin-bottom: 28px;
      background-image: none;
      line-height: 1.65;
      color: #3D3946;

      &:last-child {
        margin-bottom: 0;
      }

      &::before {
        content: counter(article-ol-counter, decimal-leading-zero);
        position: absolute;
        top: -20px;
        left: -8px;
        font-size: 4.2rem;
        font-weight: 800;
        line-height: 1;
        background: linear-gradient(135deg, rgba(249, 81, 110, 0.25) 0%, rgba(205, 2, 107, 0.08) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        pointer-events: none;
        user-select: none;
        font-family: "Inter", -apple-system, sans-serif;
        letter-spacing: -0.04em;
        z-index: 0;

        @media screen and (min-width: 768px) {
          font-size: 4.8rem;
          top: -24px;
          left: -12px;
        }
      }

      p, strong, span {
        position: relative;
        z-index: 1;
      }

      strong {
        color: #1F1C27;
        font-weight: 700;
      }
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9375rem;
    line-height: 1.5;
    font-variant-numeric: tabular-nums;
    color: #3D3946;
  }

  thead th {
    padding: 12px 16px;
    text-align: left;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #6E6A78;
    border-bottom: 1.5px solid rgba(31, 28, 39, 0.14);
    white-space: nowrap;
  }

  tbody td {
    padding: 14px 16px;
    vertical-align: top;
    border-bottom: 1px solid rgba(31, 28, 39, 0.08);
    color: #3D3946;
  }

  tbody td:first-child {
    font-weight: 600;
    color: #1F1C27;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  @media (hover: hover) and (pointer: fine) {
    tbody tr {
      transition: background-color 160ms ease;
    }

    tbody tr:hover {
      background-color: rgba(31, 28, 39, 0.024);
    }
  }
`;

const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 28px 0;
`;

const ImageWrapper = styled.span`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin: 2rem 0 !important;

  img {
    border-radius: 24px;
    width: auto;
    max-width: 100%;
    height: auto;
    max-height: 850px;
    object-fit: contain;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }
`;

const renderers = {
  img: (value) => (
    <ImageWrapper>
      <img src={value.src} alt={value.alt} />
    </ImageWrapper>
  ),
  oembed: (value) => <Video url={value.url} />,
  table: ({ node, ...props }) => (
    <TableScroll>
      <table {...props} />
    </TableScroll>
  ),
};

function MarkdownArticle({ article }) {
  return (
    <WrapperArticle $quote={quote}>
      <ReactMarkdown components={renderers} rehypePlugins={[rehypeRaw]}>
        {article}
      </ReactMarkdown>
    </WrapperArticle>
  );
}

export default MarkdownArticle;
