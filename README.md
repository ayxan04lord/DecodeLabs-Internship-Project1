# The Daily Craft

A clean, editorial-style publication platform for web development and design articles. Built with semantic HTML, modern CSS, and vanilla JavaScript.

## Overview

The Daily Craft is a thoughtfully designed web publication dedicated to sharing in-depth articles about web development, design principles, accessibility, and the craft of building the web. The platform emphasizes quality content, accessibility, and user experience.

## Features

- **Responsive Design**: Mobile-first approach with fluid layouts using CSS Grid and Flexbox
- **Dark Mode Support**: Built-in theme toggle for light and dark modes
- **Accessibility First**: Semantic HTML, ARIA labels, keyboard navigation, and WCAG compliance
- **Article Management**: Browse articles by category, search functionality, and related articles
- **Newsletter Signup**: Email subscription form with validation
- **Modern Styling**: Clean typography using Google Fonts (Playfair Display and Source Serif 4)
- **Performance Optimized**: Lazy loading, efficient CSS, and minimal JavaScript

## Project Structure

```
project-1/
├── index.html              # Homepage with featured article and article grid
├── article.html            # Individual article template
├── about.html              # About page with team information
├── contact.html            # Contact form page
├── categories.html         # Browse articles by topic
├── category.html           # Category-specific article listing
├── search.html             # Search results page
├── css/
│   ├── variables.css       # CSS custom properties and design tokens
│   ├── reset.css           # CSS reset and base styles
│   └── style.css           # Main stylesheet
├── js/
│   ├── theme.js            # Dark mode toggle functionality
│   ├── nav.js              # Mobile navigation menu
│   └── search.js           # Search functionality
└── articles/               # Individual article pages
    ├── accessible-uis.html
    ├── color-theory.html
    ├── css-grid-flexbox.html
    ├── javascript-state.html
    ├── mobile-first.html
    └── semantic-html.html
```

## Key Pages

### Homepage (`index.html`)

- Featured hero article
- Grid of latest articles with categories
- Newsletter subscription section
- Responsive navigation with mobile menu

### Article Pages

- Individual article layouts with author information
- Related articles section
- Semantic HTML structure for better SEO
- Code examples and blockquotes

### About Page (`about.html`)

- Publication mission and values
- Team member profiles
- Social media links

### Contact Page (`contact.html`)

- Contact form with validation
- Contact information
- Responsive layout

### Categories Page (`categories.html`)

- Browse articles by topic
- Category cards with article counts
- Easy navigation to category-specific pages

## Design System

### Color Palette

- **Primary**: Mocha (#A5856E)
- **Secondary**: Blue (#A0D4E0)
- **Accessibility**: #E8B4B8
- **Dark Background**: #1C1A17
- **Light Background**: #FDFCFA

### Typography

- **Display Font**: Playfair Display (headings)
- **Body Font**: Source Serif 4 (content)
- **Font Weights**: 300, 400, 600, 700

### Spacing System

Uses CSS custom properties for consistent spacing:

- `--spacing-xs`: 0.25rem
- `--spacing-sm`: 0.5rem
- `--spacing-md`: 1rem
- `--spacing-lg`: 1.5rem
- `--spacing-xl`: 2rem
- `--spacing-2xl`: 3rem

## Accessibility Features

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- ARIA labels and roles for interactive elements
- Keyboard navigation support
- Focus indicators for keyboard users
- Color contrast compliance
- Screen reader optimized content
- Skip links for navigation
- Form labels and error messages

## JavaScript Functionality

### Theme Toggle (`js/theme.js`)

- Switches between light and dark modes
- Persists user preference in localStorage
- Smooth transitions between themes

### Navigation (`js/nav.js`)

- Mobile hamburger menu toggle
- Responsive navigation behavior
- Keyboard accessibility support

### Search (`js/search.js`)

- Article search functionality
- Filter by category
- Real-time search results

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Installation

1. Clone or download the project
2. Open `index.html` in your web browser
3. No installation or build process needed

### Development

The project uses vanilla HTML, CSS, and JavaScript. To modify:

1. **Styles**: Edit files in `css/` folder
   - `variables.css` for design tokens
   - `style.css` for component styles

2. **Scripts**: Edit files in `js/` folder
   - Each file handles a specific feature

3. **Content**: Edit HTML files directly
   - Add new articles in `articles/` folder
   - Update navigation links as needed

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- Optimized CSS with minimal specificity
- Efficient JavaScript with event delegation
- Responsive images and lazy loading ready
- Minimal external dependencies (only Google Fonts)

## Customization

### Adding New Articles

1. Create a new HTML file in the `articles/` folder
2. Use the existing article template structure
3. Update the article grid on `index.html`
4. Add category badge and metadata

### Changing Colors

Edit `css/variables.css` to modify the color palette:

```css
--color-mocha: #a5856e;
--color-blue: #a0d4e0;
/* etc. */
```

### Modifying Typography

Update font families and sizes in `css/variables.css`:

```css
--font-display: "Playfair Display", serif;
--font-body: "Source Serif 4", serif;
```

## Team

- **Alex Morgan** - Founder & Editor
- **Sarah Chen** - Accessibility Specialist
- **James Park** - Design Lead

## License

© 2026 The Daily Craft. All rights reserved.

## Contributing

This is a publication platform. For content contributions or feedback, please contact us through the contact page.

## Support

For technical issues or questions about the platform, please visit the contact page or check the about section for more information.

---

Built with care for the web development community. Thoughtful articles about the craft of building the web.
