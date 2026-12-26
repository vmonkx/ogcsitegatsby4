import test from "node:test";
import assert from "node:assert/strict";
import {
  cleanMetaText,
  formatSeoTitle,
  buildMetaDescription,
} from "./seoHelpers.js";

test("cleanMetaText strips HTML, markdown, and newlines without breaking decimals", () => {
  assert.equal(
    cleanMetaText("Врач косметолог \nклиники OGC clinic. Глубина 1,5 мм,результат."),
    "Врач косметолог клиники OGC clinic. Глубина 1,5 мм, результат."
  );
  assert.equal(
    cleanMetaText("<p><strong>Ultraformer MPT</strong> — аппарат (лифтинг),современная методика.</p>"),
    "Ultraformer MPT — аппарат (лифтинг), современная методика."
  );
});

test("formatSeoTitle keeps all titles strictly under 70 chars and avoids duplicate brand", () => {
  const cases = [
    ["Сведения о медицинской организации", "Сведения о медицинской организации — OGC clinic"],
    ["Фотоомоложение лица BBL - Forever Young (фотошоп для кожи)", "Фотоомоложение лица BBL - Forever Young (фотошоп для кожи)"],
    ["Ультраувлажнение кожи - мезотерапия Dermadrop TDA", "Ультраувлажнение кожи - мезотерапия Dermadrop TDA — OGC clinic"],
    ["Clarity II: Быстрая и комфортная лазерная эпиляция", "Clarity II: Быстрая и комфортная лазерная эпиляция — OGC clinic"],
    ["Фотодинамическая терапия HELEO4 - Клиника доктора Горчаковой - OGC Clinic", "Фотодинамическая терапия HELEO4 — OGC clinic"],
    ["SMAS лифтинг Ultraformer MPT - Клиника доктора Горчаковой - OGC clinic", "SMAS лифтинг Ultraformer MPT — OGC clinic"],
  ];

  for (const [input, expected] of cases) {
    const out = formatSeoTitle(input);
    assert.equal(out, expected);
    assert.ok(out.length < 70, `Expected < 70 chars for ${out} (${out.length})`);
  }

  const veryLong = formatSeoTitle(
    "Ольга Александровна Горчакова и Гульнара Фаритовна Муратбаева приняли участие в тренерском совете Merz Aesthetics 2026"
  );
  assert.ok(veryLong.length <= 68);
  assert.ok(veryLong.endsWith("…"));
});

test("buildMetaDescription expands short descriptions and trims long ones cleanly", () => {
  const expanded = buildMetaDescription({
    primary: "SMAS лифтинг Ultraformer MPT в Казани",
    extras: [
      "<p><strong>Ultraformer MPT</strong> — южнокорейский аппарат четвёртого поколения от компании Classys для ультразвукового SMAS-лифтинга лица и тела без разрезов.</p>",
    ],
  });
  assert.ok(expanded.length >= 135 && expanded.length <= 160, `Got len ${expanded.length}: ${expanded}`);

  const longWithNewline = buildMetaDescription({
    primary:
      "Хабибуллина Чулпан Раисовна — Врач косметолог, дерматовенеролог \nклиники OGC clinic. Сертифицированный тренер компании Маруго по инъекционным методикам в эстетической медицине.",
  });
  assert.ok(!/[\r\n]/.test(longWithNewline));
  assert.ok(longWithNewline.length <= 160);
  assert.ok(!/\sв…$/.test(longWithNewline), `Should not end on dangling preposition: ${longWithNewline}`);
});
