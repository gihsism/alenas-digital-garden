import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RouteMeta from "./components/RouteMeta";
import Index from "./pages/Index";
import IFRS18Analysis from "./pages/IFRS18Analysis";
import IFRSdisclosurechecklist from "./pages/IFRSdisclosurechecklist";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export const AppRoutes = () => (
  <>
    <RouteMeta />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/IFRS18analysis" element={<IFRS18Analysis />} />
      <Route path="/IFRSdisclosurechecklist" element={<IFRSdisclosurechecklist />} />
      <Route path="/disclosurechecklistIFRS" element={<IFRSdisclosurechecklist />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export const AppProviders = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
