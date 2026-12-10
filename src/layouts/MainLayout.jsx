import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function MainLayout() {
  const [motionEnabled, setMotionEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = (event) => setMotionEnabled(!event.matches);
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  const toggleMotion = () => setMotionEnabled((enabled) => !enabled);

  return (
    <div className="root public-shell" data-motion-enabled={motionEnabled}>
      <div className="site-circuit" aria-hidden="true">
        <div className="site-circuit-light" />
        <div className="circuit-track site-track-top"><span /></div>
        <div className="circuit-track site-track-right"><span /></div>
        <div className="circuit-track site-track-bottom"><span /></div>
      </div>
      <Navbar />
      <main>
        <Outlet context={{ motionEnabled, toggleMotion }} />
      </main>
      <Footer motionEnabled={motionEnabled} toggleMotion={toggleMotion} />
    </div>
  );
}
