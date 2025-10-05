import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Docs from "./pages/Docs"
import Exchange from "./pages/Exchange"
import WaitlistForm from "./pages/waitlist";
import SuiverAdmin from "./dashboard/index";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
         <Route path="/whitepaper" element={<Docs/>}/>
         <Route path="/exchange" element={<Exchange/>}/>
         <Route path="/waitlist" element={<WaitlistForm/>}/>
         <Route path='/dashboard' element={<SuiverAdmin/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
