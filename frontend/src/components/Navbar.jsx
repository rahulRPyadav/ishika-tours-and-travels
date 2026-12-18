
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  Compass,
  Car,
  ArrowRight,
  MapPin,
} from "lucide-react";
import logo from "../assets/logo.webp";

const Navbar = () => {
  const location = useLocation();

  const routeKey = `${location.pathname}${location.search}`;

  const [mobileMenuRoute, setMobileMenuRoute] = useState(null);
  const [servicesMenuRoute, setServicesMenuRoute] = useState(null);

  const isMobileMenuOpen = mobileMenuRoute === routeKey;
  const isServicesOpen = servicesMenuRoute === routeKey;

  const isActive = (path) => location.pathname === path;

  const isToursActive =
    location.pathname === "/tours" ||
    location.pathname.startsWith("/tours/");

  const isCabsActive =
    location.pathname === "/cabs" ||
    location.pathname.startsWith("/cabs/");

  const isServicesActive = isToursActive || isCabsActive;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenus = () => {
    setMobileMenuRoute(null);
    setServicesMenuRoute(null);
  };

  return (
    <header className="w-full font-sans sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="hidden sm:block bg-[#071923] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:+917891604638"
              className="flex items-center gap-2 text-[11px] font-semibold hover:text-[#6ED3C5] transition"
            >
              <Phone size={13} className="text-[#34A99D]" />
              +91 7891604638
            </a>

            <a
              href="mailto:ishika.travels4379@gmail.com"
              className="hidden md:flex items-center gap-2 text-[11px] font-semibold hover:text-[#6ED3C5] transition"
            >
              <Mail size={13} className="text-[#E5CB90]" />
              ishika.travels4379@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-300">
            <Sparkles size={13} className="text-[#34A99D]" />
            <span>Explore Rajasthan With Comfort & Care</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="relative bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[76px] sm:h-[84px] flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMenus}
              className="flex items-center gap-3 group shrink-0"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center p-1.5 overflow-hidden group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                <img
                  src={logo}
                  alt="Ishika Tour & Travels"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="hidden sm:block">
                <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-tight">
                  Ishika Tour
                  <span className="text-[#34A99D]"> & Travels</span>
                </h2>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 mt-1">
                  Your Journey, Our Priority
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.slice(0, 1).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenus}
                  className={`relative py-3 text-xs xl:text-sm font-extrabold transition-colors ${
                    isActive(link.path)
                      ? "text-[#34A99D]"
                      : "text-slate-600 hover:text-[#34A99D]"
                  }`}
                >
                  {link.name}

                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] rounded-full bg-[#34A99D]" />
                  )}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div
                className="relative py-5"
                onMouseEnter={() => setServicesMenuRoute(routeKey)}
                onMouseLeave={() => setServicesMenuRoute(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setServicesMenuRoute((prev) =>
                      prev === routeKey ? null : routeKey
                    )
                  }
                  aria-expanded={isServicesOpen}
                  className={`relative flex items-center gap-1.5 py-3 text-xs xl:text-sm font-extrabold transition-colors ${
                    isServicesActive || isServicesOpen
                      ? "text-[#34A99D]"
                      : "text-slate-600 hover:text-[#34A99D]"
                  }`}
                >
                  Services

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />

                  {isServicesActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] rounded-full bg-[#34A99D]" />
                  )}
                </button>

                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 w-72 bg-white rounded-2xl border border-slate-100 shadow-2xl p-2.5 transition-all duration-200 origin-top ${
                    isServicesOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="px-3 py-2 mb-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-black">
                      Explore Our Services
                    </p>
                  </div>

                  <Link
                    to="/tours"
                    onClick={closeMenus}
                    className={`flex items-center gap-3 p-3 rounded-xl transition group ${
                      isToursActive ? "bg-[#EFFAF7]" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#34A99D]/10 flex items-center justify-center text-[#34A99D] group-hover:bg-[#34A99D] group-hover:text-white transition">
                      <Compass size={19} />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs font-black text-slate-800">
                        Our Tours
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1 font-medium">
                        Explore Rajasthan destinations
                      </p>
                    </div>

                    <ArrowRight size={15} className="text-slate-300 group-hover:text-[#34A99D] group-hover:translate-x-1 transition" />
                  </Link>

                  <Link
                    to="/cabs"
                    onClick={closeMenus}
                    className={`flex items-center gap-3 p-3 rounded-xl transition group ${
                      isCabsActive ? "bg-amber-50" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition">
                      <Car size={19} />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs font-black text-slate-800">
                        Cab Services
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1 font-medium">
                        Local & outstation travel
                      </p>
                    </div>

                    <ArrowRight size={15} className="text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenus}
                  className={`relative py-3 text-xs xl:text-sm font-extrabold transition-colors ${
                    isActive(link.path)
                      ? "text-[#34A99D]"
                      : "text-slate-600 hover:text-[#34A99D]"
                  }`}
                >
                  {link.name}

                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] rounded-full bg-[#34A99D]" />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="flex items-center gap-3">
              <Link
                to="/tours"
                onClick={closeMenus}
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#458393] to-[#34A99D] hover:from-[#34A99D] hover:to-[#458393] text-white px-5 py-3 rounded-2xl font-black text-xs shadow-md shadow-[#34A99D]/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Tours
                <ArrowRight size={15} />
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuRoute(routeKey)}
                className="lg:hidden w-11 h-11 rounded-xl bg-[#EFFAF7] text-[#458393] hover:bg-[#34A99D] hover:text-white flex items-center justify-center transition"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu size={23} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        onClick={closeMenus}
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[370px] bg-white z-[70] shadow-2xl flex flex-col justify-between lg:hidden transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="overflow-y-auto">
          {/* Mobile Header */}
          <div className="bg-gradient-to-r from-[#458393] to-[#34A99D] p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center">
                  <img
                    src={logo}
                    alt="Ishika Tour & Travels"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">
                    Ishika Tour & Travels
                  </h3>
                  <p className="text-[9px] text-white/80 font-bold uppercase tracking-wider mt-1">
                    Explore. Travel. Discover.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeMenus}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
                aria-label="Close menu"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-white/90 text-[10px] font-bold">
              <Sparkles size={13} />
              Your Journey, Our Priority
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="p-5 space-y-2">
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.18em] font-black px-3 mb-3">
              Main Menu
            </p>

            {navLinks.slice(0, 1).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition ${
                  isActive(link.path)
                    ? "bg-[#EFFAF7] text-[#34A99D]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="w-2 h-2 rounded-full bg-[#34A99D]" />
                )}
              </Link>
            ))}

            {/* Mobile Services */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-3 mt-3">
              <p className="text-[10px] text-slate-400 uppercase tracking-[0.18em] font-black px-2 pb-2">
                Our Services
              </p>

              <Link
                to="/tours"
                onClick={closeMenus}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold transition ${
                  isToursActive
                    ? "bg-white text-[#34A99D] shadow-sm"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <Compass size={17} className="text-[#34A99D]" />
                Our Tours
              </Link>

              <Link
                to="/cabs"
                onClick={closeMenus}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold transition ${
                  isCabsActive
                    ? "bg-white text-amber-600 shadow-sm"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <Car size={17} className="text-amber-500" />
                Cab Services
              </Link>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition ${
                  isActive(link.path)
                    ? "bg-[#EFFAF7] text-[#34A99D]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="w-2 h-2 rounded-full bg-[#34A99D]" />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="p-5 border-t border-slate-100 bg-slate-50/80 space-y-4">
          <Link
            to="/tours"
            onClick={closeMenus}
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#458393] to-[#34A99D] text-white py-3.5 rounded-xl text-sm font-black shadow-md transition hover:shadow-lg"
          >
            Explore Tours
            <ArrowRight size={16} />
          </Link>

          <a
            href="tel:+917891604638"
            className="flex items-center justify-center gap-2 text-xs font-bold text-slate-600 hover:text-[#34A99D] transition"
          >
            <Phone size={14} className="text-[#34A99D]" />
            +91 7891604638
          </a>

          <a
            href="mailto:ishika.travels4379@gmail.com"
            className="flex items-center justify-center gap-2 text-[10px] font-semibold text-slate-400"
          >
            <Mail size={13} />
            Contact Our Travel Team
          </a>

          <div className="flex items-center justify-center gap-1 text-[9px] text-slate-400 font-bold">
            <MapPin size={11} />
            Jaipur, Rajasthan, India
          </div>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
