import React from "react";
import Container from "../components/Container";
import HeaderService from "../components/HeaderService";
import Layout from "../components/Layout";
import ReviewLinks from "../components/ReviewLinks";

import { SectionMain } from "../components/Styled/Section";
import Seo from "../components/Seo";

function ReviewsPage() {
  return (
    <Layout>
      <SectionMain>
        <Container>
          <HeaderService title="Напишите нам отзыв" />

          <ReviewLinks />
        </Container>
      </SectionMain>
    </Layout>
  );
}

export default ReviewsPage;

export const Head = ({ location }) => (
  <Seo
    title="Отзывы пациентов о клинике в Казани"
    description="Реальные отзывы пациентов о Клинике доктора Горчаковой (OGC clinic) в Казани на Яндекс Картах, 2ГИС, ПроДокторов и Flamp. Поделитесь впечатлениями о визите."
    pathname={location.pathname}
  />
);
