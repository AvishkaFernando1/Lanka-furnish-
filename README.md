# LankaFurnish - Modern Furniture Store

A modern, responsive furniture e-commerce website for Sri Lanka with a clean glass theme, white background, and yellow/brown accents.

## Features

- 🛋️ Modern glass-morphism design
- 📱 Fully responsive layout
- 🛒 Shopping cart functionality
- 🎨 Beautiful animations and transitions
- 📱 Mobile-friendly navigation
- 📧 Contact form and newsletter subscription
- ⚡ Fast and lightweight

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of HTML, CSS, and JavaScript

### Installation

1. **Download the project files**
   - Clone this repository or download the ZIP file
   - Extract the files to your desired directory

2. **Set up the project**
   - No need to create an `images` folder - all images are loaded from Google CDN
   - The website uses high-quality Unsplash images for all products and categories

## Project Features

### 🖼️ High-Quality Images
- All images are loaded from Unsplash CDN
- Professional furniture photography
- Optimized loading with proper sizing parameters
- No need for local image management

```
lankafurnish/
├── index.html          # Main HTML file
├── sofas.html          # Sofas category page
├── beds.html           # Beds category page
├── dining.html         # Dining category page
├── office.html         # Office furniture category page
├── cart.html           # Shopping cart page
├── css/
│   └── style.css       # All styling with modern glass effects
├── js/
│   └── script.js       # Interactive features and functionality
└── README.md           # This file
```

## Customization

### Colors

You can customize the color scheme by modifying these CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #ffb74d;    /* Yellow */
    --secondary-color: #5d4037;  /* Brown */
    --accent-color: #ff9800;     /* Orange */
    --light-color: #ffffff;      /* White */
    --dark-color: #333333;       /* Dark gray */
}
```

### Adding Products

To add or modify products, edit the `products` array in `js/script.js`:

```javascript
const products = [
    {
        id: 1,
        name: 'Modern Velvet Sofa',
        category: 'Sofas',
        price: 'Rs. 120,000',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop&crop=center',
        rating: 4.5,
        isNew: true,
        isSale: false
    },
    // Add more products here
];
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS and Android)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For any questions or feedback, please contact us at info@lankafurnish.lk

---

Happy shopping! 🛋️✨
