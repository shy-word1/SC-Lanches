import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Content-Type": "application/json" };
const enc = new TextEncoder();
const field = (id: string, value: string) => id + String(value.length).padStart(2, "0") + value;
function crc16(payload: string) {
  let crc = 0xffff;
  for (const byte of enc.encode(payload)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    crc &= 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
function pixPayload(key: string, name: string, city: string, amount: number, txid: string) {
  const merchant = field("00", "br.gov.bcb.pix") + field("01", key);
  const additional = field("05", txid);
  const payload = field("00", "01") + field("26", merchant) + field("52", "0000") + field("53", "986") + field("54", amount.toFixed(2)) + field("58", "BR") + field("59", name) + field("60", city) + field("62", additional) + "6304";
  return payload + crc16(payload);
}
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
  try {
    const { amount } = await req.json();
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0 || amount > 10000) return new Response(JSON.stringify({ error: "Invalid amount" }), { status: 400, headers: cors });
    const key = Deno.env.get("PIX_KEY");
    const clean = (v: string, max: number) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().slice(0, max);
    const name = clean(Deno.env.get("PIX_MERCHANT_NAME") || "SC LANCHES", 25);
    const city = clean(Deno.env.get("PIX_MERCHANT_CITY") || "BIGUACU", 15);
    if (!key) return new Response(JSON.stringify({ error: "PIX_KEY secret is not configured" }), { status: 500, headers: cors });
    const txid = crypto.randomUUID().replaceAll("-", "").slice(0, 25).toUpperCase();
    return new Response(JSON.stringify({ payload: pixPayload(key, name, city, amount, txid), txid, amount }), { status: 200, headers: cors });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400, headers: cors });
  }
});