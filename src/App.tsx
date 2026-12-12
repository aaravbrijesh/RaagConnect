import RouteSeo from "./components/RouteSeo";
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Admin from "./pages/Admin";
import Settings from "./pages/Settings";
import SelectRole from "./pages/SelectRole";
import CreateArtistProfile from "./pages/CreateArtistProfile";
import CreateEvent from "./pages/CreateEvent";
import SelectArtistForEvent from "./pages/SelectArtistForEvent";
import CreateArtistForEvent from "./pages/CreateArtistForEvent";
import ArtistDetail from "./pages/ArtistDetail";
import About from "./pages/About";
import Classes from "./pages/Classes";
import CreateClass from "./pages/CreateClass";
import ClassDetail from "./pages/ClassDetail";
import Tools from "./pages/Tools";
import RaagHistory from "./pages/RaagHistory";
import Knowledge from "./pages/Knowledge";
import OAuthConsent from "./pages/OAuthConsent";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancelled from "./pages/PaymentCancelled";
import NotFound from "./pages/NotFound";
import Practice from "./pages/practice/Practice";
import PracticeExercise from "./pages/practice/PracticeExercise";
import AlaapPractice from "./pages/practice/AlaapPractice";
import Bandishes from "./pages/practice/Bandishes";
import BandishPractice from "./pages/practice/BandishPractice";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider delayDuration={0}>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <RouteSeo />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/artists/:id" element={<ArtistDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/events/create" element={<CreateEvent />} />
            <Route path="/events/create/selectartist" element={<SelectArtistForEvent />} />
            <Route path="/events/create/createartist" element={<CreateArtistForEvent />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/about" element={<About />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/classes/create" element={<CreateClass />} />
            <Route path="/classes/:id" element={<ClassDetail />} />
            <Route path="/raag-detector" element={<Tools />} />
            <Route path="/raag-detector/history" element={<RaagHistory />} />
            <Route path="/tools" element={<Navigate to="/raag-detector" replace />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-cancelled" element={<PaymentCancelled />} />
            <Route path="/select-role" element={<SelectRole />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/create-artist-profile" element={<CreateArtistProfile />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/alaap" element={<AlaapPractice />} />
            <Route path="/practice/bandish/:id" element={<BandishPractice />} />
            <Route path="/practice/:exercise" element={<PracticeExercise />} />
            <Route path="/bandishes" element={<Bandishes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
