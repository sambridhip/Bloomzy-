export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/steps" && request.method === "POST") {
      const token = request.headers.get("Authorization");

      if (token !== `Bearer ${env.STEPS_SECRET}`) {
        return new Response("Unauthorized", { status: 401 });
      }

      const data = await request.json();
      const date = data.date;

      if (
        !Number.isFinite(data.steps) ||
        data.steps < 0 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date || "")
      ) {
        return new Response("Invalid steps or date", { status: 400 });
      }

      await env.STEPS_KV.put(
        `steps-${date}`,
        String(Math.floor(data.steps))
      );

      return Response.json({ success: true });
    }

    if (url.pathname === "/api/steps" && request.method === "GET") {
      const date = url.searchParams.get("date");

      if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
        return new Response("Invalid date", { status: 400 });
      }

      const steps = await env.STEPS_KV.get(`steps-${date}`);
      return Response.json({ steps: Number(steps || 0) });
    }

    return env.ASSETS.fetch(request);
  },
};
