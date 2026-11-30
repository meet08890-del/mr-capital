# MR Capital Website

A premium, modern jewellery design website built with HTML5, CSS3, and JavaScript. This website showcases beautiful jewellery collections, custom designs, and premium craftsmanship with a luxury and elegant design.

## Features

- **Responsive Design**: Fully responsive for desktop, tablet, and mobile devices
- **Modern UI**: Premium typography, elegant animations, and hover effects
- **Smooth Navigation**: Professional navigation menu with smooth scrolling
- **Interactive Gallery**: Click-to-view image gallery with modal preview
- **Contact Form**: JavaScript-validated contact form with success messages
- **Custom Animations**: Scroll-triggered animations and parallax effects
- **Bootstrap 5**: Modern CSS framework for consistent styling
- **Google Fonts**: Premium typography with Cormorant Garamond and Montserrat

## Project Structure

```
jewellery-website/
├── index.html              # Homepage
├── about.html              # About Us page
├── collections.html        # Collections page
├── gallery.html            # Gallery page
├── contact.html            # Contact Us page
├── css/
│   ├── style.css           # Main stylesheet
│   └── responsive.css      # Responsive styles
├── js/
│   └── script.js           # JavaScript functionality
└── images/                 # Image assets (to be added)
    ├── collections/
    └── gallery/
```

## Color Palette

- **Primary**: Black (#1a1a1a)
- **Secondary**: White (#ffffff)
- **Gold**: #D4AF37
- **Background**: Light cream / Ivory (#FAF8F5)
- **Text**: Dark grey (#2C2C2C)

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required - pure HTML/CSS/JS

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. The website will load with all features working

### Local Development

To run locally, you can:

1. **Simple method**: Open `index.html` directly in your browser
2. **Local server** (recommended): Use a local server like Live Server in VS Code
   - Install Live Server extension
   - Right-click on `index.html` and select "Open with Live Server"

### Adding Images

The website currently uses placeholder images from Unsplash. To use your own images:

1. Create the following folders if they don't exist:
   - `images/collections/` - For collection images
   - `images/gallery/` - For gallery images

2. Replace the image URLs in the HTML files with your local image paths:
   ```html
   <!-- Before -->
   <img src="https://images.unsplash.com/photo-..." alt="...">
   
   <!-- After -->
   <img src="images/collections/gold-necklace.jpg" alt="Gold Necklace">
   ```

3. Recommended image sizes:
   - Hero image: 1920x1080px
   - Collection cards: 400x300px
   - Gallery images: 400x400px (square)
   - About section: 600x500px

## Features in Detail

### Navigation
- Fixed header that changes on scroll
- Mobile-responsive hamburger menu
- Smooth scrolling to sections
- Active link highlighting

### Hero Section
- Full-screen background image with overlay
- Animated text entrance
- Call-to-action buttons

### Collections
- 6 collection categories (Gold, Diamond, Bridal, Silver, Necklaces, Rings)
- Hover effects with overlay buttons
- Responsive grid layout

### Gallery
- Grid layout with hover animations
- Click to view larger image in modal
- Responsive design for all screen sizes

### Contact Form
- Real-time validation
- Error messages for invalid inputs
- Success message on submission
- Form reset after submission

### Animations
- Scroll-triggered fade-in animations
- Parallax effect on hero section
- Smooth hover transitions
- Counter animations for statistics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors

To change the color scheme, edit the CSS variables in `css/style.css`:

```css
:root {
    --gold: #D4AF37;        /* Change gold color */
    --cream: #FAF8F5;       /* Change background */
    --primary-black: #1a1a1a; /* Change primary color */
}
```

### Fonts

To change fonts, update the Google Fonts link in each HTML file and the font-family in CSS:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

### Content

All content is in the HTML files. Edit the text directly in the HTML to update:
- Company name and branding
- Contact information
- Collection descriptions
- About section content

## JavaScript Features

The `js/script.js` file includes:
- Navbar scroll effect
- Smooth scrolling
- Gallery modal functionality
- Scroll to top button
- Form validation
- Loading animation
- Scroll animations
- Mobile menu handling
- Lazy loading
- Counter animations
- Parallax effects
- Active nav link highlighting

## Future Enhancements

Potential additions for future development:
- Product detail pages
- Shopping cart functionality
- User authentication
- Admin dashboard
- Blog section
- Newsletter signup
- Multi-language support
- Dark mode toggle

## License

This project is created for demonstration purposes. Feel free to use and modify as needed.

## Support

For questions or issues, please contact:
- Email: info@mrcapital.com
- Phone: +91 98765 43210

---

**MR Capital** - Crafting Excellence Since 2000
