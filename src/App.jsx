import React from "react";
import NavbarComponent from "./components/Navbar";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import TeamSection from "./components/TeamSection";
import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <NavbarComponent />
      <Hero/>
      <Packages/>
      <TeamSection/>
      <Subscribe/>
      <Footer/>
    </>
  );
}

export default App;
