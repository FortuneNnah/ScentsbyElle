# Scents by Elle

Scents by Elle is a premium perfume discovery experience that helps customers explore a curated fragrance collection for women and men. The site presents six eau de parfums through evocative imagery, scent notes, prices, fragrance descriptions, and an interactive collection view.

The project is a polished, responsive frontend for a fragrance brand. It combines editorial storytelling with a straightforward shopping interface so visitors can understand a scent before choosing it.

## The Problem

Choosing a fragrance online is difficult because scent is personal, temporary, and impossible to experience through a product description alone. Many perfume stores overwhelm customers with large catalogs or provide incomplete information, making it harder to:

- compare fragrances and understand their character;
- learn how a scent develops from the first spray to the dry-down;
- find a fragrance suited to personal taste;
- move naturally from discovery to purchase;
- feel confident that a product fits their identity and preferences.

## The Solution

Scents by Elle turns fragrance shopping into a guided discovery process. Instead of presenting a disconnected list of products, the site organizes the collection around clear scent categories and useful context.

The experience solves these challenges through:

- **Two curated collections:** Customers can switch between fragrances for her and fragrances for him.
- **Complete scent profiles:** Every product displays its name, fragrance notes, image, size, and price.
- **A visual fragrance timeline:** A "three acts" section explains how top, heart, and base notes develop over time.
- **A memorable brand story:** The story section communicates the philosophy behind the collection and helps customers connect with the brand.
- **A simple shopping interaction:** An add-to-bag action gives immediate feedback and updates the bag count.
- **Newsletter capture:** A first-purchase discount and email signup provide a clear path for customer engagement.
- **Responsive design:** The layout adapts to desktop, tablet, and mobile screens.

The goal is not only to sell perfume, but to make an invisible product easier to understand. By combining sensory language, structured note categories, rich presentation, and clear interactions, Scents by Elle helps customers make a more informed choice.

## Product Features

- Fixed navigation with collection, fragrance notes, and story links
- Separate "For her" and "For him" product tabs
- Six curated fragrances
- Animated add-to-bag controls
- Live bag item count
- Fragrance note ticker
- Top, heart, and base note timeline
- Scroll-triggered reveal animations
- Parallax-style story image
- Email newsletter signup confirmation
- Mobile navigation and layout adaptations
- Reduced-motion support for accessible animation preferences

## Tech Stack

- React 19
- React DOM 19
- Vite 8
- JavaScript and JSX
- CSS3
- HTML5
- ESLint
- npm
- Google Fonts
- SVG
- Intersection Observer API

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address displayed by Vite, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Run Lint Checks

```bash
npm run lint
```

## Project Structure

```text
ScentsbyElla/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/       # Fragrance and hero images
│   ├── App.jsx       # Main product experience and interactions
│   ├── App.css       # Responsive styling and animations
│   └── main.jsx      # React application entry point
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Current Scope

This repository currently provides a frontend product experience. The shopping bag, email signup, shipping, returns, and contact interactions are designed as user-interface demonstrations and are not connected to a payment processor, database, authentication service, or newsletter provider.
