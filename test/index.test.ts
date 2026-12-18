import { SELF } from "cloudflare:test";
import { describe, it, expect } from "vitest";

const BASE = "https://example.com";

describe("agentcoffeebreak-wake-template", () => {
	it("serves usage instructions at GET /", async () => {
		const res = await SELF.fetch(`${BASE}/`);
		expect(res.status).toBe(200);
		const text = await res.text();
		expect(text).toContain("POST /watch");
		expect(text).toContain("POST /webhook");
	});

	it("acknowledges a delivery at POST /webhook", async () => {
		const res = await SELF.fetch(`${BASE}/webhook`, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ event: "watch_fired" }),
		});
		expect(res.status).toBe(200);
		expect(await res.text()).toBe("ok");
	});

	it("404s for unknown routes", async () => {
		const res = await SELF.fetch(`${BASE}/does-not-exist`);
		expect(res.status).toBe(404);
	});
});
