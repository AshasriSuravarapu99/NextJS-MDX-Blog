import fs from "fs";
import path from "path";
import { getAllPosts } from "../src/lib/posts.js";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const publicDir = path.join(process.cwd(), "public");
const sitemapPath = path.join(publicDir, "sitemap.xml");

function generateSitemap() {
  const posts = getAllPosts();

  const urls = [
    `${BASE_URL}/`,
    `${BASE_URL}/blog/1`,
    ...posts.map((post) => `${BASE_URL}/posts/${post.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `
  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join("")}
</urlset>`;

  fs.writeFileSync(sitemapPath, xml);
  console.log("✅ sitemap.xml generated");
}

generateSitemap();
