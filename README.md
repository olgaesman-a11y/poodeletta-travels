# Wanderlust Poodles - Premium Travel Coloring Pages Website

A sophisticated, high-end one-page website for selling poodle-themed travel coloring pages. Features an elegant minimalist design with smooth animations and responsive layout.

## Features

- **Clean, Minimalist Design**: Sophisticated typography and generous white space
- **Premium Color Palette**: Soft, muted colors (cream, sage green, dusty rose)
- **Smooth Animations**: Fade-in effects and hover transitions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Interactive Elements**: Smooth scrolling, form validation, and product interactions
- **Accessible**: Semantic HTML, ARIA labels, and keyboard navigation support
- **Performance Optimized**: Fast loading times with efficient code

## Project Structure

```
website/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete CSS with responsive design
├── script.js           # Interactive JavaScript functionality
├── README.md           # This file
└── claude-code-prompt.md  # Original design specifications
```

## Sections

1. **Hero Section**: Compelling headline with elegant background pattern
2. **Product Showcase**: 8 travel-themed coloring pages with SVG illustrations
3. **Features**: 4 key benefits with custom icons
4. **About**: Story section about the coloring pages
5. **CTA Section**: Newsletter signup with floating label form
6. **Footer**: Complete with links, social media, and legal information

## Setup Instructions

### Quick Start

1. Clone or download this repository to your local machine
2. Open `index.html` in a modern web browser
3. That's it! No build process or dependencies required.

### For Development

If you want to make modifications:

1. **Edit HTML**: Open `index.html` to modify content and structure
2. **Edit Styles**: Open `styles.css` to customize colors, fonts, and layout
3. **Edit JavaScript**: Open `script.js` to modify interactions and animations
4. **Preview Changes**: Simply refresh your browser to see updates

### Hosting

To deploy the website:

1. **GitHub Pages**:
   - Push to a GitHub repository
   - Enable GitHub Pages in repository settings
   - Select the main branch as source

2. **Netlify**:
   - Drag and drop the website folder to Netlify
   - Or connect your Git repository for automatic deployments

3. **Traditional Hosting**:
   - Upload all files to your web server via FTP
   - Ensure index.html is in the root directory

## Customization

### Colors

Edit the CSS variables in `styles.css` (lines 12-18):

```css
:root {
    --primary-cream: #F5F5F0;
    --charcoal: #2C2C2C;
    --dusty-rose: #C9A997;
    --sage-green: #9CAF88;
    --white: #FFFFFF;
    --text-dark: #333333;
}
```

### Typography

Current fonts used:
- **Headings**: Playfair Display (serif)
- **Body**: Montserrat (sans-serif)

To change fonts, update the Google Fonts import in `index.html` (line 9) and CSS variables in `styles.css`.

### Product Images

The current implementation uses SVG placeholder illustrations. To replace with actual images:

1. Replace the `<svg>` elements in `index.html` with `<img>` tags
2. Add your images to an `images/` directory
3. Update the `src` attributes to point to your images
4. Consider adding the `data-src` attribute for lazy loading (already supported in `script.js`)

### Content

All text content can be edited directly in `index.html`:
- Product titles and descriptions
- Pricing information
- Feature descriptions
- About section text
- Footer information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5**: Semantic markup with proper accessibility
- **CSS3**: Modern features including Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript**: No frameworks or dependencies
- **Google Fonts**: Playfair Display and Montserrat
- **SVG**: Scalable vector graphics for icons and illustrations

## Performance Features

- CSS custom properties for easy theming
- Intersection Observer API for scroll animations
- Smooth scroll behavior
- Optimized animations with `transform` and `opacity`
- Reduced motion support for accessibility
- Lazy loading support for images

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators for keyboard users
- Reduced motion support via `prefers-reduced-motion`
- Proper heading hierarchy
- Alt text support for images

## Future Enhancements

Consider adding:
- Shopping cart functionality
- Payment integration (Stripe, PayPal)
- Product detail modal/page
- Image lightbox for product previews
- User reviews/testimonials section
- Backend integration for email signup
- Analytics integration (Google Analytics)
- SEO optimization (meta tags, schema markup)

## License

This website template is provided as-is for the Wanderlust Poodles project.

## Credits

- Design: Based on luxury stationery and boutique aesthetics
- Typography: Google Fonts (Playfair Display, Montserrat)
- Icons: Custom SVG illustrations
- Development: Created with Claude Code

## Support

For questions or issues, contact: hello@wanderlustpoodles.com

---

**Built with care for creativity and elegance**
