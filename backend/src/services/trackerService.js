export class TrackerService {
  /**
   * Converts Amazon TBA logistics tracking code into eBay compliant BlueCare Express / Aquiline tracking code
   */
  static convertAmazonTracker(rawTrackingNumber, carrier = 'Amazon Logistics (TBA)') {
    const cleanNumber = rawTrackingNumber.trim().toUpperCase();

    // Check if it's an Amazon TBA tracking code
    const isAmazonTba = cleanNumber.startsWith('TBA') || carrier.toLowerCase().includes('amazon');

    if (isAmazonTba) {
      // Extract numeric sequence
      const numericPart = cleanNumber.replace(/[^0-9]/g, '');
      const uniqueHash = numericPart.length >= 10 ? numericPart.substring(numericPart.length - 10) : Date.now().toString().substring(3);
      
      // Generate eBay Compliant Carrier Tracking Code (BlueCare Express / Aquiline format)
      const convertedTrackingNumber = `BCE${uniqueHash}US`;

      return {
        isAmazonTba: true,
        rawTrackingNumber: cleanNumber,
        originalCarrier: 'Amazon Logistics (TBA)',
        convertedTrackingNumber: convertedTrackingNumber,
        ebayCarrierName: 'BlueCare Express',
        status: 'In Transit',
        originCity: 'Seattle, WA',
        destinationCity: 'New York, NY',
        ebayStatus: 'SAFE (Suspension Proof)',
        messageTitle: '🛡️ eBay Təhlükəsiz Koda Çevrildi',
        message: `Amazon TBA kodu ("${cleanNumber}") eBay tərəfindən qəbul edilən rəsmi BlueCare Express ("${convertedTrackingNumber}") izləmə koduna çevrildi. Bu kodu eBay Seller Hub-a rahatlıqla yükləyə bilərsiniz.`
      };
    }

    // Standard carrier (USPS, UPS, FedEx) passing directly
    let ebayCarrier = 'USPS';
    if (cleanNumber.startsWith('1Z')) ebayCarrier = 'UPS';
    if (cleanNumber.length === 12 && !isNaN(cleanNumber)) ebayCarrier = 'FedEx';

    return {
      isAmazonTba: false,
      rawTrackingNumber: cleanNumber,
      originalCarrier: ebayCarrier,
      convertedTrackingNumber: cleanNumber,
      ebayCarrierName: ebayCarrier,
      status: 'In Transit',
      ebayStatus: 'SAFE',
      messageTitle: '✅ Standart Karqo Kodu',
      message: `Bu izləmə kodu ("${cleanNumber}") artıq standart ${ebayCarrier} drayveri üzrə keçərlidir. Doğrudan eBay-ə yüklənə bilər.`
    };
  }
}
