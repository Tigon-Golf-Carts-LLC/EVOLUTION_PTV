// EVolution MSV Analytics Utilities
// Google Tag Manager and Google Analytics integration

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize analytics tracking
export const initializeAnalytics = () => {
  // Initialize dataLayer for GTM
  window.dataLayer = window.dataLayer || [];
  
  // GTM is automatically initialized via the script tags in index.html
  console.log('Analytics initialized: GTM and GA4 ready');
};

// Enhanced page view tracking for single-page applications
export const trackPageView = (pagePath: string, pageTitle?: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 page view
  if (window.gtag) {
    window.gtag('config', 'G-B0H0DKCEFE', {
      page_path: pagePath,
      page_title: pageTitle || document.title
    });
  }

  // Google Tag Manager custom event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
      page_title: pageTitle || document.title,
      timestamp: new Date().toISOString()
    });
  }
};

// Vehicle interest tracking
export const trackVehicleInterest = (vehicleName: string, vehiclePrice: number, action: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'vehicle_interest', {
      event_category: 'Vehicle',
      event_label: vehicleName,
      value: vehiclePrice,
      custom_parameters: {
        vehicle_name: vehicleName,
        vehicle_price: vehiclePrice,
        action: action
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'vehicle_interest',
      vehicle_name: vehicleName,
      vehicle_price: vehiclePrice,
      action: action,
      timestamp: new Date().toISOString()
    });
  }
};

// Contact form tracking
export const trackContactForm = (formType: string, vehicleName?: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'contact_form_submit', {
      event_category: 'Lead Generation',
      event_label: formType,
      custom_parameters: {
        form_type: formType,
        vehicle_name: vehicleName || 'general'
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'contact_form_submit',
      form_type: formType,
      vehicle_name: vehicleName || 'general',
      timestamp: new Date().toISOString()
    });
  }
};

// Financing calculator usage
export const trackFinancingCalculator = (vehiclePrice: number, monthlyPayment: number, creditScore: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'financing_calculator_use', {
      event_category: 'Financing',
      event_label: creditScore,
      value: vehiclePrice,
      custom_parameters: {
        vehicle_price: vehiclePrice,
        monthly_payment: monthlyPayment,
        credit_score: creditScore
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'financing_calculator_use',
      vehicle_price: vehiclePrice,
      monthly_payment: monthlyPayment,
      credit_score: creditScore,
      timestamp: new Date().toISOString()
    });
  }
};

// Dealer locator usage
export const trackDealerSearch = (state: string, city?: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'dealer_search', {
      event_category: 'Dealer Locator',
      event_label: state,
      custom_parameters: {
        state: state,
        city: city || 'all'
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'dealer_search',
      state: state,
      city: city || 'all',
      timestamp: new Date().toISOString()
    });
  }
};

// External link tracking (to tigongolfcarts.com)
export const trackExternalLink = (url: string, vehicleName: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'click', {
      event_category: 'External Link',
      event_label: vehicleName,
      custom_parameters: {
        link_url: url,
        vehicle_name: vehicleName,
        destination: 'tigongolfcarts.com'
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'external_link_click',
      link_url: url,
      vehicle_name: vehicleName,
      destination: 'tigongolfcarts.com',
      timestamp: new Date().toISOString()
    });
  }
};

// Phone call tracking
export const trackPhoneCall = (phoneNumber: string, source: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'phone_call', {
      event_category: 'Contact',
      event_label: source,
      custom_parameters: {
        phone_number: phoneNumber,
        source: source
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'phone_call_click',
      phone_number: phoneNumber,
      source: source,
      timestamp: new Date().toISOString()
    });
  }
};

// E-commerce-style vehicle view tracking
export const trackVehicleView = (vehicle: any) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 enhanced ecommerce
  if (window.gtag) {
    window.gtag('event', 'view_item', {
      currency: 'USD',
      value: vehicle.price,
      items: [
        {
          item_id: vehicle.id,
          item_name: vehicle.name,
          item_category: vehicle.category,
          item_category2: vehicle.series,
          price: vehicle.price,
          quantity: 1
        }
      ]
    });
  }

  // Google Tag Manager enhanced tracking
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'view_item',
      ecommerce: {
        currency: 'USD',
        value: vehicle.price,
        items: [
          {
            item_id: vehicle.id,
            item_name: vehicle.name,
            item_category: vehicle.category,
            item_category2: vehicle.series,
            price: vehicle.price,
            quantity: 1
          }
        ]
      },
      timestamp: new Date().toISOString()
    });
  }
};

// Search functionality tracking
export const trackSiteSearch = (searchTerm: string, resultCount: number) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 event
  if (window.gtag) {
    window.gtag('event', 'search', {
      search_term: searchTerm,
      custom_parameters: {
        search_term: searchTerm,
        result_count: resultCount
      }
    });
  }

  // Google Tag Manager event
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'site_search',
      search_term: searchTerm,
      result_count: resultCount,
      timestamp: new Date().toISOString()
    });
  }
};

// Enhanced conversion tracking
export const trackConversion = (conversionType: string, value?: number, vehicleName?: string) => {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 conversion
  if (window.gtag) {
    window.gtag('event', 'conversion', {
      event_category: 'Conversion',
      event_label: conversionType,
      value: value,
      custom_parameters: {
        conversion_type: conversionType,
        vehicle_name: vehicleName
      }
    });
  }

  // Google Tag Manager conversion
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'conversion',
      conversion_type: conversionType,
      conversion_value: value,
      vehicle_name: vehicleName,
      timestamp: new Date().toISOString()
    });
  }
};