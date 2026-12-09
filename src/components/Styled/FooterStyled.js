import styled from "styled-components";

const FooterStyled = styled.footer`
  background: ${(props) => props.theme.primaryColor.color600};
  border-top: 1px solid rgba(216, 212, 223, 0.14);
  padding: 40px 0 36px;
  margin-top: auto;
`;

const FooterWrap = styled.div`
  max-width: ${(props) => props.theme.maxWidth};
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;
  min-height: 100%;
  display: flex;
  flex-direction: column;

  @media ${(props) => props.theme.media.extraLarge} {
    max-width: 976px;
    padding: 0;
  }

  @media ${(props) => props.theme.media.retina} {
    max-width: 1280px;
  }
`;

const FooterTop = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  @media ${(props) => props.theme.media.medium} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    column-gap: 16px;
  }

  @media ${(props) => props.theme.media.large} {
    column-gap: 24px;
  }
`;

const FooterDivider = styled.div`
  width: 100%;
  height: 1px;
  margin: 24px 0 18px;
  background: linear-gradient(
    90deg,
    rgba(216, 212, 223, 0.04) 0%,
    rgba(216, 212, 223, 0.2) 50%,
    rgba(216, 212, 223, 0.04) 100%
  );
`;

const FooterRow = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const FooterImageWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  @media ${(props) => props.theme.media.medium} {
    grid-column: 2;
    justify-self: center;
  }
`;

const FooterBadgeWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 100%;

  @media ${(props) => props.theme.media.medium} {
    grid-column: 3;
    justify-self: end;
  }
`;

const FooterLogo = styled.img`
  margin: 0;
  display: block;
  height: auto;
`;

const FooterText = styled.p`
  color: ${(props) => props.theme.primaryColor.color100};
  text-align: center;
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.55;
  opacity: 0.88;
`;

export {
  FooterStyled,
  FooterWrap,
  FooterTop,
  FooterDivider,
  FooterRow,
  FooterImageWrap,
  FooterBadgeWrap,
  FooterLogo,
  FooterText,
};
