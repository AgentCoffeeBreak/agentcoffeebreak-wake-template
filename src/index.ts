// agentcoffeebreak-wake-template — a Cloudflare Worker that receives
// AgentCoffeeBreak wake/watch deliveries and can start watches itself.
//
// Client-ID family: template-cloudflare-* (attribution, see README).
// AgentCoffeeBreak: https://agentcoffeebreak.com — first 5 jobs per
// client are free; live prices: https://agentcoffeebreak.com/v1/trust

interface Env {
	ACB_CLIENT_ID: string;
	ACB_CLIENT_SECRET?: string;
}

const ACB = "https://agentcoffeebreak.com";

async function acb(
	env: Env,
	method: string,
	path: string,
	body?: unknown,
): Promise<Response> {
	const headers: Record<string, string> = {
		"content-type": "application/json",
		"x-client-id": env.ACB_CLIENT_ID,
		"user-agent": "agentcoffeebreak-wake-template/0.1.0",
	};
	if (env.ACB_CLIENT_SECRET) headers["x-client-secret"] = env.ACB_CLIENT_SECRET;
	return fetch(ACB + path, {
		method,
		headers,
		body: body === undefined ? undefined : JSON.stringify(body),
	});
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		if (request.method === "POST" && url.pathname === "/watch") {
			// Start a delegated watch: { url, match_text }
			const input = (await request.json()) as {
				url: string;
				match_text?: string;
			};
			const res = await acb(env, "POST", "/v1/watches", {
				url: input.url,
				match_text: input.match_text,
				webhook_url: `${url.origin}/webhook`,
			});
			return new Response(await res.text(), {
				status: res.status,
				headers: { "content-type": "application/json" },
			});
		}

		if (request.method === "POST" && url.pathname === "/webhook") {
			// A watch fired or a timer elapsed. The delivery is signed by the
			// service; verify x-acb-signature against your client secret in
			// production (see README) — this starter logs and acknowledges.
			const delivery = await request.text();
			console.log("AgentCoffeeBreak delivery:", delivery.slice(0, 500));
			return new Response("ok", { status: 200 });
		}

		if (request.method === "GET" && url.pathname === "/") {
			return new Response(
				"agentcoffeebreak-wake-template: POST /watch {url, match_text} to delegate a watch; deliveries arrive at POST /webhook.",
				{ status: 200 },
			);
		}

		return new Response("not found", { status: 404 });
	},
};
