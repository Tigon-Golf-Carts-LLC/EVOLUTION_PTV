import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { trackPageView } from '../lib/analytics';

// Hook to automatically track page views when routes change
export const useAnalytics = () => {
  const [location] = useLocation();
  const prevLocationRef = useRef<string>(location);
  
  useEffect(() => {
    // Track page view when location changes
    if (location !== prevLocationRef.current) {
      // Get page title from document or create meaningful title
      const pageTitle = document.title || getPageTitleFromPath(location);
      
      // Track the page view
      trackPageView(location, pageTitle);
      
      // Update the ref
      prevLocationRef.current = location;
      
      // Scroll to top on route change
      window.scrollTo(0, 0);
    }
  }, [location]);

  return location;
};

// Helper function to generate meaningful page titles from paths
const getPageTitleFromPath = (path: string): string => {
  const pathSegments = path.split('/').filter(Boolean);
  
  if (pathSegments.length === 0) {
    return 'EVolution MSV - Medium Speed Vehicles';
  }
  
  // Handle specific routes
  switch (pathSegments[0]) {
    case 'inventory':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace('-', ' ')} Vehicles - EVolution MSV`;
      }
      return 'Vehicle Inventory - EVolution MSV';
    
    case 'vehicles':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace(/-/g, ' ')} - EVolution MSV`;
      }
      return 'Vehicles - EVolution MSV';
    
    case 'dealerships':
      return 'Find Dealers - EVolution MSV';
    
    case 'states':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace(/-/g, ' ')} Dealers - EVolution MSV`;
      }
      return 'State Dealers - EVolution MSV';
    
    case 'financing':
      return 'Vehicle Financing - EVolution MSV';
    
    case 'contact':
      return 'Contact Us - EVolution MSV';
    
    case 'faq':
      return 'Frequently Asked Questions - EVolution MSV';
    
    case 'usa':
      return 'USA Coverage - EVolution MSV';
    
    case 'add-dealership':
      return 'Become a Dealer - EVolution MSV';
    
    case 'thank-you':
      return 'Thank You - EVolution MSV';
    
    case 'privacy-policy':
      return 'Privacy Policy - EVolution MSV';
    
    case 'terms-of-service':
      return 'Terms of Service - EVolution MSV';
    
    case 'ethics-policy':
      return 'Ethics Policy - EVolution MSV';
    
    default:
      // Capitalize and format unknown paths
      return `${pathSegments[0].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - EVolution MSV`;
  }
};

// Analytics context hook for triggering events
export const useAnalyticsEvents = () => {
  return {
    trackVehicleInterest: (vehicleName: string, vehiclePrice: number, action: string) => {
      import('../lib/analytics').then(({ trackVehicleInterest }) => {
        trackVehicleInterest(vehicleName, vehiclePrice, action);
      });
    },
    
    trackContactForm: (formType: string, vehicleName?: string) => {
      import('../lib/analytics').then(({ trackContactForm }) => {
        trackContactForm(formType, vehicleName);
      });
    },
    
    trackFinancingCalculator: (vehiclePrice: number, monthlyPayment: number, creditScore: string) => {
      import('../lib/analytics').then(({ trackFinancingCalculator }) => {
        trackFinancingCalculator(vehiclePrice, monthlyPayment, creditScore);
      });
    },
    
    trackDealerSearch: (state: string, city?: string) => {
      import('../lib/analytics').then(({ trackDealerSearch }) => {
        trackDealerSearch(state, city);
      });
    },
    
    trackExternalLink: (url: string, vehicleName: string) => {
      import('../lib/analytics').then(({ trackExternalLink }) => {
        trackExternalLink(url, vehicleName);
      });
    },
    
    trackPhoneCall: (phoneNumber: string, source: string) => {
      import('../lib/analytics').then(({ trackPhoneCall }) => {
        trackPhoneCall(phoneNumber, source);
      });
    },
    
    trackVehicleView: (vehicle: any) => {
      import('../lib/analytics').then(({ trackVehicleView }) => {
        trackVehicleView(vehicle);
      });
    },
    
    trackSiteSearch: (searchTerm: string, resultCount: number) => {
      import('../lib/analytics').then(({ trackSiteSearch }) => {
        trackSiteSearch(searchTerm, resultCount);
      });
    },
    
    trackConversion: (conversionType: string, value?: number, vehicleName?: string) => {
      import('../lib/analytics').then(({ trackConversion }) => {
        trackConversion(conversionType, value, vehicleName);
      });
    }
  };
};