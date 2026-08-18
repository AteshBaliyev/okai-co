import { supabaseAdmin } from '../config/supabaseClient.js';
import { ShopifyService } from '../services/shopifyService.js';
import { EbayService } from '../services/ebayService.js';

export const listStores = async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    if (!userId) return res.status(401).json({ error: 'User ID missing' });

    const { data: stores, error } = await supabaseAdmin
      .from('stores')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return res.json({ stores });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const connectStore = async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    const { platform, store_name, domain_or_seller_id, access_token } = req.body;

    if (!platform || !domain_or_seller_id || !access_token) {
      return res.status(400).json({ error: 'Missing required store connection parameters' });
    }

    const { data: store, error } = await supabaseAdmin
      .from('stores')
      .insert([
        {
          user_id: userId,
          platform,
          store_name: store_name || domain_or_seller_id,
          domain_or_seller_id,
          access_token,
          status: 'active',
          sync_status: 'idle'
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return res.status(201).json({ store, message: `${platform} store connected successfully` });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const syncStoreProducts = async (req, res) => {
  try {
    const { storeId } = req.params;
    const userId = req.headers['x-user-id'];

    const { data: store, error: fetchErr } = await supabaseAdmin
      .from('stores')
      .select('*')
      .eq('id', storeId)
      .single();

    if (fetchErr || !store) return res.status(404).json({ error: 'Store not found' });

    // Set sync status to syncing
    await supabaseAdmin.from('stores').update({ sync_status: 'syncing' }).eq('id', storeId);

    let syncedCount = 0;

    if (store.platform === 'shopify') {
      const shopify = new ShopifyService(store.domain_or_seller_id, store.access_token);
      const products = await shopify.getProducts();

      for (const item of products) {
        // Upsert into master products
        const { data: prod } = await supabaseAdmin
          .from('products')
          .upsert(
            {
              user_id: userId,
              title: item.title,
              description: item.body_html,
              sku: item.variants?.[0]?.sku || `SHP-${item.id}`,
              price: item.variants?.[0]?.price || 0,
              quantity: item.variants?.[0]?.inventory_quantity || 0,
              images: item.images?.map((img) => img.src) || []
            },
            { onConflict: 'sku' }
          )
          .select()
          .single();

        if (prod) {
          // Upsert listing
          await supabaseAdmin.from('listings').upsert(
            {
              product_id: prod.id,
              store_id: store.id,
              platform: 'shopify',
              external_listing_id: String(item.id),
              listing_title: item.title,
              listing_price: item.variants?.[0]?.price || 0,
              quantity: item.variants?.[0]?.inventory_quantity || 0,
              status: 'active',
              platform_url: `https://${store.domain_or_seller_id}/products/${item.handle}`
            },
            { onConflict: 'store_id,external_listing_id' }
          );
          syncedCount++;
        }
      }
    } else if (store.platform === 'ebay') {
      const ebay = new EbayService(store.access_token);
      const inventory = await ebay.getInventoryItems();

      if (inventory.inventoryItems) {
        for (const item of inventory.inventoryItems) {
          const { data: prod } = await supabaseAdmin
            .from('products')
            .upsert(
              {
                user_id: userId,
                title: item.product?.title || 'eBay Item',
                description: item.product?.description || '',
                sku: item.sku,
                price: item.availability?.pickupAtStoreDetails?.[0]?.price || 0,
                quantity: item.availability?.shipToLocationAvailability?.quantity || 0,
                images: item.product?.imageUrls || []
              },
              { onConflict: 'sku' }
            )
            .select()
            .single();

          if (prod) {
            syncedCount++;
          }
        }
      }
    }

    // Mark sync idle
    await supabaseAdmin
      .from('stores')
      .update({ sync_status: 'idle', last_synced_at: new Date().toISOString() })
      .eq('id', storeId);

    return res.json({ message: 'Store sync completed', syncedCount });
  } catch (error) {
    console.error('Store sync error:', error);
    if (req.params.storeId) {
      await supabaseAdmin.from('stores').update({ sync_status: 'failed' }).eq('id', req.params.storeId);
    }
    return res.status(500).json({ error: error.message });
  }
};
