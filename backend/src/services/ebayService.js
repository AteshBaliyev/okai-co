import axios from 'axios';

export class EbayService {
  constructor(accessToken) {
    this.accessToken = accessToken;
    this.env = process.env.EBAY_ENVIRONMENT === 'PRODUCTION' ? 'api.ebay.com' : 'api.sandbox.ebay.com';
    this.baseURL = `https://${this.env}/sell/inventory/v1`;
  }

  static getAuthUrl() {
    const clientId = process.env.EBAY_CLIENT_ID;
    const ruName = process.env.EBAY_RU_NAME;
    const scope = encodeURIComponent('https://api.ebay.com/oauth/api_scope/sell.inventory https://api.ebay.com/oauth/api_scope/sell.fulfillment');
    const authEndpoint = process.env.EBAY_ENVIRONMENT === 'PRODUCTION' 
      ? 'https://auth.ebay.com/oauth2/authorize' 
      : 'https://auth.sandbox.ebay.com/oauth2/authorize';

    return `${authEndpoint}?client_id=${clientId}&response_type=code&redirect_uri=${ruName}&scope=${scope}`;
  }

  async getInventoryItems(limit = 50, offset = 0) {
    try {
      const response = await axios.get(`${this.baseURL}/inventory_item?limit=${limit}&offset=${offset}`, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      console.error('eBay getInventoryItems error:', error.response?.data || error.message);
      throw error;
    }
  }

  async createOrReplaceInventoryItem(sku, productPayload) {
    try {
      const response = await axios.put(`${this.baseURL}/inventory_item/${sku}`, productPayload, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
          'Content-Language': 'en-US'
        }
      });
      return response.data;
    } catch (error) {
      console.error('eBay createOrReplaceInventoryItem error:', error.response?.data || error.message);
      throw error;
    }
  }

  async publishOffer(offerId) {
    try {
      const response = await axios.post(`${this.baseURL}/offer/${offerId}/publish/`, {}, {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data; // contains listingId
    } catch (error) {
      console.error('eBay publishOffer error:', error.response?.data || error.message);
      throw error;
    }
  }
}
