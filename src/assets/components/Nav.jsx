import { useEffect, useState } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { GiHamburgerMenu } from "react-icons/gi";

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["About", "Services", "Events", "Offers", "BMI", "Contact"];

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Top Strip */}
      <div className="w-full bg-dark text-text text-xs border-b border-gold-border">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FiPhone className="text-gold text-sm" />
              <span className="tracking-wide">+91 98765 43210</span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <FiMail className="text-gold text-sm" />
              <span className="tracking-wide">coach@elitefit.com</span>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {[FaInstagram, FaYoutube, FaFacebookF].map((Icon, i) => (
              <button
                key={i}
                className="text-text/70 hover:text-gold transition-colors text-sm cursor-pointer"
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className={`fixed left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-dark/80 backdrop-blur-md shadow-lg top-0" : "bg-transparent top-10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-4">
          {/* Logo */}
          <div className="font-display text-2xl tracking-[0.25em] text-text">
            ELITE<span className="text-gold">FIT</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="text-sm uppercase tracking-wider text-text/80 hover:text-gold transition-colors cursor-pointer"
              >
                {l}
              </button>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => scrollTo("Contact")}
            className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 text-[11px] uppercase tracking-wider bg-gold text-dark hover:opacity-90 transition cursor-pointer"
          >
            Book Session
          </button>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-text text-2xl z-[1001]"
          >
            {menuOpen ? <RxCross2 /> : <GiHamburgerMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}

      {/* Overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[999] bg-dark/80 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-sm z-[1000] bg-charcoal/80 transform transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gold-border">
            <div className="font-display text-xl tracking-[0.25em] text-text">
              ELITE<span className="text-gold">FIT</span>
            </div>

            <button
              onClick={() => setMenuOpen(false)}
              className="text-text text-xl"
            >
              <RxCross2 />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-6 px-6 py-8">
            {navLinks.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="text-left text-base uppercase tracking-wider text-text/80 hover:text-gold transition-all hover:translate-x-1"
              >
                {l}
              </button>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* CTA */}
          <div className="px-6 pb-8 flex flex-col gap-4">
            <button
              onClick={() => scrollTo("Contact")}
              className="w-full py-3 bg-gold text-dark uppercase tracking-wider hover:opacity-90 transition"
            >
              Book Session
            </button>

            <button
              onClick={() => scrollTo("Services")}
              className="w-full py-3 border border-gold text-gold uppercase tracking-wider hover:bg-gold-dim transition"
            >
              View Programs
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
