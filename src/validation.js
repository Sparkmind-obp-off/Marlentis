const allowedTypes = new Set(["buyer", "supplier"]);

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validateInquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "Format data tidak valid." };
  }

  const inquiry = {
    inquiryType: clean(input.inquiryType, 20),
    contactName: clean(input.contactName, 100),
    businessName: clean(input.businessName, 140),
    phone: clean(input.phone, 30),
    city: clean(input.city, 100),
    businessType: clean(input.businessType, 80),
    productCategories: clean(input.productCategories, 300),
    monthlyVolume: clean(input.monthlyVolume, 80),
    message: clean(input.message, 1200)
  };

  if (!allowedTypes.has(inquiry.inquiryType)) {
    return { ok: false, error: "Jenis permintaan tidak valid." };
  }
  if (!inquiry.contactName || !inquiry.businessName || !inquiry.phone || !inquiry.city) {
    return { ok: false, error: "Nama, usaha, nomor WhatsApp, dan kota wajib diisi." };
  }
  if (!/^[+0-9() .-]{8,30}$/.test(inquiry.phone)) {
    return { ok: false, error: "Format nomor telepon tidak valid." };
  }

  return { ok: true, value: inquiry };
}
