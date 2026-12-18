
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Star,
  MessageSquare,
  Send,
  User,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MapPin,
  AlertCircle,
  Quote,
  Heart,
  ShieldCheck,
  Award,
  Plane,
} from "lucide-react";
import { API_BASE_URL } from "../config/api";
import SEO from "../components/SEO";

const REVIEWS_PER_PAGE = 3;

const Testimonials = ({ showSEO = true }) => {
  const [reviews, setReviews] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const [userName, setUserName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [tourId, setTourId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState(false);

  const fetchReviewsAndTours = useCallback(async (signal) => {
    setFetchError("");

    try {
      const [reviewsResult, toursResult] = await Promise.allSettled([
        axios.get(`${API_BASE_URL}/api/reviews`, { signal }),
        axios.get(`${API_BASE_URL}/api/tours`, { signal }),
      ]);

      if (signal?.aborted) return;

      if (reviewsResult.status === "rejected") {
        throw reviewsResult.reason;
      }

      const reviewsData = reviewsResult.value.data;
      const toursData =
        toursResult.status === "fulfilled"
          ? toursResult.value.data
          : [];

      const fetchedReviews = Array.isArray(reviewsData)
        ? reviewsData
        : Array.isArray(reviewsData?.data)
          ? reviewsData.data
          : Array.isArray(reviewsData?.reviews)
            ? reviewsData.reviews
            : [];

      const fetchedTours = Array.isArray(toursData)
        ? toursData
        : Array.isArray(toursData?.data)
          ? toursData.data
          : Array.isArray(toursData?.tours)
            ? toursData.tours
            : [];

      setReviews(fetchedReviews);
      setTours(fetchedTours);
      setCurrentIndex(0);

      if (toursResult.status === "rejected") {
        console.error("Unable to fetch tours:", toursResult.reason);
      }
    } catch (err) {
      if (signal?.aborted) return;

      console.error("Error fetching testimonials:", err);

      setFetchError(
        err.response?.data?.message ||
          "Unable to load testimonials. Please try again."
      );
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const loadData = async () => {
      if (!isMounted) return;

      setLoading(true);

      try {
        await fetchReviewsAndTours(controller.signal);
      } finally {
        if (isMounted && !controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [fetchReviewsAndTours]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    const trimmedName = userName.trim();
    const trimmedComment = comment.trim();
    const numericRating = Number(rating);

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setSubmitError(true);
      setSubmitMessage("Please enter a valid name (2–100 characters).");
      return;
    }

    if (trimmedComment.length < 5 || trimmedComment.length > 2000) {
      setSubmitError(true);
      setSubmitMessage("Review must be between 5 and 2000 characters.");
      return;
    }

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      setSubmitError(true);
      setSubmitMessage("Please select a valid rating.");
      return;
    }

    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);

    try {
      await axios.post(`${API_BASE_URL}/api/reviews`, {
        userName: trimmedName,
        rating: numericRating,
        comment: trimmedComment,
        tourId: tourId || null,
      });

      setUserName("");
      setComment("");
      setRating("5");
      setTourId("");

      setSubmitError(false);
      setSubmitMessage("Your review has been submitted successfully!");

      await fetchReviewsAndTours();
    } catch (err) {
      console.error("Review submit error:", err);

      setSubmitError(true);
      setSubmitMessage(
        err.response?.data?.message ||
          "Review submission failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - REVIEWS_PER_PAGE, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev + REVIEWS_PER_PAGE < reviews.length
        ? prev + REVIEWS_PER_PAGE
        : prev
    );
  };

  const displayedReviews = reviews.slice(
    currentIndex,
    currentIndex + REVIEWS_PER_PAGE
  );

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex + REVIEWS_PER_PAGE < reviews.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 overflow-hidden">

      {showSEO && (
  <SEO
    title="Customer Reviews & Travel Testimonials"
    description="Read customer reviews and travel experiences with Ishika Tour & Travels, Jaipur. Discover what our travelers say about Rajasthan tour packages, sightseeing trips and cab services."
    path="/testimonials"
  />
)}

      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 px-4 overflow-hidden bg-gradient-to-br from-[#E9F6F4] via-[#F8FAFC] to-[#FFF5DF]">
        <div className="absolute -top-24 -left-20 w-80 h-80 bg-[#34A99D]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-28 -right-16 w-96 h-96 bg-[#F4DCA5]/30 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-[#D5EAE6] shadow-sm text-[#458393] text-[10px] sm:text-xs font-black px-5 py-2 rounded-full uppercase tracking-[0.18em] mb-6">
            <Sparkles size={14} className="text-[#34A99D]" />
            Our Happy Travelers
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Stories That
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#458393] to-[#34A99D]">
              Inspire Journeys
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base text-slate-600 leading-7 font-medium">
            Every journey creates a beautiful memory. Read what our travelers
            have to say about their experiences with Ishika Travels.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <div className="flex items-center gap-2 bg-white/80 border border-white px-4 py-2.5 rounded-2xl shadow-sm">
              <Heart size={16} className="text-rose-500" />
              <span className="text-xs font-bold text-slate-700">Happy Experiences</span>
            </div>

            <div className="flex items-center gap-2 bg-white/80 border border-white px-4 py-2.5 rounded-2xl shadow-sm">
              <ShieldCheck size={16} className="text-[#34A99D]" />
              <span className="text-xs font-bold text-slate-700">Customer Trust</span>
            </div>

            <div className="flex items-center gap-2 bg-white/80 border border-white px-4 py-2.5 rounded-2xl shadow-sm">
              <Award size={16} className="text-amber-500" />
              <span className="text-xs font-bold text-slate-700">Memorable Trips</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-[#34A99D] text-[10px] font-black uppercase tracking-[0.2em] mb-3">
              <MessageSquare size={14} />
              Customer Testimonials
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              What Our Travelers Say
            </h2>

            <p className="text-sm text-slate-500 mt-3 max-w-xl leading-6">
              Genuine words and unforgettable experiences shared by people
              who travelled with us.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm self-start sm:self-auto">
            <Star size={17} fill="currentColor" className="text-amber-400" />
            <span className="text-xs font-black text-slate-800">
              Traveler Stories
            </span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="w-11 h-11 border-4 border-[#34A99D] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-bold text-slate-500">
              Loading beautiful experiences...
            </p>
          </div>
        ) : fetchError ? (
          <div className="text-center py-16 bg-white rounded-[2rem] border border-red-100 shadow-sm">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-7 h-7 text-red-500" />
            </div>

            <p className="text-sm text-red-600 font-bold mb-5">
              {fetchError}
            </p>

            <button
              type="button"
              onClick={async () => {
                setLoading(true);
                try {
                  await fetchReviewsAndTours();
                } finally {
                  setLoading(false);
                }
              }}
              className="bg-[#458393] hover:bg-[#34A99D] text-white px-7 py-3 rounded-xl text-xs font-black transition shadow-md"
            >
              Try Again
            </button>
          </div>
        ) : reviews.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedReviews.map((rev) => (
                <div
                  key={rev._id}
                  className="group relative bg-white rounded-[2rem] border border-slate-200/80 shadow-sm p-7 flex flex-col justify-between gap-7 hover:-translate-y-1 hover:shadow-xl hover:border-[#34A99D]/40 transition-all duration-300"
                >
                  <div className="absolute top-6 right-6 text-[#34A99D]/15">
                    <Quote size={38} fill="currentColor" />
                  </div>

                  <div className="relative space-y-5">
                    {rev.tour?.title && (
                      <span className="inline-flex items-center gap-1.5 bg-[#EFFAF7] text-[#328477] border border-[#D7EFE8] text-[10px] font-black px-3 py-1.5 rounded-full">
                        <MapPin size={11} />
                        {rev.tour.title}
                      </span>
                    )}

                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({
                        length: Math.min(5, Math.max(0, Number(rev.rating) || 5)),
                      }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>

                    <p className="text-sm text-slate-600 font-medium leading-7 break-words whitespace-pre-wrap">
                      “{rev.comment}”
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-5 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#458393] to-[#34A99D] flex items-center justify-center text-white font-black text-lg shadow-md">
                      {rev.userName?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div>
                      <h4 className="text-sm font-black text-slate-900">
                        {rev.userName || "Traveler"}
                      </h4>

                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Traveler Experience
                      </span>
                    </div>

                    <div className="ml-auto bg-[#FFF8E7] p-2 rounded-xl">
                      <Heart size={16} className="text-rose-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length > REVIEWS_PER_PAGE && (
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!canGoPrev}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-black px-5 py-3 rounded-2xl shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <span className="text-xs font-bold text-slate-500">
                  Showing {currentIndex + 1} -{" "}
                  {Math.min(currentIndex + REVIEWS_PER_PAGE, reviews.length)} of{" "}
                  {reviews.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canGoNext}
                  className="inline-flex items-center gap-2 bg-[#458393] hover:bg-[#34A99D] text-white text-xs font-black px-5 py-3 rounded-2xl shadow-md transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-[2rem] border border-dashed border-slate-300">
            <div className="w-16 h-16 bg-[#EFFAF7] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-7 h-7 text-[#34A99D]" />
            </div>

            <h3 className="text-lg font-black text-slate-800 mb-2">
              Be Our First Reviewer!
            </h3>

            <p className="text-sm text-slate-500 font-medium">
              Abhi tak koi review nahi hai. Aap apna experience share kar sakte hain.
            </p>
          </div>
        )}
      </section>

      {/* Add Review Section */}
      <section className="relative bg-gradient-to-br from-[#EAF6F4] via-[#F8FAFC] to-[#FFF6E5] py-16 sm:py-20 px-4 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#34A99D]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 bg-white text-[#458393] text-[10px] font-black uppercase tracking-[0.18em] px-4 py-2 rounded-full shadow-sm">
              <Sparkles size={14} className="text-[#34A99D]" />
              Share Your Story
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              Your Journey.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#458393] to-[#34A99D]">
                Your Experience.
              </span>
              Your Story.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-7 max-w-lg">
              Kya aapne Ishika Travels ke saath safar kiya hai? Apna experience
              share karein. Aapka feedback humein aur behtar service dene mein
              madad karta hai.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <Heart size={19} className="text-rose-500" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800">Share Your Memories</h4>
                  <p className="text-xs text-slate-500">Tell others about your journey.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <MessageSquare size={19} className="text-[#34A99D]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800">Help Other Travelers</h4>
                  <p className="text-xs text-slate-500">Your feedback helps others choose.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center">
                  <Plane size={19} className="text-amber-500" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800">Inspire New Journeys</h4>
                  <p className="text-xs text-slate-500">Make someone's next trip special.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Review Form */}
          <div className="bg-white rounded-[2rem] border border-white shadow-xl p-6 sm:p-9">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-6 mb-6">
              <div className="w-12 h-12 bg-[#EAF6F4] rounded-2xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-[#34A99D]" />
              </div>

              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Write a Review
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  We would love to hear from you.
                </p>
              </div>
            </div>

            {submitMessage && (
              <div
                role="alert"
                className={`rounded-2xl p-4 mb-5 text-sm font-semibold flex items-start gap-2 ${
                  submitError
                    ? "bg-red-50 border border-red-200 text-red-700"
                    : "bg-green-50 border border-green-200 text-green-700"
                }`}
              >
                {submitError ? (
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                ) : (
                  <ShieldCheck size={18} className="shrink-0 mt-0.5" />
                )}
                <span>{submitMessage}</span>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 ml-1">
                  Your Name
                </label>

                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    minLength={2}
                    maxLength={100}
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#34A99D]/30 focus:border-[#34A99D] transition"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 ml-1">
                  Your Rating
                </label>

                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#34A99D]/30 focus:border-[#34A99D] transition"
                >
                  <option value="5">5 - ⭐⭐⭐⭐⭐ (Excellent)</option>
                  <option value="4">4 - ⭐⭐⭐⭐ (Very Good)</option>
                  <option value="3">3 - ⭐⭐⭐ (Average)</option>
                  <option value="2">2 - ⭐⭐ (Poor)</option>
                  <option value="1">1 - ⭐ (Bad)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 ml-1">
                  Select Tour
                </label>

                <select
                  value={tourId}
                  onChange={(e) => setTourId(e.target.value)}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#34A99D]/30 focus:border-[#34A99D] transition"
                >
                  <option value="">
                    General Feedback (No specific tour)
                  </option>

                  {tours.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.title} {t.location ? `(${t.location})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-700 ml-1">
                  Your Review / Comment
                </label>

                <textarea
                  rows={4}
                  placeholder="Share your travel experience with us..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  minLength={5}
                  maxLength={2000}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#34A99D]/30 focus:border-[#34A99D] transition resize-y"
                />

                <p className="text-[10px] text-slate-400 text-right">
                  {comment.length}/2000 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#458393] to-[#34A99D] hover:from-[#34A99D] hover:to-[#458393] text-white py-4 rounded-2xl font-black text-sm shadow-lg shadow-[#34A99D]/20 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                <Send size={17} />
                <span>
                  {submitting ? "Submitting Review..." : "Submit Your Review"}
                </span>
              </button>

              <p className="text-[10px] text-center text-slate-400 font-medium">
                Thank you for sharing your experience with Ishika Travels.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
