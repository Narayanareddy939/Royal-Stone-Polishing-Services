import { useEffect, useRef, useState } from "react";
import { Star, PenLine, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { REVIEWS, BUSINESS, GOOGLE_REVIEWS } from "../data/site";
import { openWhatsAppMessage } from "../lib/whatsapp";

const Stars = () => (
  <span className="flex text-[#B99A62]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
);

const Card = ({ r, i }) => (
  <article data-testid={`review-card-${i}`} className="relative flex w-[82vw] max-w-[440px] shrink-0 flex-col justify-between rounded-[28px] border border-[#171918]/10 bg-[#FFFFFF] p-7 sm:w-[440px] sm:p-9">
    <span className="f-serif pointer-events-none absolute right-7 top-2 text-8xl leading-none text-[#B99A62]/25">”</span>
    <Stars />
    <p className="f-serif mt-6 text-2xl leading-snug sm:text-[1.7rem]">“{r.text}”</p>
    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#5E5B55]">Customer review · Google</p>
  </article>
);

export default function Reviews() {
  const ref = useRef(null);
  const paused = useRef(false);
  const pos = useRef(0);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingError, setRatingError] = useState(false);
  const loop = [...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf;
    const tick = () => {
      const el = ref.current;
      if (el && !paused.current) {
        pos.current += 0.45;
        const half = el.scrollWidth / 2;
        if (pos.current >= half) pos.current -= half;
        el.scrollLeft = pos.current;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pause = () => { paused.current = true; };
  const resume = () => { if (ref.current) pos.current = ref.current.scrollLeft; paused.current = false; };
  const submitReview = (e) => {
    e.preventDefault();
    if (!rating) {
      setRatingError(true);
      return;
    }

    const form = new FormData(e.currentTarget);
    const name = String(form.get("review-name") || "").trim();
    const review = String(form.get("review-text") || "").trim();
    openWhatsAppMessage(`Hello Ravinder Marble Polishing Services,\n\nI would like to share a review.\n\nRating: ${rating}/5\nName: ${name || "Not provided"}\n\nReview:\n${review}\n\nThank you.`);
    setReviewFormOpen(false);
    setRating(0);
    setRatingError(false);
    e.currentTarget.reset();
  };

  return (
    <section id="reviews" data-testid="reviews-section" className="overflow-hidden bg-[#F7F5F0] py-24 text-[#171918] lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12">
        <Reveal className="lg:col-span-6">
          <Eyebrow>Customer reviews</Eyebrow>
          <h2 className="f-serif mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Loved by homes <em className="text-[#7A6136]">across Hyderabad.</em></h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-6">
          <div data-testid="reviews-rating-summary" className="flex items-end gap-4">
            <span className="f-serif text-7xl leading-none sm:text-8xl">{BUSINESS.rating}</span>
            <span className="pb-2">
              <Stars />
              <a href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer" data-testid="reviews-google-link" className="mt-2 inline-flex items-center gap-1 text-sm text-[#4A4843] underline-offset-4 hover:underline">
                {BUSINESS.reviewCount} Google reviews <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </span>
          </div>
          <button onClick={() => setReviewFormOpen((open) => !open)} aria-expanded={reviewFormOpen} aria-controls="review-form" data-testid="write-review-btn" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#171918] px-6 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#7A6136]">
            <PenLine className="h-4 w-4" /> Write a Review
          </button>
        </Reveal>
      </div>
      <AnimatePresence initial={false}>
        {reviewFormOpen && (
          <motion.form
            id="review-form"
            key="review-form"
            onSubmit={submitReview}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-10 grid max-w-[1440px] gap-5 rounded-3xl border border-[#171918]/10 bg-white p-5 sm:mx-8 sm:p-8 lg:mx-12 lg:grid-cols-2 lg:gap-x-8"
          >
            <div className="flex items-start justify-between gap-4 lg:col-span-2">
              <div>
                <h3 className="f-serif text-3xl">Share your experience</h3>
                <p className="mt-2 text-sm text-[#5E5B55]">Write your review here. WhatsApp will open with your message ready to send.</p>
              </div>
              <button type="button" onClick={() => setReviewFormOpen(false)} aria-label="Close review form" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171918]/15"><X className="h-4 w-4" /></button>
            </div>
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A4843]">Your rating *</legend>
              <div role="radiogroup" aria-label="Your rating" className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    onClick={() => { setRating(value); setRatingError(false); }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171918]/10 hover:bg-[#EFECE6]"
                  >
                    <Star className={`h-5 w-5 ${value <= rating ? "fill-[#B99A62] text-[#B99A62]" : "text-[#A7A39A]"}`} />
                  </button>
                ))}
              </div>
              {ratingError && <p role="alert" className="mt-2 text-xs text-[#A23B2A]">Please choose a star rating.</p>}
            </fieldset>
            <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A4843]">
              Your name (optional)
              <input name="review-name" autoComplete="name" maxLength={80} className="mt-2 block min-h-11 w-full rounded-xl border border-[#171918]/15 px-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#7A6136]" placeholder="Name" />
            </label>
            <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A4843] lg:col-span-2">
              Your review *
              <textarea name="review-text" required minLength={10} maxLength={1000} rows={4} className="mt-2 block w-full resize-y rounded-xl border border-[#171918]/15 p-4 text-sm font-normal normal-case tracking-normal outline-none focus:border-[#7A6136]" placeholder="Tell us about your service experience" />
            </label>
            <div className="lg:col-span-2">
              <button type="submit" data-testid="submit-review-btn" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#171918] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7A6136]">
                <PenLine className="h-4 w-4" /> Send review via WhatsApp
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#5E5B55]">Your review is not published automatically. Please send it in WhatsApp; feedback can be added to the site after approval.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
      <div
        ref={ref}
        data-testid="reviews-carousel"
        data-lenis-prevent-wheel
        onPointerEnter={pause}
        onPointerLeave={resume}
        onTouchStart={pause}
        onTouchEnd={() => setTimeout(resume, 1500)}
        className="no-scrollbar mt-14 flex gap-5 overflow-x-auto px-5 sm:px-8 lg:px-12"
      >
        {loop.map((r, i) => <Card key={i} r={r} i={i} />)}
      </div>
      <p className="mx-auto mt-6 max-w-[1440px] px-5 text-xs text-[#5E5B55] sm:px-8 lg:px-12">Feedback shared by our customers on Google. See all reviews on our Google listing.</p>
    </section>
  );
}
