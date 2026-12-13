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
import Artists from "./pages/Artists";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Classes from "./pages/Classes";
import CreateClass from "./pages/CreateClass";
import ClassDetail from "./pages/ClassDetail";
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

import Progress from './pages/learning/Progress';
import Raags from './pages/library/Raags';
import RaagDetail from './pages/library/RaagDetail';
import Songs from './pages/library/Songs';
import SongDetail from './pages/library/SongDetail';
import FindRaag from './pages/library/FindRaag';
import ClassHub from './pages/learning/ClassHub';
import ClassWorkspace from './pages/learning/ClassWorkspace';
import Teacher from './pages/learning/Teacher';
import TeacherReference from './pages/learning/TeacherReference';
import RecordingReview from './pages/learning/RecordingReview';
import Parent from './pages/learning/Parent';
import SongReview from './pages/learning/SongReview';
import Circles from './pages/learning/Circles';
import Plans from './pages/learning/Plans';
import ImitateTeacher from './pages/practice/ImitateTeacher';
import PracticeSync from './components/learning/PracticeSync';
import SiteFooter from './components/SiteFooter';
import FullPracticeAccess from './components/practice/PracticeAccess';
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider delayDuration={0}>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <RouteSeo />
          <PracticeSync />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/artists/:id" element={<ArtistDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/events/create" element={<CreateEvent />} />
            <Route path="/events/create/selectartist" element={<SelectArtistForEvent />} />
            <Route path="/events/create/createartist" element={<CreateArtistForEvent />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/my-class" element={<Navigate to="/class-hub" replace />} />
            <Route path="/signin" element={<Navigate to="/login" replace />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/classes/create" element={<CreateClass />} />
            <Route path="/classes/:id" element={<ClassDetail />} />
            <Route path="/raag-detector" element={<Navigate to="/find-raag" replace />} />
            <Route path="/raag-detector/history" element={<Navigate to="/find-raag" replace />} />
            <Route path="/tools" element={<Navigate to="/find-raag" replace />} />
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
            <Route path="/practice/alaap" element={<FullPracticeAccess><AlaapPractice /></FullPracticeAccess>} />
            <Route path="/practice/bandish/:id" element={<FullPracticeAccess><BandishPractice /></FullPracticeAccess>} />
            <Route path="/practice/imitate" element={<FullPracticeAccess><ImitateTeacher /></FullPracticeAccess>} />
            <Route path="/practice/imitate/:id" element={<FullPracticeAccess><ImitateTeacher /></FullPracticeAccess>} />
            <Route path="/practice/:exercise" element={<PracticeExercise />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/raags" element={<Raags />} />
            <Route path="/raags/:slug" element={<RaagDetail />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/songs/:id" element={<SongDetail />} />
            <Route path="/find-raag" element={<FindRaag />} />
            <Route path="/class-hub" element={<ClassHub />} />
            <Route path="/class-hub/:id" element={<ClassWorkspace />} />
            <Route path="/teacher" element={<Teacher />} />
            <Route path="/teacher/reference/:id" element={<TeacherReference />} />
            <Route path="/teacher/song-review" element={<SongReview />} />
            <Route path="/recordings/:id" element={<RecordingReview />} />
            <Route path="/parent" element={<Parent />} />
            <Route path="/circles" element={<Circles />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/bandishes" element={<FullPracticeAccess><Bandishes /></FullPracticeAccess>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <SiteFooter />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
