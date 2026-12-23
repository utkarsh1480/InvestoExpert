# InvestoXpert - Frontend Assignment

A responsive real estate homepage developed using Next.js
based on the provided Figma design.

## Tech Stack

- Next.js (App Router)
- React.js
- JavaScript (JSX)
- CSS

## Features

- Responsive layout for desktop, tablet, and mobile devices.
- Reusable React components.
- Property listings, search bar, testimonials, FAQs,
  and consultation sections.
- Organized folder structure.

## Getting Started

Clone the repository:

git clone https://github.com/utkarsh1480/InvestoExpert.git
cd InvestoExpert

Install dependencies:

npm install

Start the development server:

npm run dev

Open http://localhost:3000 in your browser.

## Implementation Approach

I divided the homepage into smaller, reusable components
such as Navbar, Hero, FeaturedProjects, Testimonials,
and Footer.

This makes the code easier to understand, maintain,
and update.

The layout is based on the provided Figma design,
with a focus on visual accuracy and responsiveness.

## Understanding of SSR and App Router

Server-Side Rendering (SSR) means generating HTML on
the server for each request before sending it to the
browser. It can improve initial content loading and SEO.

Next.js App Router uses file-based routing inside the
app directory. The page.js file defines a page, while
layout.js provides a shared layout.

Components in the App Router are Server Components
by default. Client Components are used when browser-side
interactivity is required.

Next.js also supports static rendering, so not every
Server Component is rendered on each request.

## Design Reference

[Figma Design](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1)

## Developer

Utkarsh