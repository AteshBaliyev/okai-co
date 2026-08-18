export class ShopifyThemeBuilderService {
  /**
   * Generates Shopify Liquid theme files structure based on user customization
   */
  static generateLiquidThemeFiles({ storeName, category, colorPalette = 'indigo' }) {
    const primaryColor = colorPalette === 'emerald' ? '#10b981' : colorPalette === 'rose' ? '#f43f5e' : '#4f46e5';
    const secondaryColor = colorPalette === 'emerald' ? '#059669' : colorPalette === 'rose' ? '#e11d48' : '#4338ca';

    return {
      'layout/theme.liquid': `<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>{{ page_title }} - ${storeName || 'Okai Store'}</title>
    {{ content_for_header }}
    {{ 'theme.css' | asset_url | stylesheet_tag }}
  </head>
  <body class="template-{{ template.name }}">
    {% section 'header' %}
    <main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>
    {% section 'footer' %}
    {{ 'theme.js' | asset_url | script_tag }}
  </body>
</html>`,

      'sections/hero-banner.liquid': `<section class="hero-banner" style="background: linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%); color: white; padding: 80px 20px; text-align: center;">
  <div class="container">
    <h1 style="font-size: 42px; font-weight: 800; margin-bottom: 16px;">Welcome to ${storeName || 'Our Store'}</h1>
    <p style="font-size: 18px; margin-bottom: 24px; opacity: 0.9;">Discover top trending products in ${category || 'our collection'} with fast worldwide shipping.</p>
    <a href="/collections/all" class="btn btn-primary" style="background: white; color: ${primaryColor}; padding: 14px 32px; font-weight: 700; border-radius: 30px; text-decoration: none;">Shop Now &rarr;</a>
  </div>
</section>`,

      'sections/featured-products.liquid': `<section class="featured-products" style="padding: 60px 20px; max-width: 1200px; margin: 0 auto;">
  <h2 style="text-align: center; margin-bottom: 40px; font-size: 28px;">Trending Products</h2>
  <div class="product-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px;">
    {% for product in collections.frontpage.products limit: 4 %}
      <div class="product-card" style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; text-align: center;">
        <img src="{{ product.featured_image | img_url: 'medium' }}" alt="{{ product.title }}" style="width: 100%; border-radius: 8px;">
        <h3 style="font-size: 16px; margin: 12px 0 8px 0;">{{ product.title }}</h3>
        <p style="font-weight: 700; color: ${primaryColor};">{{ product.price | money }}</p>
      </div>
    {% else %}
      <p style="text-align: center; width: 100%;">No products found in featured collection.</p>
    {% endfor %}
  </div>
</section>`,

      'sections/footer.liquid': `<footer style="background: #0f172a; color: white; padding: 40px 20px; text-align: center; margin-top: 60px;">
  <p>&copy; {{ 'now' | date: "%Y" }} ${storeName || 'Okai Store'}. All rights reserved. Powered by Okai.co AI Shopify Builder.</p>
</footer>`,

      'assets/theme.css': `/* Okai.co AI Generated Shopify Theme CSS */
body { font-family: 'Inter', -apple-system, sans-serif; margin: 0; padding: 0; color: #1e293b; }
.btn-primary:hover { opacity: 0.9; transform: translateY(-2px); transition: all 0.2s ease; }
`,

      'config/settings_schema.json': JSON.stringify([
        {
          "name": "Theme Settings",
          "settings": [
            { "type": "color", "id": "primary_color", "label": "Primary Color", "default": primaryColor }
          ]
        }
      ], null, 2),

      'config/settings_data.json': JSON.stringify({
        "current": {
          "primary_color": primaryColor
        }
      }, null, 2),

      'templates/index.json': JSON.stringify({
        "sections": {
          "hero": { "type": "hero-banner" },
          "featured": { "type": "featured-products" }
        },
        "order": ["hero", "featured"]
      }, null, 2)
    };
  }
}
