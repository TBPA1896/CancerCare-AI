import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CancerLandscape from "./pages/CancerLandscape";
import RiskPrediction from "./pages/RiskPrediction";
import CancerType from "./pages/CancerType";
import TreatmentSurvival from "./pages/TreatmentSurvival";
import Segmentation from "./pages/Segmentation";
import RecurrencePathways from "./pages/RecurrencePathways";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/landscape" element={<CancerLandscape />} />
            <Route path="/risk" element={<RiskPrediction />} />
            <Route path="/cancer-type" element={<CancerType />} />
            <Route path="/treatment" element={<TreatmentSurvival />} />
            <Route path="/segmentation" element={<Segmentation />} />
            <Route path="/recurrence" element={<RecurrencePathways />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
