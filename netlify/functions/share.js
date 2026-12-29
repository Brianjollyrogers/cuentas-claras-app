import { getStore } from "@netlify/blobs";
import { randomBytes } from "node:crypto";

export default async (req) => {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store, max-age=0" };
  try {
    const store = getStore("cuentas-claras-shares");
    if (req.method === "POST") {
      const data = await req.json();
      const raw = JSON.stringify(data);
      if (raw.length > 180000) return new Response(JSON.stringify({ error: "Cuenta demasiado grande" }), { status: 413, headers });
      const id = randomBytes(5).toString("base64url").slice(0, 7);
      await store.set(id, raw, { metadata: { createdAt: new Date().toISOString() } });
      return new Response(JSON.stringify({ id }), { status: 201, headers });
    }
    if (req.method === "GET") {
      const id = new URL(req.url).searchParams.get("id");
      if (!id || !/^[A-Za-z0-9_-]{7}$/.test(id)) return new Response(JSON.stringify({ error: "ID no válido" }), { status: 400, headers });
      const raw = await store.get(id);
      if (!raw) return new Response(JSON.stringify({ error: "Cuenta no encontrada" }), { status: 404, headers });
      return new Response(raw, { status: 200, headers });
    }
    return new Response(JSON.stringify({ error: "Método no permitido" }), { status: 405, headers: { ...headers, Allow: "GET, POST" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Error interno" }), { status: 500, headers });
  }
};
