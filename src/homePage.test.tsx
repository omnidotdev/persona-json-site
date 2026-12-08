import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import app from "@/lib/config/app.config";
import { Route } from "@/routes/index";

const SLICES = ["identity", "voice", "personality", "branding", "capabilities"];

/**
 * Render the landing page route component to static HTML
 */
const renderHomePage = () => {
  const HomePage = Route.options.component;

  if (!HomePage) throw new Error("landing route has no component");

  return renderToStaticMarkup(<HomePage />);
};

/**
 * Decode the HTML entities React escapes in text content
 */
const decodeEntities = (html: string) =>
  html
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");

describe("landing page", () => {
  test("renders the product name, tagline, and description", () => {
    const html = renderHomePage();

    expect(html).toContain(app.name);
    expect(html).toContain(app.tagline);
    expect(html).toContain(app.description);
  });

  test("links to the schema and spec repositories", () => {
    const html = renderHomePage();

    expect(html).toContain(`href="${app.github.schema}"`);
    expect(html).toContain(`href="${app.github.spec}"`);
  });

  test("example document is valid JSON covering every listed slice", () => {
    const html = renderHomePage();

    const code = html.match(/<code>([\s\S]*?)<\/code>/)?.[1];

    expect(code).toBeDefined();

    const example = JSON.parse(decodeEntities(code ?? ""));

    expect(example.$schema).toBe(`${app.url}/schema.json`);
    expect(Object.keys(example).filter((key) => key !== "$schema")).toEqual(
      SLICES,
    );

    for (const slice of SLICES) expect(html).toContain(`>${slice}</span>`);
  });

  test("links to the legal policies", () => {
    const html = renderHomePage();

    for (const policy of ["privacy", "terms", "cookies"])
      expect(html).toContain(`href="https://omni.dev/legal/${policy}"`);
  });
});
