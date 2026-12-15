import React from "react";
import { Link } from "gatsby";
import styled from "styled-components";
import Container from "./Container";
import { ButtonPrimary } from "./Styled/Button";
import { FaVk } from "@react-icons/all-files/fa/FaVk";
import { FaTelegram } from "@react-icons/all-files/fa/FaTelegram";
import { FaYoutube } from "@react-icons/all-files/fa/FaYoutube";
import { FaFacebookSquare } from "@react-icons/all-files/fa/FaFacebookSquare";
import { useModalWindow } from "../contexts/ModalProvider";

const ContactsWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0 auto;
  padding: 16px 0 24px;

  @media ${(props) => props.theme.media.medium} {
    width: 100%;
    max-width: 380px;
    position: absolute;
    z-index: 2;
    top: 28px;
    left: 0;
    padding: 28px 30px;
    background-color: #fff;
    box-shadow: 0 8px 28px rgba(17, 17, 34, 0.1);
    border-radius: 24px;
  }
`;

const ContactTerm = styled.h2`
  color: ${(props) => props.theme.primaryColor.color400};
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  line-height: 1.25;
  letter-spacing: 0.01em;
  background-image: linear-gradient(
    20deg,
    rgba(205, 2, 107, 1) 0%,
    rgba(249, 81, 110, 1) 100%
  );
  -webkit-text-fill-color: transparent;
  text-fill-color: transparent;
  -webkit-background-clip: text;
  background-clip: text;
`;

const ContactsContainer = styled.div`
  position: relative;
`;

const ContactDefinition = styled.p`
  margin: 4px 0 0;
  font-size: 0.95rem;
  line-height: 1.4;
  color: ${(props) => props.theme.primaryColor.color500};

  a {
    color: ${(props) => props.theme.primaryColor.color400};
    font-size: 0.95rem;
    text-decoration: none;
    font-weight: 600;

    &:hover {
      color: ${(props) => props.theme.secondary};
    }
  }

  .contact-email {
    display: block;
    margin-top: 2px;
    font-weight: 500;
    font-size: 0.9rem;
  }

  .social-row {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-top: 4px;
  }

  .social-link {
    display: inline-flex;
    font-size: 30px;
    line-height: 1;
    padding: 0;
    color: ${(props) => props.theme.primaryColor.color400};
    transition: color 0.2s ease;

    &:hover {
      color: ${(props) => props.theme.secondary};
    }
  }
`;

const CardFooter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
`;

const OrgMetaLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  color: ${(props) => props.theme.primaryColor.color400};
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.35;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 160ms ease, opacity 120ms ease;

  .chevron {
    display: inline-block;
    font-size: 1.15rem;
    line-height: 1;
    transform: translateY(-0.5px);
    transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: ${(props) => props.theme.secondary};
    }

    &:hover .chevron {
      transform: translate(2px, -0.5px);
    }
  }

  &:active {
    opacity: 0.65;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.secondary};
    outline-offset: 3px;
    border-radius: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover .chevron {
      transform: translateY(-0.5px);
    }
  }
`;

function ContactsInfo() {
  const { toggle } = useModalWindow();
  return (
    <Container>
      <ContactsContainer>
        <ContactsWrap>
          <div className="contacts__data">
            <ContactTerm>Адрес:</ContactTerm>
            <ContactDefinition>
              г. Казань, ул. Николая Ершова, 57г
            </ContactDefinition>
          </div>
          <div className="contacts__data">
            <ContactTerm>Режим работы:</ContactTerm>
            <ContactDefinition>
              Пн–Сб: 09:00–21:00, Вс: 09:00–19:00
            </ContactDefinition>
          </div>
          <div className="contacts__data">
            <ContactTerm>Связь и запись:</ContactTerm>
            <ContactDefinition>
              <a
                className="contacts__link contacts__link--phone from-right"
                href="tel:+78432060707"
                aria-label="Телефон"
              >
                +7 (843) 206-07-07
              </a>
              <a
                className="contact-email"
                href="mailto:info@gorchakova-clinic.ru"
                aria-label="Электронная почта клиники"
              >
                info@gorchakova-clinic.ru
              </a>
            </ContactDefinition>
          </div>
          <div className="contacts__data">
            <ContactTerm>Соцсети:</ContactTerm>
            <ContactDefinition>
              <span className="social-row">
                <a
                  className="social-link"
                  aria-label="Телеграм"
                  href="https://t.me/ogcclinic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTelegram aria-hidden="true" />
                </a>
                <a
                  className="social-link"
                  href="https://vk.com/ogcclinic"
                  target="_blank"
                  aria-label="Вконтакте"
                  rel="noopener noreferrer"
                >
                  <FaVk aria-hidden="true" />
                </a>
                <a
                  className="social-link"
                  href="https://facebook.com/ogcclinic"
                  target="_blank"
                  aria-label="Фейсбук"
                  rel="noopener noreferrer"
                >
                  <FaFacebookSquare aria-hidden="true" />
                </a>
                <a
                  className="social-link"
                  href="https://youtube.com/channel/UCImB6JGxRVEkkBW1WhzOVUw"
                  target="_blank"
                  aria-label="Ютуб канал"
                  rel="noopener noreferrer"
                >
                  <FaYoutube aria-hidden="true" />
                </a>
              </span>
            </ContactDefinition>
          </div>
          <CardFooter>
            <ButtonPrimary onClick={toggle}>Записаться</ButtonPrimary>
            <OrgMetaLink to="/docs/info/">
              <span>Сведения о медорганизации</span>
              <span className="chevron" aria-hidden="true">
                ›
              </span>
            </OrgMetaLink>
          </CardFooter>
        </ContactsWrap>
      </ContactsContainer>
    </Container>
  );
}

export default ContactsInfo;
