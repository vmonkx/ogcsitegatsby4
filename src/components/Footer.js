import React from "react";
import { Link } from "gatsby";
import {
  FooterStyled,
  FooterWrap,
  FooterTop,
  FooterDivider,
  FooterRow,
  FooterImageWrap,
  FooterBadgeWrap,
  FooterLogo,
  FooterText,
} from "./Styled/FooterStyled";
import ProDoctorovBadge from "./ProDoctorovBadge";
import logo from "../images/logonew_footer.svg";

function Footer() {
  return (
    <FooterStyled>
      <FooterWrap>
        <FooterTop>
          <FooterImageWrap>
            <Link to="/">
              <FooterLogo
                width="130"
                height="47"
                src={logo}
                alt="Клиника доктора Горчаковой"
              />
            </Link>
          </FooterImageWrap>

          <FooterBadgeWrap>
            <ProDoctorovBadge />
          </FooterBadgeWrap>
        </FooterTop>

        <FooterDivider aria-hidden="true" />

        <FooterRow>
          <FooterText>
            О ВОЗМОЖНЫХ ПРОТИВОПОКАЗАНИЯХ НЕОБХОДИМО ПРОКОНСУЛЬТИРОВАТЬСЯ С
            ВРАЧОМ ВСЯ ПРЕДСТАВЛЕННАЯ НА САЙТЕ ИНФОРМАЦИЯ, НОСИТ ИНФОРМАЦИОННЫЙ
            ХАРАКТЕР И НЕ ЯВЛЯЕТСЯ ПУБЛИЧНОЙ ОФЕРТОЙ.
          </FooterText>
          <FooterText>
            © {new Date().getFullYear()} Клиника доктора Горчаковой. All Rights
            Reserved
          </FooterText>
        </FooterRow>
      </FooterWrap>
    </FooterStyled>
  );
}

export default Footer;
