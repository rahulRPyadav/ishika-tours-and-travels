
import { Link } from 'react-router-dom';
import { Home, MapPin, Compass, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <>
      
<SEO
  title="Page Not Found"
  description="The page you are looking for could not be found. Visit Ishika Tour & Travels to explore Rajasthan tour packages and cab services."
  path="/404"
  noindex={true}
/>


      <main className="relative min-h-[75vh] overflow-hidden bg-gradient-to-br from-[#f0fdfa] via-white to-[#fffbeb] px-4 py-16 flex items-center justify-center">

        {/* Decorative Background */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-teal-100/50 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative z-10 max-w-3xl w-full text-center">

          {/* Brand Icon */}
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#064e48] shadow-xl shadow-teal-900/20 rotate-3">
            <Compass size={42} className="text-[#eabf45]" />
          </div>

          {/* 404 */}
          <div className="relative inline-block">
            <h1 className="text-[110px] sm:text-[150px] leading-none font-black tracking-tight text-[#064e48]">
              404
            </h1>
            <div className="absolute -top-3 -right-5 sm:-right-8">
              <MapPin
                size={35}
                className="text-[#d6a82e] fill-[#fef3c7]"
              />
            </div>
          </div>

          {/* Golden Divider */}
          <div className="mx-auto my-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#d6a82e]" />
            <span className="h-3 w-3 rotate-45 bg-[#d6a82e]" />
            <span className="h-[2px] w-12 bg-[#d6a82e]" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
            Looks Like You've Lost Your Way!
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-gray-600">
            The destination you're looking for doesn't exist or may have
            been moved. Don't worry, let's get your journey back on track!
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">

            <Link
              to="/"
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#064e48] px-8 py-4 font-semibold text-white shadow-lg shadow-teal-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#08665d]"
            >
              <Home size={19} />
              Back to Home
            </Link>

            <Link
              to="/tours"
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#d6a82e] bg-white px-8 py-4 font-semibold text-[#064e48] transition-all duration-300 hover:-translate-y-1 hover:bg-[#fffbeb]"
            >
              Explore Tours
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Bottom Branding */}
          <div className="mt-14 border-t border-teal-900/10 pt-6">
            <p className="text-sm font-semibold tracking-wide text-[#064e48]">
              ISHIKA TOUR & TRAVELS
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Explore Rajasthan with Us...
            </p>
          </div>

        </div>
      </main>
    </>
  );
};

export default NotFound;
