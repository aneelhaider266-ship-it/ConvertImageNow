import assert from "node:assert/strict";
import test from "node:test";

import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  breadcrumbSchema,
  faqPageSchema,
  toolEntityLinks,
} from "../lib/schema";

test("entity ids are stable absolute urls", () => {
  assert.equal(WEBSITE_ID, "https://convertimagenow.com/#website");
  assert.equal(ORGANIZATION_ID, "https://convertimagenow.com/#organization");
});

test("faq schema mirrors the supplied questions and answers", () => {
  const schema = faqPageSchema(
    [{ q: "Is it free?", a: "Yes." }],
    "https://convertimagenow.com/converter",
  );
  assert.equal(schema["@type"], "FAQPage");
  assert.equal(schema["@id"], "https://convertimagenow.com/converter#faq");
  assert.deepEqual(schema.isPartOf, { "@id": WEBSITE_ID });
  assert.equal(schema.mainEntity[0].name, "Is it free?");
  assert.equal(schema.mainEntity[0].acceptedAnswer.text, "Yes.");
});

test("breadcrumb schema positions items from 1", () => {
  const schema = breadcrumbSchema([
    { name: "Home", url: "https://convertimagenow.com/" },
    { name: "Tools", url: "https://convertimagenow.com/tools" },
  ]);
  assert.deepEqual(
    schema.itemListElement.map((item) => item.position),
    [1, 2],
  );
});

test("tool entity links point at the website and organization", () => {
  const links = toolEntityLinks("https://convertimagenow.com/online-metronome");
  assert.equal(links["@id"], "https://convertimagenow.com/online-metronome#tool");
  assert.deepEqual(links.isPartOf, { "@id": WEBSITE_ID });
  assert.deepEqual(links.publisher, { "@id": ORGANIZATION_ID });
});
