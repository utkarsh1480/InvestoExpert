# InvestoXpert homepage

A responsive, single-page real estate UI built with Next.js App Router, JavaScript, React and Tailwind CSS. The [Figma homepage](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1) is the design reference.

## Run locally

Use Node.js 22 or 24 and npm. From the folder containing `package.json`, run

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API keys or database are required.

For a production check, stop the development server and run

```bash
npm run lint
npm run build
npm start
```

## Where to start

- `src/app/page.js` lists the homepage sections in order.
- `src/app/layout.js` loads Poppins and sets the page title and description.
- `src/components/` contains one file per section. Each list is an array next to the section that displays it. `ProjectCard` renders a single listing. `NewsCard` is shared by insights and awards.
- `src/app/globals.css` holds the shared styles, hero layout, mobile scrolling and the buying journey timeline. Tailwind utility classes handle the rest.
- `public/images/` contains local imagery. Replace files here to change a photo.

## Rendering and interactivity

The App Router maps `src/app/page.js` to `/`. The page and layout are Server Components. Next.js can build the initial HTML ahead of time because the content is local and does not depend on the incoming request. The production build marks this route as static.

With request-time server-side rendering (SSR), the server generates HTML when a request arrives. A page that needs live availability for each visitor could use that approach. This homepage can reuse its pre-rendered HTML. React hydrates the interactive parts, including the search controls, filters, testimonial selector and event carousel. Project details and FAQs use native browser controls.

## What to try

1. Change Buy, Rent or AI and submit a location for a local search preview.
2. Filter the sample listings by city or category. Open View Details and close with Escape. View All Projects resets the filters.
3. Swipe through project, city, award and office cards on a phone. Explore a city to jump to its office.
4. Switch testimonials, rotate the events, and open an FAQ. Video and map links open external pages. The contact links open the device’s phone or email app.

## Demo content

This is a UI assignment. Search, AI and bookings have no backend. Prices, investment scores, awards, articles, office hours and other example content should be verified before public use.

The logo, office details, city photos, consultation background, profile and buying journey photos come from [InvestoXpert](https://www.investoxpert.com/). Video thumbnails link to testimonials featured there. Some developer wordmarks are styled text. The hero, project, award, event, team and contact illustrations are AI-generated substitutes for unavailable design exports. They do not document actual properties, people or ceremonies. Replace these images with approved originals before a public launch.
