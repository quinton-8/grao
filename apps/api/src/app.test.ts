import assert from "node:assert/strict";
import test from "node:test";
import { buildApp } from "./app.js";

test("GET /health returns service health", async () => {
  const app = await buildApp({ logger: false });
  try {
    const response = await app.inject({ method: "GET", url: "/health" });
    assert.equal(response.statusCode, 200);
    const body = response.json();
    assert.equal(body.service, "grao-api");
    assert.equal(body.status, "ok");
  } finally {
    await app.close();
  }
});

test("GET /api/v1/taxonomy/sectors returns starter sectors including agriculture, energy, and office", async () => {
  const app = await buildApp({ logger: false });
  try {
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/taxonomy/sectors",
    });
    assert.equal(response.statusCode, 200);
    const body = response.json();
    const slugs = body.sectors.map((s: { slug: string }) => s.slug);
    assert.ok(slugs.includes("agriculture-farming"));
    assert.ok(slugs.includes("energy-utilities"));
    assert.ok(slugs.includes("office-operations"));
  } finally {
    await app.close();
  }
});

test("GET /api/v1/taxonomy/fields/:slug/related resolves cross-field adjacencies", async () => {
  const app = await buildApp({ logger: false });
  try {
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/taxonomy/fields/irrigation-water/related",
    });
    assert.equal(response.statusCode, 200);
    const body = response.json();
    assert.equal(body.field.slug, "irrigation-water");
    const relatedSlugs = body.related.map(
      (r: { field: { slug: string } }) => r.field.slug,
    );
    assert.ok(relatedSlugs.includes("solar-microgrids"));
    assert.ok(relatedSlugs.includes("crop-farming"));
  } finally {
    await app.close();
  }
});

test("GET /api/v1/search/practitioners expands related fields and validates query parameters", async () => {
  const app = await buildApp({ logger: false });
  try {
    const okRes = await app.inject({
      method: "GET",
      url: "/api/v1/search/practitioners?field=post-harvest-storage&region=Rift%20Valley&radiusKm=100",
    });
    assert.equal(okRes.statusCode, 200);
    const okBody = okRes.json();
    assert.ok(okBody.resolvedFields.includes("post-harvest-storage"));
    assert.ok(okBody.resolvedFields.includes("cold-chain-delivery"));

    const badRes = await app.inject({
      method: "GET",
      url: "/api/v1/search/practitioners?radiusKm=-10",
    });
    assert.equal(badRes.statusCode, 400);
  } finally {
    await app.close();
  }
});

test("POST /api/v1/profiles/validate enforces shared practitioner profile schema", async () => {
  const app = await buildApp({ logger: false });
  try {
    const validRes = await app.inject({
      method: "POST",
      url: "/api/v1/profiles/validate",
      payload: {
        displayName: "Amina Ochieng",
        roleTitle: "Dairy Cooperative Cold-Room Operator",
        bio: "Managing solar-backed milk cooling and daily farmer collection schedules.",
        sectorSlug: "agriculture-farming",
        primaryFieldSlug: "livestock-dairy",
        workplaceEnvironment: "rural_site",
        problemTags: ["milk spoilage", "cold storage"],
        countryCode: "ke",
        regionName: "Nakuru County",
        openToInquiries: true,
      },
    });
    assert.equal(validRes.statusCode, 200);
    assert.equal(validRes.json().profileDraft.countryCode, "KE");

    const invalidRes = await app.inject({
      method: "POST",
      url: "/api/v1/profiles/validate",
      payload: { displayName: "A" },
    });
    assert.equal(invalidRes.statusCode, 400);
  } finally {
    await app.close();
  }
});
