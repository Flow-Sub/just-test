import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Apply from "./pages/Apply";
import NotFound from "./pages/NotFound";
import Marketing from "./pages/Marketing";
import SEOTraining from "./pages/marketing/SEOTraining";
import GoogleAdsBootcamp from "./pages/marketing/GoogleAdsBootcamp";
import DigitalMarketingAI from "./pages/marketing/DigitalMarketingAI";
import AmazonUae from "./pages/marketing/AmazonUae";
import AmazonFba from "./pages/marketing/AmazonFba";
import TikTokShop from "./pages/marketing/TikTokShop";
import KindlePublishing from "./pages/marketing/KindlePublishing";
import Coaching from "./pages/marketing/Coaching";
import ShopifyDropshipping from "./pages/marketing/ShopifyDropshipping";
import GlobalEcommerce from "./pages/marketing/GlobalEcommerce";
import EcommerceAnalytics from "./pages/marketing/EcommerceAnalytics";
import VideoAdsEcommerce from "./pages/marketing/VideoAdsEcommerce";
import EcommerceMarketing from "./pages/marketing/EcommerceMarketing";
import Ecommerce from "./pages/Ecommerce";
import Services from "./pages/Services";
import Certifications from "./pages/Certifications";
import About from "./pages/About";
import Location from "./pages/Location";
import BookCall from "./pages/BookCall";
import WebDevelopment from "./pages/certifications/WebDevelopment";
import KidsClub from "./pages/KidsClub";
import Trading from "./pages/Trading";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/apply" element={<Apply />} />
          
          {/* Marketing Routes */}
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/marketing/complete-seo-training" element={<SEOTraining />} />
          <Route path="/marketing/google-ads-bootcamp" element={<GoogleAdsBootcamp />} />
          <Route path="/marketing/digital-marketing-ai" element={<DigitalMarketingAI />} />
          <Route path="/marketing/amazon-uae" element={<AmazonUae />} />
          <Route path="/marketing/amazon-fba" element={<AmazonFba />} />
          <Route path="/marketing/tiktok-shop" element={<TikTokShop />} />
          <Route path="/marketing/kindle-publishing" element={<KindlePublishing />} />
          <Route path="/marketing/coaching" element={<Coaching />} />
          <Route path="/marketing/shopify-dropshipping" element={<ShopifyDropshipping />} />
          <Route path="/marketing/global-ecommerce" element={<GlobalEcommerce />} />
          <Route path="/marketing/ecommerce-analytics" element={<EcommerceAnalytics />} />
          <Route path="/marketing/video-ads-ecommerce" element={<VideoAdsEcommerce />} />
          <Route path="/marketing/ecommerce-marketing" element={<EcommerceMarketing />} />
          
          {/* E-Commerce Routes */}
          <Route path="/ecommerce" element={<Ecommerce />} />
          
          {/* Service Routes */}
          <Route path="/services" element={<Services />} />
          
          {/* Certification Routes */}
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/certifications/web-development" element={<WebDevelopment />} />
          
          {/* Other Main Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/location" element={<Location />} />
          <Route path="/book-call" element={<BookCall />} />
          
          {/* Kids and Trading Routes */}
          <Route path="/kids-club" element={<KidsClub />} />
          <Route path="/trading" element={<Trading />} />
          
          {/* Catch-All Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;