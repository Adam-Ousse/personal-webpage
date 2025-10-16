# Adam GASSEM - Personal Webpage

A modern, professional personal webpage showcasing my AI engineering and research experience.

## 🚀 Features

- **Mistral-inspired Design**: Clean, modern aesthetic with AI-focused color scheme
- **Interactive Pixel Effect**: Dynamic pixel art effect that follows cursor movement
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Fade-in effects and smooth transitions
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- Font Awesome Icons
- Canvas API for pixel effects

## 📂 Project Structure

```
personal-webpage/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript for interactions and pixel effect
├── .htaccess           # Apache configuration for deployment
├── profile.jpg         # Profile picture (to be added)
└── README.md           # This file
```

## 🌐 Deployment on Apache Server

This webpage is designed to work on your Apache server at `exemple.com/agassem`.

### Server Requirements
- Debian 11
- Apache 2.4
- PHP 8.2 (optional, not required for this static site)

### Deployment Steps

1. **Upload Files**: Upload all files to your server directory:
   ```bash
   /var/www/html/agassem/
   ```

2. **Add Your Profile Picture**: Place your `profile.jpg` in the same directory

3. **Set Permissions**:
   ```bash
   sudo chown -R www-data:www-data /var/www/html/agassem/
   sudo chmod -R 755 /var/www/html/agassem/
   ```

4. **Enable Apache Modules** (if not already enabled):
   ```bash
   sudo a2enmod rewrite
   sudo a2enmod deflate
   sudo a2enmod headers
   sudo a2enmod expires
   sudo systemctl restart apache2
   ```

5. **Configure Apache Virtual Host** (if needed):
   Make sure your Apache configuration allows `.htaccess` overrides:
   ```apache
   <Directory /var/www/html/agassem>
       AllowOverride All
       Require all granted
   </Directory>
   ```

6. **Access Your Website**:
   Visit `exemple.com/agassem` in your browser

## 🎨 Customization

### Colors
The color scheme is defined in CSS variables at the top of `styles.css`:
- `--primary-color`: #FF7000 (Orange - Mistral-inspired)
- `--secondary-color`: #004F90 (Blue)
- `--accent-color`: #937465 (Beige)

### Content
All content is directly in `index.html` and can be easily modified to update:
- Personal information
- Projects
- Experience
- Skills
- Contact details

## 📱 Responsive Breakpoints

- Desktop: > 968px
- Tablet: 768px - 968px
- Mobile: < 768px

## 🔒 Security Features

The `.htaccess` file includes:
- HTTPS enforcement (commented out, uncomment to enable)
- Security headers (X-Frame-Options, XSS Protection, etc.)
- GZIP compression
- Caching headers for performance

## 📧 Contact

For any questions or suggestions, feel free to reach out:
- Email: adam.gassem@ip-paris.fr
- LinkedIn: [adam-gassem](https://www.linkedin.com/in/adam-gassem/)
- GitHub: [Adam-Ousse](https://github.com/Adam-Ousse)

## 📄 License

This project is personal and proprietary. All rights reserved © 2025 Adam GASSEM.
