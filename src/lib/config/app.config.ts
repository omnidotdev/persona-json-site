const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "persona-json",
  name: "persona.json",
  tagline: "Non-human identity specification",
  description:
    "A portable JSON schema for AI assistants, bots, brands, mascots, and any entity that presents a digital identity.",
  url: "https://persona.omni.dev",
  github: {
    spec: "https://github.com/omnidotdev/persona-json",
    schema: "https://github.com/omnidotdev/persona-json-schema",
  },
};

export default app;
