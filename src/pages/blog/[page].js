import Link from "next/link";
import { getAllPosts } from "../../lib/posts";

const POSTS_PER_PAGE = 10;

export async function getStaticPaths() {
  const posts = getAllPosts();
  const pages = Math.ceil(posts.length / POSTS_PER_PAGE);

  return {
    paths: Array.from({ length: pages }).map((_, i) => ({
      params: { page: String(i + 1) },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const page = Number(params.page);
  const posts = getAllPosts();

  const start = (page - 1) * POSTS_PER_PAGE;
  const paginatedPosts = posts.slice(start, start + POSTS_PER_PAGE);

  return {
    props: {
      posts: paginatedPosts,
      page,
      totalPages: Math.ceil(posts.length / POSTS_PER_PAGE),
    },
  };
}

export default function BlogPage({ posts, page, totalPages }) {
  return (
    <main>
      <h1>Blog – Page {page}</h1>

      <div data-testid="post-list">
        {posts.map((post) => (
          <article key={post.slug}>
            <h2>{post.frontmatter.title}</h2>
            <Link href={`/posts/${post.slug}`}>Read More</Link>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <nav data-testid="pagination">
          {page > 1 && (
            <Link href={`/blog/${page - 1}`} data-testid="pagination-prev">
              Previous
            </Link>
          )}

          {page < totalPages && (
            <Link href={`/blog/${page + 1}`} data-testid="pagination-next">
              Next
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}
