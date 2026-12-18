
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import { lazy, Suspense } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy-loaded pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const TourList = lazy(() => import('./pages/TourList'));
const TourDetail = lazy(() => import('./pages/TourDetail'));
const CabServices = lazy(() => import('./pages/CabServices'));
const Contact = lazy(() => import('./pages/ContactUs'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const BookCab = lazy(() => import('./pages/BookCab'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
  </div>
);

const AppLayout = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />

      {!isAdminRoute && <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/tours" element={<TourList />} />
          <Route path="/tours/:slug" element={<TourDetail />} />
          <Route path="/cabs" element={<CabServices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-cab" element={<BookCab />} />

          {/* 404 - Page Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {!isAdminRoute && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
