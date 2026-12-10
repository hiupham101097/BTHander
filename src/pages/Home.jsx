import React from "react";
import { useOutletContext } from "react-router-dom";
import Hero from "../components/sections/Hero.jsx";
import TechShowcase from "../components/sections/TechShowcase.jsx";
import Stats from "../components/sections/Stats.jsx";
import Projects from "../components/sections/Projects.jsx";
import FreeApps from "../components/sections/FreeApps.jsx";
import Products from "../components/sections/Products.jsx";
import Team from "../components/sections/Team.jsx";
import Contact from "../components/sections/Contact.jsx";

export default function Home() {
  const { motionEnabled, toggleMotion } = useOutletContext();

  return (
    <div className="home-page">
      <Hero playing={motionEnabled} toggleMotion={toggleMotion} />
      <TechShowcase />
      <Stats />
      <Projects />
      <Products />
      <Contact />
      <Team />
      <FreeApps />
    </div>
  );
}

