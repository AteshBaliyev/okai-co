import { supabaseAdmin } from '../config/supabaseClient.js';

export const handleShopifyWebhook = async (req, res) => {
  try {
    const topic = req.headers['x-shopify-topic'];
    const shopDomain = req.headers['x-shopify-shop-domain'];
    const body = req.body;

    console.log(`[Shopify Webhook] Topic: ${topic} from ${shopDomain}`);

    if (topic === 'orders/create') {
      // Find store by domain
      const { data: store } = await supabaseAdmin
        .from('stores')
        .select('*')
        .eq('domain_or_seller_id', shopDomain)
        .single();

      if (store) {
        await supabaseAdmin.from('orders').insert([
          {
            user_id: store.user_id,
            store_id: store.id,
            external_order_id: String(body.id),
            platform: 'shopify',
            customer_name: `${body.customer?.first_name || ''} ${body.customer?.last_name || ''}`.trim(),
            customer_email: body.customer?.email,
            total_amount: body.total_price || 0,
            currency: body.currency || 'USD',
            fulfillment_status: body.fulfillment_status || 'unfulfilled',
            order_items: body.line_items || []
          }
        ]);
      }
    }

    return res.status(200).send('Webhook Received');
  } catch (error) {
    console.error('Shopify Webhook Error:', error);
    return res.status(500).send('Webhook Processing Failed');
  }
};

export const handleEbayWebhook = async (req, res) => {
  try {
    console.log('[eBay Webhook Received]', req.body);
    return res.status(200).send('OK');
  } catch (error) {
    console.error('eBay Webhook Error:', error);
    return res.status(500).send('Error');
  }
};
