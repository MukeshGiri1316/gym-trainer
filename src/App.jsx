import { useState } from "react";
import "./App.css";
import { Navbar } from "./assets/components/Nav";
import { Hero } from "./assets/sections/Hero";
import { About } from "./assets/sections/About";
import { Services } from "./assets/sections/Services";
import { Events } from "./assets/sections/Events";
import { Offers } from "./assets/sections/Offers";
import { BMI } from "./assets/sections/BMI";
import { Testimonials } from "./assets/sections/Testimonials";
import { CTA } from "./assets/sections/CTA";
import { Contact } from "./assets/sections/Contact";
import { Footer } from "./assets/components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Events />
      <Offers />
      <BMI />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
