
import {
  Heart,
  ShieldCheck,
  Award,
  Headphones,
  MapPin,
  Users,
  Compass,
  Globe,
  CheckCircle2,
  ArrowRight,
  Plane,
  Sparkles,
  Star,
  Clock,
  Phone,
  Mountain,
  Camera,
  Hotel
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const values = [
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your happiness is at the heart of every journey we carefully plan.',
    color: 'teal'
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Trust',
    description: 'Travel confidently with reliable support and trusted travel partners.',
    color: 'blue'
  },
  {
    icon: Award,
    title: 'Best Experience',
    description: 'Thoughtfully planned trips designed around your comfort and budget.',
    color: 'gold'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our team is always ready to help you throughout your journey.',
    color: 'teal'
  },
  {
    icon: MapPin,
    title: 'Handpicked Stays',
    description: 'Discover comfortable stays and memorable destinations.',
    color: 'blue'
  }
];

const highlights = [
  'Expert Local Guidance',
  'Customized Itineraries',
  'Hassle-Free Bookings',
  'Personalized Travel Support'
];

const stats = [
  { icon: Users, number: '5000+', label: 'Happy Travelers' },
  { icon: Compass, number: '250+', label: 'Curated Tours' },
  { icon: Globe, number: '25+', label: 'Destinations' },
  { icon: Award, number: '10+', label: 'Years Experience' }
];

const experiences = [
  {
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&auto=format&fit=crop&q=80',
    title: 'Beautiful Destinations',
    description: 'Explore breathtaking landscapes and unforgettable places.',
    icon: Mountain
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&auto=format&fit=crop&q=80',
    title: 'Comfortable Stays',
    description: 'Enjoy relaxing stays and carefully planned experiences.',
    icon: Hotel
  },
  {
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&auto=format&fit=crop&q=80',
    title: 'Memorable Moments',
    description: 'Make every trip a collection of beautiful memories.',
    icon: Camera
  }
];

const About = () => {
  return (
    <main className="bg-[#F8FAFC] text-slate-800 min-h-screen overflow-hidden">

      <SEO
        title="About Us - Trusted Travel Agency in Jaipur"
        description="Get to know Ishika Tour & Travels, Jaipur. We help travelers plan personalized Rajasthan tour packages, family holidays, sightseeing trips and comfortable cab journeys with thoughtful travel support."
        path="/about"
      />

      {/* HERO SECTION */}
      <section className="relative min-h-[520px] md:min-h-[650px] flex items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000&auto=format&fit=crop&q=85')`
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102B35]/95 via-[#173C48]/80 to-[#173C48]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B35]/40 to-transparent" />

        <div className="absolute top-24 right-[12%] text-[#FFF3C8]/30 hidden md:block">
          <Plane size={75} strokeWidth={1} className="rotate-12" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 w-full">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-7">
              <Sparkles size={15} className="text-[#E5CB90]" />
              <span className="text-[#FFF3C8] text-[10px] sm:text-xs font-bold tracking-[3px] uppercase">
                Discover Our Story
              </span>
            </div>

            <div className="flex items-center gap-2 text-white/60 text-xs font-semibold tracking-widest mb-6">
              <Link to="/" className="hover:text-[#FFF3C8] transition-colors">
                HOME
              </Link>
              <span>/</span>
              <span className="text-[#FFF3C8]">ABOUT US</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-white mb-7">
              Every Journey
              <br />
              Has A Story.
              <br />
              <span className="text-[#E5CB90]">
                Let's Create Yours.
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-9">
              At Ishika Tour & Travels, we turn travel dreams into meaningful
              experiences with personalized journeys, thoughtful planning and
              memorable destinations.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">

              <Link
                to="/tours"
                className="inline-flex items-center justify-center gap-3 bg-[#E5CB90] hover:bg-[#FFF3C8] text-[#173C48] px-8 py-4 rounded-xl font-extrabold text-sm transition-all hover:-translate-y-1 shadow-xl"
              >
                Explore Our Tours
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 border border-white/40 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all"
              >
                Talk To Our Team
                <Phone size={17} />
              </Link>

            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8FAFC] to-transparent" />

      </section>

      {/* INTRO SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div className="relative">

            <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#34A99D]/10 rounded-full blur-2xl" />

            <div className="relative grid grid-cols-2 gap-4">

              <div className="space-y-4 pt-12">

                <img
                  src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=700&auto=format&fit=crop&q=85"
                  alt="Scenic travel destination for holiday experiences"
                  className="w-full h-56 sm:h-72 object-cover rounded-[28px] shadow-xl"
                  loading="lazy"
                />

                <div className="bg-[#458393] text-white rounded-2xl p-5 sm:p-6">
                  <Star size={23} className="text-[#FFF3C8] mb-3" />
                  <h3 className="font-black text-lg">Travel With Confidence</h3>
                  <p className="text-white/75 text-xs mt-2 leading-relaxed">
                    Thoughtful planning for a smoother journey.
                  </p>
                </div>

              </div>

              <div className="space-y-4">

                <div className="bg-[#FFF3C8] rounded-2xl p-5 sm:p-6">
                  <Sparkles size={23} className="text-[#458393] mb-3" />
                  <h3 className="font-black text-lg text-slate-900">
                    Made For You
                  </h3>
                  <p className="text-slate-600 text-xs mt-2 leading-relaxed">
                    Personalized travel experiences.
                  </p>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&auto=format&fit=crop&q=85"
                  alt="	Travelers exploring scenic nature destinations"
                  className="w-full h-64 sm:h-80 object-cover rounded-[28px] shadow-xl"
                  loading="lazy"
                />

              </div>
            </div>
          </div>

          <div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-1 bg-[#34A99D] rounded-full" />
              <span className="text-[#458393] text-xs font-black tracking-[3px] uppercase">
                Who We Are
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-7">
              Your Journey,
              <br />
              <span className="text-[#34A99D]">Our Passion.</span>
            </h2>

            <p className="text-slate-600 leading-8 text-sm sm:text-base mb-5">
              At <strong className="text-slate-900">Ishika Tour & Travels</strong>,
              we believe travel is more than visiting places. It is about
              discovering new cultures, spending meaningful moments and
              creating memories that stay with you forever.
            </p>

            <p className="text-slate-600 leading-8 text-sm sm:text-base mb-8">
              Whether you are planning a peaceful getaway, an exciting family
              vacation or a memorable road trip, our team helps make your
              journey comfortable and enjoyable.
            </p>

            <div className="space-y-4 mb-9">
              {[
                'Personalized travel planning',
                'Comfortable and convenient journeys',
                'Friendly customer assistance'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="text-[#34A99D] shrink-0" />
                  <span className="text-sm font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 text-[#458393] font-extrabold text-sm group"
            >
              Get In Touch
              <span className="w-9 h-9 rounded-full bg-[#34A99D]/10 flex items-center justify-center group-hover:bg-[#34A99D] group-hover:text-white transition-all">
                <ArrowRight size={17} />
              </span>
            </Link>

          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="px-5 sm:px-8 lg:px-12 pb-20">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-[#173C48] via-[#286C75] to-[#34A99D] rounded-[30px] sm:rounded-[40px] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">

          <div className="absolute -right-20 -top-28 w-80 h-80 border border-white/10 rounded-full" />
          <div className="absolute -right-10 -top-16 w-60 h-60 border border-white/10 rounded-full" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-10">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div key={stat.label} className="text-center text-white">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                    <Icon size={25} className="text-[#FFF3C8]" />
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-2">
                    {stat.number}
                  </h3>

                  <p className="text-white/70 text-[10px] sm:text-xs font-bold uppercase tracking-[2px]">
                    {stat.label}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <div className="inline-flex items-center gap-2 bg-[#FFF3C8] border border-[#E5CB90]/50 px-4 py-2 rounded-full mb-5">
            <Sparkles size={15} className="text-[#458393]" />
            <span className="text-[#458393] text-[10px] font-black tracking-[2px] uppercase">
              What We Believe In
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
            What Makes Us
            <span className="text-[#34A99D]"> Special?</span>
          </h2>

          <p className="text-slate-500 text-sm leading-relaxed mt-5">
            Every detail matters. These are the values that guide the way
            we plan and deliver your travel experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="bg-white border border-slate-100 rounded-[26px] p-7 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >

                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#34A99D]/10 text-[#34A99D] flex items-center justify-center mb-6 group-hover:bg-[#34A99D] group-hover:text-white transition-all duration-300">
                  <Icon size={28} />
                </div>

                <h3 className="text-base font-black text-slate-900 mb-3">
                  {value.title}
                </h3>

                <p className="text-xs text-slate-500 leading-6">
                  {value.description}
                </p>

              </div>
            );
          })}

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-1 bg-[#E5CB90] rounded-full" />
              <span className="text-[#458393] text-xs font-black tracking-[3px] uppercase">
                Why Travel With Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-6">
              We Make Every
              <br />
              Journey <span className="text-[#34A99D]">Special.</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-8 mb-9">
              Your time away should be relaxing and memorable. We focus on
              thoughtful arrangements, helpful guidance and travel experiences
              that make every moment count.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-9">

              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm"
                >
                  <CheckCircle2 size={19} className="text-[#34A99D] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            <Link
              to="/tours"
              className="inline-flex items-center gap-3 bg-[#458393] hover:bg-[#34A99D] text-white px-7 py-4 rounded-xl font-extrabold text-sm transition-all hover:-translate-y-1 shadow-lg"
            >
              Discover Our Packages
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=85"
              alt="	Beautiful beach destination for memorable holidays"
              className="w-full h-[380px] sm:h-[520px] object-cover rounded-[32px] shadow-2xl"
              loading="lazy"
            />

            <div className="absolute -bottom-6 -left-3 sm:-left-8 bg-white rounded-2xl shadow-xl p-5 sm:p-6 max-w-[260px]">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={17} className="text-[#34A99D]" />
                <span className="text-xs font-black text-slate-900">
                  Every Step, Thoughtfully Planned
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                From planning to your return, we are here to help.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* TRAVEL EXPERIENCES */}
      <section className="bg-white py-20 md:py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <span className="text-[#458393] text-xs font-black tracking-[3px] uppercase">
              Explore More
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4">
              Experiences Worth
              <span className="text-[#34A99D]"> Remembering.</span>
            </h2>

            <p className="text-sm text-slate-500 mt-5 leading-relaxed">
              Find inspiration for your next getaway and discover experiences
              that make every journey unique.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <div
                  key={experience.title}
                  className="group relative h-[350px] sm:h-[420px] rounded-[28px] overflow-hidden shadow-lg"
                >

                  <img
                    src={experience.image}
                    alt={experience.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B35]/95 via-[#102B35]/15 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

                    <div className="w-11 h-11 rounded-xl bg-[#E5CB90] text-[#173C48] flex items-center justify-center mb-5">
                      <Icon size={22} />
                    </div>

                    <h3 className="text-xl font-black mb-2">
                      {experience.title}
                    </h3>

                    <p className="text-white/75 text-xs leading-relaxed">
                      {experience.description}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 sm:px-8 lg:px-12 py-20 md:py-28">

        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[32px] sm:rounded-[42px] bg-[#173C48]">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop&q=80')`
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#173C48] via-[#173C48]/90 to-[#173C48]/60" />

          <div className="relative z-10 text-center px-6 py-16 sm:px-12 sm:py-20">

            <div className="w-14 h-14 rounded-2xl bg-[#E5CB90] text-[#173C48] flex items-center justify-center mx-auto mb-6">
              <Plane size={27} />
            </div>

            <span className="text-[#E5CB90] text-xs font-black tracking-[3px] uppercase">
              Your Next Adventure Awaits
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-5 mb-6 leading-tight">
              Your Next Journey
              <br />
              Starts Right Here.
            </h2>

            <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-9">
              Let us help you plan a journey filled with beautiful places,
              wonderful experiences and memories worth keeping.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">

              <Link
                to="/tours"
                className="inline-flex items-center justify-center gap-3 bg-[#E5CB90] hover:bg-[#FFF3C8] text-[#173C48] px-8 py-4 rounded-xl font-black text-sm transition-all hover:-translate-y-1"
              >
                Explore Tours
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm transition-all"
              >
                Contact Us
                <Phone size={17} />
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
