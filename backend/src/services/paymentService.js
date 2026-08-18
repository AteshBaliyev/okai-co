import { supabaseAdmin } from '../config/supabaseClient.js';

export class PaymentService {
  static plans = {
    standard: {
      id: 'standard',
      name: 'Standard Paket',
      price: 29,
      currency: 'USD',
      billingPeriod: 'aylıq',
      features: [
        'Məhsul və VERO Analizi',
        'Qiymət Müqayisəsi',
        '50 AI Generasiya / ay',
        'Shopify Avto-Sinxronizasiya'
      ]
    },
    premium: {
      id: 'premium',
      name: 'Premium VIP Paket',
      price: 79,
      currency: 'USD',
      billingPeriod: 'aylıq',
      features: [
        'Bütün Standard Xüsusiyyətlər',
        '🎥 10 Videolu Masterclass Təlim Dərsləri',
        '📦 3PL Anbar & Lokasiya Problemlərinin Həlli',
        'Limitsiz AI Generasiya & VERO Qalxanı',
        'Meta Ads Scaling AI Agent',
        'Öncəlikli 24/7 Dəstək'
      ]
    }
  };

  /**
   * Process payment checkout and upgrade profile subscription plan
   */
  static async processSubscriptionCheckout(userId, planId, paymentDetails = {}) {
    if (!planId || !this.plans[planId]) {
      throw new Error('Yanlış paket seçimi');
    }

    const plan = this.plans[planId];

    // In production, integrate Stripe SDK: stripe.checkout.sessions.create(...)
    // Process successful charge simulation
    const transactionId = `TX-PAY-${Date.now()}`;

    // Upgrade user profile plan_tier in Supabase
    if (userId) {
      await supabaseAdmin
        .from('profiles')
        .update({
          plan_tier: planId,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);
    }

    return {
      success: true,
      transactionId,
      planTier: planId,
      planName: plan.name,
      amountPaid: `$${plan.price}`,
      message: `Təbrik edirik! ${plan.name} paketiniz aktivləşdirildi.`
    };
  }

  /**
   * Returns list of 10 Premium Academy Video Tutorials
   */
  static getAcademyLessons() {
    return [
      {
        id: 1,
        title: '1. eBay Dropshipping Baza və Mağaza Quraşdırılması',
        duration: '18:45',
        category: 'A-dan Z-yə Mağaza',
        isPremium: false,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'eBay satıcı hesabının düzgün konfiqurasiyası və suspend önləyici parametr parametrləri.'
      },
      {
        id: 2,
        title: '2. Amazon-dan Qazanc Gətirən Məhsulların Tapılması',
        duration: '24:10',
        category: 'Məhsul Axtarışı',
        isPremium: false,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'High-Demand / Low-Competition e-ticarət məhsullarının aşkarlanması.'
      },
      {
        id: 3,
        title: '3. eBay VERO Brend Təhlükəsizliyi və Qara Siyahı Qorunması',
        duration: '15:30',
        category: 'Təhlükəsizlik',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Müəllif hüququ xəbərdarlıqlarından yayınmaq və Supabase VERO qara siyahısından istifadə.'
      },
      {
        id: 4,
        title: '4. Amazon TBA İzləmə Kodlarının BlueCare Express-ə Konvertasiyası',
        duration: '12:15',
        category: 'Logistika',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'TBA suspend-lərinin qarşısını alan karqo masking alqoritmi.'
      },
      {
        id: 5,
        title: '5. 3PL ABŞ Anbar & Tax-Free Lokasiya Problemlərinin Həlli',
        duration: '22:40',
        category: 'Anbar & Lokasiya',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'ABŞ vergisiz (Delaware/Oregon) 3PL anbar ünvanlarının normallaşdırılması.'
      },
      {
        id: 6,
        title: '6. 15 Dəqiqəyə Shopify Liquid Mağaza Yaradılması və ZIP İdxalı',
        duration: '19:50',
        category: 'Shopify Builder',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Okai.co AI Builder vasitəsilə 4 saatlıq mağaza qurma işini 15 dəqiqəyə endirmək.'
      },
      {
        id: 7,
        title: '7. Meta Ads (Facebook & Instagram) Kampaniyalarının Scaling Olunması',
        duration: '31:20',
        category: 'Meta Ads',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'ROAS > 3.5x verən UGC video kreativləri və CBO büdcə scaling qaydaları.'
      },
      {
        id: 8,
        title: '8. Retargeting Funnel: Səbətə Əlavə Edənləri Satışa Çevirmək',
        duration: '16:05',
        category: 'Meta Ads',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: '70% Cold, 20% Warm, 10% Hot audience bölüşdürülməsi.'
      },
      {
        id: 9,
        title: '9. Multi-Platform Qiymətləndirmə və Net Mənfəət Marşasının Artırılması',
        duration: '14:30',
        category: 'Qiymətləndirmə',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Walmart, Amazon və AliExpress qiymət fərqlərindən maksimum xalis gəlir.'
      },
      {
        id: 10,
        title: '10. Avtomatlaşdırılmış Mərkəzi Stok Sinxronizasiyası',
        duration: '20:12',
        category: 'Avtomatlaşdırma',
        isPremium: true,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: 'Shopify və eBay stoklarının vahid mərkəzdən avto-guard rejimində idarəsi.'
      }
    ];
  }

  /**
   * Warehouse & Location Problem Solver Tool
   */
  static solveWarehouseLocationIssue(rawAddress, destinationCountry = 'US') {
    const addressUpper = rawAddress.trim().toUpperCase();

    // Detect Tax-Free States
    const isTaxFreeState = addressUpper.includes('DE') || addressUpper.includes('DELAWARE') || 
                           addressUpper.includes('OR') || addressUpper.includes('OREGON') ||
                           addressUpper.includes('NH') || addressUpper.includes('NEW HAMPSHIRE');

    const recommendedWarehouse = isTaxFreeState
      ? 'Delaware Tax-Free Logistics Hub (#DE-3PL-982)'
      : 'Oregon Primary International Fulfillment Center (#OR-3PL-441)';

    return {
      originalAddress: rawAddress,
      destinationCountry,
      isTaxFreeState,
      suggestedTaxFreeWarehouse: recommendedWarehouse,
      addressNormalized: `${rawAddress.toUpperCase()} - STE 100-3PL`,
      taxExemptionStatus: isTaxFreeState ? '0% Sales Tax Exemption Applied' : 'Standard State Tax',
      routingRecommendation: 'Karqo çatdırılma dərəcəsini sürətləndirmək üçün 3PL ünvan formatı tətbiq olundu.'
    };
  }
}
