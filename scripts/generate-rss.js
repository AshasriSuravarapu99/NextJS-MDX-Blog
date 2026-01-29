import fs from "fs";
import path from "path";
import { getAllPosts } from "../src/lib/posts.js";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const publicDir = path.join(process.cwd(), "public");
const rssPath = path.join(publicDir, "rss.xml");

function generateRSS() {
  const posts = getAllPosts();

  const items = posts
    .map(
      (post) => `
    <item>
      <title>${post.frontmatter.title}</title>
      <link>${BASE_URL}/posts/${post.slug}</link>
      <description>${post.frontmatter.excerpt}</description>
      <pubDate>${new Date(
        post.frontmatter.date
      ).toUTCString()}</pubDate>
    </item>`
    )
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Next.js MDX Blog</title>
    <link>${BASE_URL}</link>
    <description>A high-performance SEO blog built with Next.js</description>
    ${items}
  </channel>
</rss>`;

  fs.writeFileSync(rssPath, rss);
  console.log("✅ rss.xml generated");
}

generateRSS();
