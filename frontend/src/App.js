import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";
import Home from "@/pages/Home";
import Scanner from "@/pages/Scanner";
import Results from "@/pages/Results";
import History from "@/pages/History";
import Quiz from "@/pages/Quiz";
import About from "@/pages/About";
import Checklist from "@/pages/Checklist";

const ScrollTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <div className="App relative min-h-screen bg-[#0F172A] text-white overflow-x-hidden">
      <BrowserRouter>
        <ScrollTop />
        <BackgroundFX />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scanner" element={<Scanner />} />
            <Route path="/results" element={<Results />} />
            <Route path="/results/:id" element={<Results />} />
            <Route path="/history" element={<History />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/checklist" element={<Checklist />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
        <Toaster theme="dark" position="top-center" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
