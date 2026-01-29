import Link from "next/link";
import { getAllPosts } from "../lib/posts";
import ThemeToggle from "../components/ThemeToggle";

export async function getStaticProps() {
  const posts = getAllPosts();
  return { props: { posts } };
}

export default function Home({ posts }) {
  return (
    <main>
      <ThemeToggle />

      <h1>Blog Home</h1>

      <div data-testid="post-list">
        {posts.map((post) => (
          <article
            key={post.slug}
            data-testid={`post-card-${post.slug}`}
          >
            <h2>{post.frontmatter.title}</h2>

            <Link
              href={`/posts/${post.slug}`}
              data-testid={`read-more-${post.slug}`}
            >
              Read More
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
