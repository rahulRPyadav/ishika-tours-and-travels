
import { useState } from "react";
import axios from "axios";
import {
  Phone,
  Mail,
  MapPin,
  User,
  Send,
  Clock,
  ShieldCheck,
  ThumbsUp,
  Plane,
  MessageSquare,
  Sparkles,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Headphones,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config/api";
import SEO from "../components/SEO";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 7891604638",
    description: "Speak directly with our team",
    href: "tel:+917891604638",
    color: "teal",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "ishika.travels4379@gmail.com",
    description: "Send us your travel enquiry",
    href: "mailto:ishika.travels4379@gmail.com?subject=Travel%20Inquiry%20-%20Ishika%20Tours",
    color: "gold",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Us",
    value: "+91 7891604638",
    description: "Chat with our travel team",
    href: "https://wa.me/917891604638?text=Hello%20Ishika%20Tour%20%26%20Travels%2C%20I%20want%20to%20inquire%20about%20a%20tour%20package.",
    color: "green",
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Quick Response",
    description: "Get assistance with your travel enquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Support",
    description: "Clear communication and helpful guidance.",
  },
  {
    icon: User,
    title: "Personalized Plans",
    description: "Travel suggestions based on your needs.",
  },
  {
    icon: ThumbsUp,
    title: "Customer First",
    description: "Your comfort and satisfaction matter to us.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (feedback.message) {
      setFeedback({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setFeedback({
        type: "error",
        message: "Please fill in your name, email and message.",
      });
      return;
    }

    if (
      payload.name.length > 100 ||
      payload.email.length > 254 ||
      payload.phone.length > 25 ||
      payload.subject.length > 150 ||
      payload.message.length > 2000
    ) {
      setFeedback({
        type: "error",
        message: "Please check the length of your submitted details.",
      });
      return;
    }

    try {
      setLoading(true);
      setFeedback({ type: "", message: "" });

      const response = await axios.post(
        `${API_BASE_URL}/api/contact`,
        payload
      );

      if (response.data?.success) {
        setFormData(initialFormData);

        setFeedback({
          type: "success",
          message:
            "Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.",
        });
      } else {
        setFeedback({
          type: "error",
          message:
            response.data?.message ||
            "Unable to submit your enquiry. Please try again.",
        });
      }
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to connect to our server. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#F8FAFC] min-h-screen text-slate-800 overflow-hidden">

      {/* SEO */}
      <SEO
        title="Contact Ishika Tour & Travels | Jaipur Travel Agency"
        description="Contact Ishika Tour & Travels in Jaipur for Rajasthan tour packages, customized holidays, local sightseeing and outstation cab bookings. Call, WhatsApp or send us your travel enquiry."
        path="/contact"
      />

      {/* HERO SECTION */}
      <section className="relative min-h-[420px] sm:min-h-[500px] md:min-h-[570px] flex items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2000&auto=format&fit=crop&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102B35]/95 via-[#173C48]/85 to-[#173C48]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B35]/30 to-transparent" />

        <div className="absolute right-[12%] top-20 text-[#E5CB90]/30 hidden lg:block">
          <Plane size={85} strokeWidth={1} className="rotate-12" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-20">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-7">
              <MessageCircle size={15} className="text-[#E5CB90]" />
              <span className="text-[#FFF3C8] text-[10px] sm:text-xs font-black tracking-[3px] uppercase">
                We'd Love To Hear From You
              </span>
            </div>

            <div className="flex items-center gap-2 text-white/60 text-xs font-bold tracking-widest mb-6">
              <Link to="/" className="hover:text-[#FFF3C8] transition">
                HOME
              </Link>
              <span>/</span>
              <span className="text-[#FFF3C8]">CONTACT US</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-7">
              Let's Start
              <br />
              A Conversation.
              <br />
              <span className="text-[#E5CB90]">
                Your Journey Awaits.
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-9">
              Have a travel idea in mind? We are here to help you plan your
              next adventure. Get in touch with our team and let's make
              your journey memorable.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">

              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-3 bg-[#E5CB90] hover:bg-[#FFF3C8] text-[#173C48] px-8 py-4 rounded-xl font-black text-sm transition-all hover:-translate-y-1 shadow-xl"
              >
                Send An Enquiry
                <ArrowRight size={18} />
              </a>

              <a
                href="https://wa.me/917891604638"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-white/40 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all"
              >
                <MessageCircle size={18} />
                Chat On WhatsApp
              </a>

            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8FAFC] to-transparent" />

      </section>

      {/* CONTACT INFORMATION */}
      <section className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 -mt-8 sm:-mt-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                target={item.title === "WhatsApp Us" ? "_blank" : undefined}
                rel={
                  item.title === "WhatsApp Us"
                    ? "noopener noreferrer"
                    : undefined
                }
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex items-center gap-4 min-w-0"
              >

                <div className="w-[52px] h-[52px] min-w-[52px] rounded-2xl bg-[#34A99D]/10 text-[#458393] flex items-center justify-center group-hover:bg-[#34A99D] group-hover:text-white transition-all">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-black text-slate-900 mb-1">
                    {item.title}
                  </h3>

                  <p className="text-[#458393] font-extrabold text-xs truncate">
                    {item.value}
                  </p>

                  <p className="text-[10px] text-slate-400 font-medium mt-1">
                    {item.description}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="text-slate-300 group-hover:text-[#34A99D] group-hover:translate-x-1 transition-all shrink-0"
                />

              </a>
            );
          })}

          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-lg flex items-center gap-4">
            <div className="w-[52px] h-[52px] shrink-0 rounded-2xl bg-[#FFF3C8] text-[#458393] flex items-center justify-center">
              <MapPin size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-black text-slate-900 mb-1">
                Visit Our Office
              </h3>

              <p className="text-xs text-slate-700 font-bold leading-relaxed">
                25-H Dharam Nagar, Hirapura, Badarwas, Jaipur
              </p>

              <p className="text-[10px] text-slate-400 mt-1">
                Rajasthan, India
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FORM AND MAP */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

          {/* CONTACT FORM */}
          <div
            id="contact-form"
            className="bg-white rounded-[30px] sm:rounded-[36px] border border-slate-100 shadow-xl p-6 sm:p-9 lg:p-11"
          >

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#34A99D]/10 text-[#458393] flex items-center justify-center">
                <MessageSquare size={23} />
              </div>

              <div>
                <span className="text-[#458393] text-[10px] font-black tracking-[2px] uppercase">
                  Contact Form
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Send Us A Message
                </h2>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Tell us a little about your travel plans. Our team will get
              back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    autoComplete="name"
                    required
                    disabled={loading}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-11 py-4 text-sm font-medium focus:outline-none focus:border-[#34A99D] focus:ring-4 focus:ring-[#34A99D]/10 focus:bg-white transition disabled:opacity-60"
                  />
                </div>
              </div>

              {/* EMAIL AND PHONE */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={254}
                      autoComplete="email"
                      required
                      disabled={loading}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-11 py-4 text-sm font-medium focus:outline-none focus:border-[#34A99D] focus:ring-4 focus:ring-[#34A99D]/10 focus:bg-white transition disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={25}
                      autoComplete="tel"
                      disabled={loading}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-11 py-4 text-sm font-medium focus:outline-none focus:border-[#34A99D] focus:ring-4 focus:ring-[#34A99D]/10 focus:bg-white transition disabled:opacity-60"
                    />
                  </div>
                </div>

              </div>

              {/* SUBJECT */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  What Can We Help You With?
                </label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm font-medium text-slate-700 focus:outline-none focus:border-[#34A99D] focus:ring-4 focus:ring-[#34A99D]/10 focus:bg-white transition disabled:opacity-60"
                >
                  <option value="">Select an enquiry type</option>
                  <option value="booking">Tour Booking Inquiry</option>
                  <option value="custom">Custom Package Request</option>
                  <option value="general">General Support</option>
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Your Message <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your trip plans, destination or requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={2000}
                    required
                    disabled={loading}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-medium focus:outline-none focus:border-[#34A99D] focus:ring-4 focus:ring-[#34A99D]/10 focus:bg-white transition resize-y disabled:opacity-60"
                  />

                  <span className="absolute bottom-3 right-4 text-[10px] text-slate-400">
                    {formData.message.length}/2000
                  </span>
                </div>
              </div>

              {/* FEEDBACK */}
              {feedback.message && (
                <div
                  role="alert"
                  aria-live="polite"
                  className={`flex items-start gap-3 p-4 rounded-xl text-xs sm:text-sm font-semibold ${
                    feedback.type === "success"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle size={19} className="shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={19} className="shrink-0 mt-0.5" />
                  )}

                  <span>{feedback.message}</span>
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#458393] hover:bg-[#34A99D] text-white font-black px-7 py-4 rounded-xl text-sm flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-[#458393]/20 hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {loading ? "Sending Your Message..." : "Send Your Enquiry"}

                <Send
                  size={18}
                  className={loading ? "animate-pulse" : ""}
                />
              </button>

              <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                Your details are used only to respond to your enquiry.
              </p>

            </form>
          </div>

          {/* MAP AND OFFICE DETAILS */}
          <div className="flex flex-col gap-6">

            <div className="bg-[#173C48] rounded-[30px] p-7 sm:p-9 text-white relative overflow-hidden">

              <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full border border-white/10" />
              <div className="absolute -right-5 -top-5 w-36 h-36 rounded-full border border-white/10" />

              <div className="relative z-10">

                <div className="w-12 h-12 bg-[#E5CB90] text-[#173C48] rounded-2xl flex items-center justify-center mb-5">
                  <MapPin size={24} />
                </div>

                <span className="text-[#E5CB90] text-[10px] font-black tracking-[3px] uppercase">
                  Find Our Location
                </span>

                <h2 className="text-2xl sm:text-3xl font-black mt-3 mb-4">
                  Visit Our Office
                </h2>

                <p className="text-white/70 text-sm leading-7 mb-6">
                  25-H Dharam Nagar, Hirapura, Badarwas, Jaipur,
                  Rajasthan, India.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=25-h+Dharam+Nagar+Hirapura+Badarwas+Jaipur+302020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFF3C8] font-bold text-sm hover:text-white transition"
                >
                  Get Directions
                  <Navigation size={16} />
                </a>

              </div>
            </div>

            <div className="flex-1 min-h-[320px] sm:min-h-[400px] rounded-[30px] overflow-hidden border-4 border-white shadow-xl relative">

              <iframe
                title="Ishika Tour and Travels Jaipur Office Location"
                src="https://maps.google.com/maps?q=25-h%20Dharam%20Nagar%20hirapura%20badarwas%20Jaipur%20near%20Siddhi%20homes%20302020&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  minHeight: "320px",
                  display: "block",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>
        </div>
      </section>

      {/* WHY CONTACT US */}
      <section className="bg-white py-20 md:py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <div className="inline-flex items-center gap-2 bg-[#FFF3C8] border border-[#E5CB90]/50 px-4 py-2 rounded-full mb-5">
              <Sparkles size={14} className="text-[#458393]" />
              <span className="text-[#458393] text-[10px] font-black tracking-[2px] uppercase">
                Why Connect With Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              We're Here To Make
              <span className="text-[#34A99D]"> It Easy.</span>
            </h2>

            <p className="text-sm text-slate-500 leading-relaxed mt-5">
              From your first question to your travel plans, our team is
              ready to guide you at every step.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="bg-[#F8FAFC] border border-slate-100 rounded-[26px] p-7 text-center hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                >

                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#34A99D]/10 text-[#458393] flex items-center justify-center mb-6 group-hover:bg-[#34A99D] group-hover:text-white transition-all">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-base font-black text-slate-900 mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-6">
                    {benefit.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-8 lg:px-12 py-20 md:py-24">

        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[32px] sm:rounded-[42px] bg-[#173C48]">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop&q=80')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#173C48] via-[#173C48]/90 to-[#173C48]/60" />

          <div className="relative z-10 text-center px-6 py-16 sm:px-12 sm:py-20">

            <div className="w-14 h-14 rounded-2xl bg-[#E5CB90] text-[#173C48] flex items-center justify-center mx-auto mb-6">
              <Headphones size={27} />
            </div>

            <span className="text-[#E5CB90] text-xs font-black tracking-[3px] uppercase">
              We're Just A Message Away
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-5 mb-6 leading-tight">
              Let's Plan Something
              <br />
              <span className="text-[#E5CB90]">Wonderful Together.</span>
            </h2>

            <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-9">
              Your next memorable journey could start with a simple
              conversation. Reach out to Ishika Tour & Travels today.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">

              <a
                href="tel:+917891604638"
                className="inline-flex items-center justify-center gap-3 bg-[#E5CB90] hover:bg-[#FFF3C8] text-[#173C48] px-8 py-4 rounded-xl font-black text-sm transition-all hover:-translate-y-1"
              >
                <Phone size={18} />
                Call Our Team
              </a>

              <Link
                to="/tours"
                className="inline-flex items-center justify-center gap-3 border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all"
              >
                Explore Tours
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
