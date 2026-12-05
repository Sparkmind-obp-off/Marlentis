import { validateInquiry } from "./validation.js";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ ok: true, service: "marlentis-api", status: "ready" });
    }

    if (url.pathname === "/api/inquiries" && request.method === "POST") {
      if (!env.DB) return json({ ok: false, error: "Layanan belum dikonfigurasi." }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: "Permintaan harus berupa JSON yang valid." }, 400);
      }

      const result = validateInquiry(body);
      if (!result.ok) return json(result, 400);

      const inquiry = result.value;
      const id = crypto.randomUUID();

      try {
        await env.DB.prepare(`
          INSERT INTO inquiries (
            id, inquiry_type, contact_name, business_name, phone, city,
            business_type, product_categories, monthly_volume, message
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          id, inquiry.inquiryType, inquiry.contactName, inquiry.businessName,
          inquiry.phone, inquiry.city, inquiry.businessType,
          inquiry.productCategories, inquiry.monthlyVolume, inquiry.message
        ).run();
      } catch {
        return json({ ok: false, error: "Permintaan belum dapat disimpan. Silakan coba kembali." }, 500);
      }

      return json({ ok: true, message: "Terima kasih. Tim MARLENTIS akan meninjau permintaan Anda." }, 201);
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ ok: false, error: "Endpoint tidak ditemukan." }, 404);
    }

    return env.ASSETS.fetch(request);
  }
};
