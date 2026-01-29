📘 Next.js MDX Blog Platform

📌 Project Overview

This project is a high-performance, SEO-optimized blog platform built using Next.js.
It demonstrates Static Site Generation (SSG), MDX-based content, pagination, SEO best practices, and Docker containerization.

The application is designed for content-driven websites like blogs, documentation portals, and news sites, where performance, SEO, and reliability are critical.

🎯 Objectives

Build a statically generated blog using Next.js

Render blog content from local .mdx files

Implement pagination and dynamic routing

Add SEO features (meta tags, sitemap, RSS feed)

Optimize images using next/image

Support dark/light theme switching

Containerize the application using Docker

🛠️ Tech Stack

Framework: Next.js (Pages Router)

Styling: CSS

Content: MDX (Markdown + JSX)

SEO: Meta tags, Sitemap, RSS

Containerization: Docker & Docker Compose

Node Version: Node.js 20

📁 Project Structure
nextjs-mdx-blog/
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── README.md
├── posts/                 # MDX blog posts
├── public/
│   ├── sitemap.xml
│   ├── rss.xml
├── scripts/
│   ├── generate-sitemap.js
│   ├── generate-rss.js
├── src/
│   ├── pages/
│   ├── components/
│   ├── lib/
│   └── styles/

✍️ Content Management (MDX)

Blog posts are stored in the /posts directory

Each post is written in .mdx format

Frontmatter includes:

title

date

author

tags

excerpt

Example:

---
title: "My First Blog Post"
date: "2023-10-27"
author: "John Doe"
tags: ["Next.js", "MDX"]
excerpt: "This is my first MDX blog post."
---

⚙️ Static Site Generation (SSG)

The project uses:

getStaticProps → Fetch data at build time

getStaticPaths → Generate dynamic routes for posts and pagination

This ensures:

Faster page loads

Better SEO

No runtime data fetching

🔍 SEO Features

Implemented SEO best practices:

Dynamic <title> and meta descriptions

Open Graph meta tags

Twitter card support

sitemap.xml (generated at build time)

rss.xml feed for blog posts

🖼️ Image Optimization

All images inside blog posts are rendered using next/image

Automatic optimization:

Responsive sizes

Lazy loading

Modern formats

🌗 Theme Toggle

Light/Dark mode toggle button

Toggles a dark class on <body>

Visually distinct background and text colors

Toggle button has data-testid="theme-toggle"

🧪 Testing Support

For automated testing and evaluation:

Key elements include data-testid attributes

Enables easy DOM inspection and UI testing

🐳 Docker Support

The entire application is containerized.

Dockerfile

Installs dependencies

Builds the Next.js app

Runs production server

Docker Compose

Single service (web)

Exposes port 3000

Includes health check

▶️ How to Run the Project
🔹 Using Docker (Recommended)
docker-compose build
docker-compose up


Open in browser:

http://localhost:3000

🔹 Local Development (Optional)
npm install
npm run dev

📄 Environment Variables

A .env.example file is provided:

PORT=3000
BASE_URL=http://localhost:3000

✅ Core Requirements Checklist

 Docker & Docker Compose

 Static Site Generation (SSG)

 MDX Rendering

 Pagination

 SEO Meta Tags

 Sitemap Generation

 RSS Feed

 Image Optimization

 Theme Toggle

 Custom 404 Page

 At least 5 Blog Posts

 Data-testid attributes for testing

🧠 Learnings & Outcomes

Through this project, I learned:

How SSG improves performance and SEO

How to render MDX content in Next.js

How to structure scalable Next.js applications

How to containerize frontend applications

How to debug real-world build and deployment issues

🏁 Conclusion

This project demonstrates modern web development best practices using Next.js and Docker.
It is optimized for performance, SEO, and maintainability, making it suitable for production-grade content platforms.

👤 Author

Name: Ashasri Suravarapu
