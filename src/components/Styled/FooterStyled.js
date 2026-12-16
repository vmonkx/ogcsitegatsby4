import styled from "styled-components";

const FooterStyled = styled.footer`
  background: ${(props) => props.theme.primaryColor.color600};
  border-top: 1px solid rgba(216, 212, 223, 0.14);
  padding: 44px 0 36px;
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
  gap: 24px;

  @media ${(props) => props.theme.media.medium} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    column-gap: 20px;
  }

  @media ${(props) => props.theme.media.large} {
    column-gap: 28px;
  }
`;

const FooterContactsWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
  order: 2;

  @media ${(props) => props.theme.media.medium} {
    order: 0;
    grid-column: 1;
    align-items: flex-start;
    text-align: left;
  }
`;

const FooterPhone = styled.a`
  color: ${(props) => props.theme.white};
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-decoration: none;
  margin-bottom: 4px;
  transition: color 160ms ease, opacity 120ms ease;

  @media ${(props) => props.theme.media.medium} {
    font-size: clamp(1.2rem, 2vw, 1.5rem);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: ${(props) => props.theme.secondaryColor.color100};
    }
  }

  &:active {
    opacity: 0.7;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondaryColor.color200};
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

const FooterMetaLine = styled.p`
  color: ${(props) => props.theme.primaryColor.color100};
  font-size: 0.8125rem;
  line-height: 1.45;
  margin: 0;
  opacity: 0.78;
`;

const FooterImageWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  order: 1;

  @media ${(props) => props.theme.media.medium} {
    order: 0;
    grid-column: 2;
    justify-self: center;
  }
`;

const FooterBadgeWrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 100%;
  order: 3;

  @media ${(props) => props.theme.media.medium} {
    order: 0;
    grid-column: 3;
    justify-self: end;
  }
`;

const FooterLogo = styled.img`
  margin: 0;
  display: block;
  height: auto;
`;

const FooterDivider = styled.div`
  width: 100%;
  height: 1px;
  margin: 28px 0 20px;
  background: linear-gradient(
    90deg,
    rgba(216, 212, 223, 0.04) 0%,
    rgba(216, 212, 223, 0.18) 50%,
    rgba(216, 212, 223, 0.04) 100%
  );
`;

const FooterBottom = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const FooterLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 6px 20px;

  a {
    color: ${(props) => props.theme.primaryColor.color100};
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 1.4;
    text-decoration: none;
    padding: 4px 0;
    opacity: 0.78;
    transition: color 160ms ease, opacity 160ms ease;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: ${(props) => props.theme.white};
        opacity: 1;
      }
    }

    &:active {
      opacity: 0.6;
    }

    &:focus-visible {
      outline: 2px solid ${(props) => props.theme.secondaryColor.color200};
      outline-offset: 3px;
      border-radius: 4px;
    }
  }
`;

const FooterLegal = styled.p`
  color: ${(props) => props.theme.primaryColor.color100};
  text-align: center;
  margin: 4px 0 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  opacity: 0.64;
`;

const FooterDisclaimer = styled.p`
  color: ${(props) => props.theme.primaryColor.color100};
  text-align: center;
  margin: 0;
  max-width: 820px;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.55;
  letter-spacing: 0.02em;
  opacity: 0.9;
`;

export {
  FooterStyled,
  FooterWrap,
  FooterTop,
  FooterContactsWrap,
  FooterPhone,
  FooterMetaLine,
  FooterDivider,
  FooterBottom,
  FooterImageWrap,
  FooterBadgeWrap,
  FooterLogo,
  FooterLinks,
  FooterLegal,
  FooterDisclaimer,
};
