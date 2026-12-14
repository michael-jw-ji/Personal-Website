import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import MonoSite from "./components/flight/MonoSite";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<MonoSite />}>
            <Route path="/" element={<Index />} />
            {/* One page; the old page addresses land on their section. */}
            <Route path="/career" element={<Index />} />
            <Route path="/badminton" element={<Index />} />
            <Route path="/contact" element={<Index />} />
            <Route path="/extras" element={<Navigate to="/badminton" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          {/* The redesign was reviewed under /testing; old links land on
              the same page at its real address. */}
          <Route path="/testing" element={<Navigate to="/" replace />} />
          <Route
            path="/testing/career"
            element={<Navigate to="/career" replace />}
          />
          <Route
            path="/testing/extras"
            element={<Navigate to="/badminton" replace />}
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
