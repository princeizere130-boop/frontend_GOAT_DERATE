
import { Outlet, Route, Routes } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import {
  Home,
  PlayerProfile,
  Comparison,
  Achievements,
  Statistics,
  MatchCenter,
  News,
  FanZone,
  QuizChallenges,
  VideosHighlights,
  AboutUs,
  NotFound,
} from "./pages/Pages";

function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/players/:player" element={<PlayerProfile />} />
        <Route path="/comparison" element={<Comparison />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/match-center" element={<MatchCenter />} />
        <Route path="/news" element={<News />} />
        <Route path="/fan-zone" element={<FanZone />} />
        <Route path="/quiz" element={<QuizChallenges />} />
        <Route path="/videos" element={<VideosHighlights />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
