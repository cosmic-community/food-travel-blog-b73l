# The Wandering Fork

![App Preview](https://imgix.cosmicjs.com/50f0db60-864a-11f1-a3bc-f3732e864ff1-generated-1784778916868.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, editorial-style Next.js food travel blog powered by [Cosmic](https://www.cosmicjs.com). Built on top of your existing content model — Posts, Authors, and Categories — with a fast, responsive, magazine-style design.

## Features

- 🏠 Homepage with hero section and a responsive grid of post cards (featured image, title, excerpt, author, category)
- 📖 Post detail pages with rich-text content, author byline, and category tag
- 🗂️ Category listing and detail pages with all posts in that category
- ✍️ Author listing and detail pages with bio, photo, home base, and their posts
- ⚡ Server Components + Cosmic SDK for fast, secure data fetching
- 🔍 Dynamic SEO metadata per page
- 📱 Fully responsive, editorial food-magazine design
- 🖼️ Fast, optimized images via imgix

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a619016cbb1c58d40dcc868&clone_repository=6a619764cbb1c58d40dcc906)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> Build a Next.js application for a content management system called "Food Travel Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> A Next.js blog for a food travel publication, powered by the existing Cosmic bucket content. Content model: Posts (excerpt, rich-text content, featured_image, linked author and category), Authors (bio, photo, home base location), and Categories (description, cover_image).
>
> Pages/features:
> - Home page: hero + a grid of post cards showing featured image, title, excerpt, author name, and category. Sorted newest first.
> - Post detail page (/posts/[slug]): featured image, title, author byline with photo and home base, category tag, and the rich-text content rendered as formatted HTML.
> - Category pages (/categories/[slug]): category description + all posts in that category.
> - Author pages (/authors/[slug]): author photo, bio, home base, and their posts.
> - Clean, editorial, food-magazine aesthetic with good typography, responsive layout, and fast image loading via imgix.
>
> Use the Cosmic SDK to fetch content. Include SEO metadata per page.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) with `@tailwindcss/typography`
- [Cosmic SDK](https://www.cosmicjs.com/docs) for content management

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed
- A Cosmic account and bucket with `posts`, `authors`, and `categories` object types

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up your environment variables (see below)
4. Run the development server:
   ```bash
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file with:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
// Fetch all posts sorted newest first, with author & category depth
const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'slug', 'title', 'metadata', 'created_at'])
  .depth(1)

// Fetch a single post by slug
const response = await cosmic.objects
  .findOne({ type: 'posts', slug: 'roman-street-food-guide' })
  .depth(1)

// Fetch posts belonging to a category
const response = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This app reads content directly from your Cosmic bucket using the [Cosmic SDK](https://www.cosmicjs.com/docs):

- **Posts** (`posts`) — `excerpt`, `content` (rich text), `featured_image`, `author` (object metafield), `category` (object metafield)
- **Authors** (`authors`) — `bio`, `photo`, `location`
- **Categories** (`categories`) — `description`, `cover_image`

All object relationships (author, category) are resolved automatically using the `depth(1)` parameter, so nested data is available immediately without extra queries.

## Deployment Options

### Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set build command to `bun run build` and publish directory to `.next`
4. Add the environment variables in the Netlify dashboard
5. Deploy

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's environment variable settings for production.
<!-- README_END -->