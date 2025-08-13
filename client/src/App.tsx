import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { initializeAnalytics, trackPageView } from "@/lib/analytics";

// Import pages
import Home from "@/pages/home";
import Inventory from "@/pages/inventory";
import VehicleDetail from "@/pages/vehicle-detail";
import Dealerships from "@/pages/dealerships";
import AddDealership from "@/pages/add-dealership";
import States from "@/pages/states";
import StateDetail from "@/pages/state-detail";
import USA from "@/pages/usa";
import Contact from "@/pages/contact";
import Financing from "@/pages/financing";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import ThankYou from "@/pages/thank-you";
import PublishingPolicy from "@/pages/publishing-policy";
import FeedbackPolicy from "@/pages/feedback-policy";
import CorrectionsPolicy from "@/pages/corrections-policy";
import DiversityPolicy from "@/pages/diversity-policy";
import EthicsPolicy from "@/pages/ethics-policy";
import StaffingReport from "@/pages/staffing-report";
import FAQ from "@/pages/faq";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // Scroll to top immediately when route changes
    window.scrollTo(0, 0);
    
    // Also ensure smooth scroll behavior for better UX
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Track page view with analytics
    const pageTitle = document.title || getPageTitleFromPath(location);
    trackPageView(location, pageTitle);
  }, [location]);

  return null;
}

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
        return `${pathSegments[1].replace(/-/g, ' ')} Vehicle - EVolution MSV`;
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
      return 'FAQ - EVolution MSV';
    
    case 'usa':
      return 'USA Coverage - EVolution MSV';
    
    case 'add-dealership':
      return 'Become a Dealer - EVolution MSV';
    
    case 'thank-you':
      return 'Thank You - EVolution MSV';
    
    default:
      return `${pathSegments[0].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - EVolution MSV`;
  }
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Google Tag Manager (noscript) - Updated with correct GTM ID */}
      <noscript>
        <iframe 
          src="https://www.googletagmanager.com/ns.html?id=GTM-KGG4MSSS"
          height="0" 
          width="0" 
          style={{display:"none", visibility:"hidden"}}
        />
      </noscript>
      
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/inventory" component={Inventory} />
          <Route path="/inventory/:slug" component={VehicleDetail} />
          <Route path="/dealerships" component={Dealerships} />
          <Route path="/add-dealership" component={AddDealership} />
          <Route path="/states" component={States} />
          <Route path="/states/:slug" component={StateDetail} />
          <Route path="/usa" component={USA} />
          <Route path="/contact" component={Contact} />
          <Route path="/financing" component={Financing} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={TermsOfService} />
          <Route path="/thank-you" component={ThankYou} />
          <Route path="/publishing-policy" component={PublishingPolicy} />
          <Route path="/feedback-policy" component={FeedbackPolicy} />
          <Route path="/corrections-policy" component={CorrectionsPolicy} />
          <Route path="/diversity-policy" component={DiversityPolicy} />
          <Route path="/ethics-policy" component={EthicsPolicy} />
          <Route path="/staffing-report" component={StaffingReport} />
          <Route path="/faq" component={FAQ} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Initialize analytics when app loads
  useEffect(() => {
    initializeAnalytics();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
