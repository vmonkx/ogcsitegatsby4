import React from "react";
import styled from "styled-components";
import rehypeRaw from "rehype-raw";
import ReactMarkdown from "react-markdown";
import { GridItemStyled } from "./Styled/GridItemStyled";
import { GridItemHeader } from "./Styled/GridItemHeader";
import { GridItemTextStyled } from "./Styled/GridItemTextStyled";

const TableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 24px 0;
`;

const markdownComponents = {
  table: ({ node, ...props }) => (
    <TableScroll>
      <table {...props} />
    </TableScroll>
  ),
};

function GridItemContent(props) {
  const { index, subtitle, text, horizontal } = props;

  return (
    <GridItemStyled
      className={`padding-4 ${index % 2 !== 0 && "order-1"} ${
        horizontal && "grid-item-horizontal span-col-12 "
      }`}
    >
      <GridItemHeader
        className={horizontal && `${"content-column alter-color"}`}
      >
        <h2>{subtitle}</h2>
      </GridItemHeader>
      <GridItemTextStyled
        className={horizontal && `${"content-column content-offset"}`}
      >
        <ReactMarkdown
          components={markdownComponents}
          rehypePlugins={[rehypeRaw]}
        >
          {text}
        </ReactMarkdown>
      </GridItemTextStyled>
    </GridItemStyled>
  );
}

export default GridItemContent;
