import axios from 'axios';

export class ShopifyService {
  constructor(shopDomain, accessToken) {
    this.shopDomain = shopDomain;
    this.accessToken = accessToken;
    this.baseURL = `https://${shopDomain}/admin/api/2024-04`;
  }

  static getAuthUrl(shopDomain) {
    const apiKey = process.env.SHOPIFY_API_KEY;
    const scopes = process.env.SHOPIFY_SCOPES || 'read_products,write_products,read_orders';
    const redirectUri = process.env.SHOPIFY_REDIRECT_URI || 'http://localhost:5000/api/stores/shopify/callback';
    return `https://${shopDomain}/admin/oauth/authorize?client_id=${apiKey}&scope=${scopes}&redirect_uri=${encodeURIComponent(redirectUri)}`;
  }

  static async exchangeToken(shopDomain, code) {
    try {
      const response = await axios.post(`https://${shopDomain}/admin/oauth/access_token`, {
        client_id: process.env.SHOPIFY_API_KEY,
        client_secret: process.env.SHOPIFY_API_SECRET,
        code
      });
      return response.data; // contains access_token, scope
    } catch (error) {
      console.error('Shopify Token Exchange Error:', error.response?.data || error.message);
      throw new Error('Shopify authentication failed');
    }
  }

  async getProducts() {
    try {
      const response = await axios.get(`${this.baseURL}/products.json`, {
        headers: { 'X-Shopify-Access-Token': this.accessToken }
      });
      return response.data.products;
    } catch (error) {
      console.error('Error fetching Shopify products:', error.response?.data || error.message);
      throw error;
    }
  }

  async createProduct(productData) {
    try {
      const response = await axios.post(
        `${this.baseURL}/products.json`,
        { product: productData },
        { headers: { 'X-Shopify-Access-Token': this.accessToken } }
      );
      return response.data.product;
    } catch (error) {
      console.error('Error creating Shopify product:', error.response?.data || error.message);
      throw error;
    }
  }

  async updateInventory(inventoryItemId, locationId, availableQuantity) {
    try {
      const response = await axios.post(
        `${this.baseURL}/inventory_levels/set.json`,
        {
          location_id: locationId,
          inventory_item_id: inventoryItemId,
          available: availableQuantity
        },
        { headers: { 'X-Shopify-Access-Token': this.accessToken } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating Shopify inventory:', error.response?.data || error.message);
      throw error;
    }
  }
}
