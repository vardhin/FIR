import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import ChatSection from "./components/ChatSection";
import ReportSection from "./components/ReportSection";
import Footer from "./components/Footer";

function App() {
  const [firReport, setFirReport] = useState(null);

  return (
    <div className="min-h-screen bg-[#050510] bg-grid">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <ChatSection onFIRReady={setFirReport} />
      <ReportSection report={firReport} />
      <Footer />
    </div>
  );
}

export default App;
