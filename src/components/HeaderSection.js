import React from "react";
import styled from "styled-components";
import { HeaderSectionStyled } from "./Styled/HeaderStyled";

const DescrTooltip = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2.75rem;

  span {
    max-width: 48rem;
    font-size: 0.96875rem;
    line-height: 1.5;
    color: ${(props) => props.theme.primaryColor.color400};
    text-align: center;
    text-wrap: balance;
  }
`;

function HeaderSection({ title, descr, as = "h2", id }) {
  return (
    <React.Fragment>
      <HeaderSectionStyled as={as} id={id} $hasDescr={Boolean(descr)}>
        {title}
      </HeaderSectionStyled>
      {descr && (
        <DescrTooltip>
          <span>{descr}</span>
        </DescrTooltip>
      )}
    </React.Fragment>
  );
}

export default HeaderSection;
