// Streams a TikTok cut from the repo's public "tiktok" release so the queue page can hand it to the share sheet.
export default async (req) => {
  const name = new URL(req.url).pathname.split("/").pop();
  if (!/^tiktok-[a-z0-9_-]+\.mp4$/.test(name)) return new Response("not found", { status: 404 });
  const r = await fetch(`https://github.com/ianimeghea/content-automation/releases/download/tiktok/${name}`);
  if (!r.ok) return new Response("not found", { status: 404 });
  const h = { "content-type": "video/mp4", "cache-control": "public, max-age=3600" };
  const n = r.headers.get("content-length"); if (n) h["content-length"] = n;
  return new Response(r.body, { headers: h });
};
