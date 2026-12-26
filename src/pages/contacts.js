import React from "react";

import Layout from "../components/Layout";
import ContactMap from "../components/ContactMap";
import ContactsInfo from "../components/ContactsInfo";
import { SectionMain } from "../components/Styled/Section";
import HeaderService from "../components/HeaderService";
import Seo from "../components/Seo";

function Contacts() {
  return (
    <Layout>
      <SectionMain>
        <HeaderService title="Контакты" />
        <ContactsInfo />
        <ContactMap />
      </SectionMain>
    </Layout>
  );
}

export default Contacts;

export const Head = ({ location }) => (
  <Seo
    title="Контакты и схема проезда в Казани"
    description="Контакты OGC clinic (Клиники доктора Горчаковой) в Казани: ул. Николая Ершова, д. 57г, тел. +7 (843) 206-07-07, режим работы без выходных, карта и запись."
    pathname={location.pathname}
  />
);
