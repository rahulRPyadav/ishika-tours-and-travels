
import { Link } from "react-router-dom";
import {
  Phone,
  MapPin,
  MessageCircle,
  Heart,
  ShieldCheck,
  Compass,
  ArrowUp,
  Mail,
  Plane,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import logo from "../assets/logo.webp";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const destinations = [
    "Jaipur Sightseeing",
    "Khatu Shyam Ji & Sikar",
    "Udaipur Lakes & Palaces",
    "Jodhpur Blue City",
    "Pushkar & Desert Safari",
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Tours", path: "/tours" },
    { name: "Cab Services", path: "/cabs" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="relative bg-[#071923] text-slate-300 font-sans overflow-hidden">

      {/* Background Effects */}
      <div className="absolute -top-32 -left-20 w-96 h-96 bg-[#34A99D]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E5CB90]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10">

        {/* Top CTA Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#458393] to-[#34A99D] p-7 sm:p-10 lg:p-12 shadow-2xl shadow-black/20">

            <div className="absolute -right-12 -top-24 w-64 h-64 rounded-full border-[35px] border-white/10" />
            <div className="absolute right-36 -bottom-28 w-64 h-64 rounded-full border-[30px] border-white/10" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7">

              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-white/90 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  <Sparkles size={14} />
                  Let's Plan Your Next Journey
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                  Your Next Adventure
                  <span className="block text-[#FFF3C8]">
                    Starts With Us!
                  </span>
                </h2>

                <p className="text-white/85 text-xs sm:text-sm font-medium mt-4 leading-6 max-w-xl">
                  From beautiful Rajasthan destinations to comfortable outstation
                  journeys, let us help you plan a memorable trip.
                </p>
              </div>

              <a
                href="https://wa.me/917891604638?text=Hi%20Ishika%20Tour%20%26%20Travels,%20I%20want%20to%20plan%20a%20trip."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FFF3C8] text-[#286F73] font-black text-xs sm:text-sm px-7 py-4 rounded-2xl shadow-lg transition-all hover:-translate-y-1 shrink-0"
              >
                <MessageCircle size={17} />
                Plan Your Trip
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">

            {/* Company Profile */}
            <div className="space-y-6">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg overflow-hidden shrink-0 group-hover:scale-105 transition">
                  <img
                    src={logo}
                    alt="Ishika Tour & Travels Logo"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="font-black text-lg text-white tracking-tight leading-tight">
                    Ishika
                    <span className="block text-[#34A99D]">
                      Tour & Travels
                    </span>
                  </h3>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-slate-400 leading-7 font-medium">
                Your trusted travel and car rental partner across Rajasthan.
                Enjoy comfortable cab services, curated sightseeing tours and
                memorable journeys with our team.
              </p>

              <div className="inline-flex items-center gap-2 bg-[#34A99D]/10 border border-[#34A99D]/20 text-[#8DE1D5] text-[10px] font-black px-3.5 py-2 rounded-full">
                <ShieldCheck size={14} />
                Verified Local Agency
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                <Heart size={14} className="text-rose-400 fill-rose-400" />
                Making Every Journey Special
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.15em] mb-6 flex items-center gap-2">
                <Compass size={17} className="text-[#34A99D]" />
                Quick Links
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-[#6ED3C5] transition"
                    >
                      <ArrowRight
                        size={13}
                        className="text-[#34A99D] group-hover:translate-x-1 transition-transform"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.15em] mb-6 flex items-center gap-2">
                <Plane size={17} className="text-[#34A99D]" />
                Popular Destinations
              </h4>

              <ul className="space-y-3">
                {destinations.map((destination) => (
                  <li key={destination}>
                    <Link
                      to="/tours"
                      className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-[#6ED3C5] transition"
                    >
                      <MapPin
                        size={13}
                        className="text-[#34A99D] shrink-0"
                      />
                      <span>{destination}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div>
              <h4 className="text-white font-black text-sm uppercase tracking-[0.15em] mb-6 flex items-center gap-2">
                <MessageCircle size={17} className="text-[#34A99D]" />
                Get In Touch
              </h4>

              <div className="space-y-5">

                <a
                  href="tel:+917891604638"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#34A99D] group-hover:bg-[#34A99D] group-hover:text-white transition">
                    <Phone size={16} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">
                      Call Us
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-[#6ED3C5] transition">
                      +91 7891604638
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/917891604638?text=Hi%20Ishika%20Tour%20%26%20Travels,%20I%20want%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-green-400 group-hover:bg-green-600 group-hover:text-white transition">
                    <MessageCircle size={16} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">
                      WhatsApp
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-[#6ED3C5] transition">
                      Chat With Us
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:ishika.travels4379@gmail.com"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E5CB90] group-hover:bg-[#E5CB90] group-hover:text-slate-900 transition">
                    <Mail size={16} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">
                      Email Us
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white break-all group-hover:text-[#6ED3C5] transition">
                      ishika.travels4379@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E5CB90]">
                    <MapPin size={16} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">
                      Our Location
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-300 leading-6">
                      25-H Dharam Nagar, Hirapura, Badarwas, Jaipur,Rajasthan, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#34A99D]">
                    <Clock size={16} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">
                      Availability
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-300">
                      Travel Assistance Available
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">

            <div className="text-center md:text-left">
              <p className="text-xs text-slate-400 font-medium">
                © {new Date().getFullYear()}{" "}
                <span className="text-white font-black">
                  Ishika Tour & Travels.
                </span>{" "}
                All rights reserved.
              </p>

              <p className="text-[10px] text-slate-600 mt-2 font-medium">
                Explore More. Travel Better. Create Memories.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="text-xs font-bold text-slate-400 hover:text-[#6ED3C5] transition"
              >
                Contact
              </Link>

              <span className="w-1 h-1 rounded-full bg-slate-700" />

              <Link
                to="/tours"
                className="text-xs font-bold text-slate-400 hover:text-[#6ED3C5] transition"
              >
                Explore Tours
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                title="Scroll to top"
                aria-label="Scroll to top"
                className="ml-3 w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-[#34A99D] hover:border-[#34A99D] hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
