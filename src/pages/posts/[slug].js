import { getAllPosts, getPostBySlug } from "../../lib/posts";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import rehypeHighlight from "rehype-highlight";
import Image from "next/image";
import readingTime from "reading-time";

export async function getStaticPaths() {
  const posts = getAllPosts();

  return {
    paths: posts.map((post) => ({
      params: { slug: post.slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug);

  const mdxSource = await serialize(post.content, {
    mdxOptions: { rehypePlugins: [rehypeHighlight] },
  });

  return {
    props: {
      post,
      mdxSource,
      readingTime: readingTime(post.content).text,
    },
  };
}

export default function PostPage({ post, mdxSource, readingTime }) {
  return (
    <article data-testid="blog-post">
      <h1 data-testid="post-title">{post.frontmatter.title}</h1>
      <p data-testid="reading-time">{readingTime}</p>

      <div data-testid="post-content">
        <MDXRemote
          {...mdxSource}
          components={{
            img: (props) => (
              <Image
                {...props}
                width={800}
                height={400}
                data-testid="optimized-image"
              />
            ),
            pre: (props) => (
              <pre {...props} data-testid="code-block" />
            ),
          }}
        />
      </div>
    </article>
  );
}
