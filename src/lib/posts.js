import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "posts");

export function getAllPosts() {
  return fs.readdirSync(postsDir).map((file) => {
    const slug = file.replace(".mdx", "");
    const content = fs.readFileSync(path.join(postsDir, file), "utf8");
    const { data } = matter(content);

    return { slug, frontmatter: data };
  });
}

export function getPostBySlug(slug) {
  const fullPath = path.join(postsDir, `${slug}.mdx`);
  const content = fs.readFileSync(fullPath, "utf8");
  const { data, content: body } = matter(content);

  return { slug, frontmatter: data, content: body };
}
