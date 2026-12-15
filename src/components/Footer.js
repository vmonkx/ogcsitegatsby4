import React from "react";
import { Link } from "gatsby";
import {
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
} from "./Styled/FooterStyled";
import ProDoctorovBadge from "./ProDoctorovBadge";
import logo from "../images/logonew_footer.svg";

function Footer() {
  return (
    <FooterStyled>
      <FooterWrap>
        <FooterTop>
          <FooterContactsWrap>
            <FooterPhone href="tel:+78432060707">+7 (843) 206-07-07</FooterPhone>
            <FooterMetaLine>г. Казань, ул. Николая Ершова, 57г</FooterMetaLine>
            <FooterMetaLine>Пн–Сб 09:00–21:00 · Вс 09:00–19:00</FooterMetaLine>
          </FooterContactsWrap>

          <FooterImageWrap>
            <Link to="/" aria-label="OGC clinic — на главную">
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

        <FooterBottom>
          <FooterLinks aria-label="Юридическая информация и контакты">
            <Link to="/docs/info/">Сведения о медорганизации</Link>
            <Link to="/docs/privacy/">Политика конфиденциальности</Link>
            <Link to="/contacts/">Контакты</Link>
          </FooterLinks>

          <FooterDisclaimer>
            ИМЕЮТСЯ ПРОТИВОПОКАЗАНИЯ, НЕОБХОДИМА КОНСУЛЬТАЦИЯ СПЕЦИАЛИСТА.
            ИНФОРМАЦИЯ НА САЙТЕ НОСИТ ОЗНАКОМИТЕЛЬНЫЙ ХАРАКТЕР И НЕ ЯВЛЯЕТСЯ
            ПУБЛИЧНОЙ ОФЕРТОЙ.
          </FooterDisclaimer>

          <FooterLegal>
            © {new Date().getFullYear()} Клиника доктора Горчаковой · ООО
            «Здоровье красоты» (ИНН 1660201210, ОГРН 1141690030393)
          </FooterLegal>
        </FooterBottom>
      </FooterWrap>
    </FooterStyled>
  );
}

export default Footer;
