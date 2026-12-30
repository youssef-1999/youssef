import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ReviewForm = () => {
  const form = useRef();

  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendReview = async (e) => {
    e.preventDefault();

    // Hidden field that only bots fill in: pretend it worked and send nothing
    if (form.current.elements.website.value) {
      setSuccess("Thank you! Your review has been submitted.");
      return;
    }

    setSuccess("");
    setError("");

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    setLoading(true);
    form.current.elements.time.value = new Date().toLocaleString();

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          blockHeadless: true,
          limitRate: { id: "review-form", throttle: 60000 },
        }
      );

      setSuccess("Thank you! Your review has been submitted.");
      setRating(0);
      form.current.reset();
    } catch (err) {
      console.error(err);
      setError(
        err?.status === 429
          ? "Please wait a minute before sending another review."
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 py-12">
      <div className="rounded-2xl border border-overlay/10 bg-surface/60 backdrop-blur-xl p-6 shadow-lg md:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-content">
            Leave a Review
          </h2>

          <p className="mt-2 text-sm text-subtle">
            We would love to hear your feedback.
          </p>
        </div>

        <form ref={form} onSubmit={sendReview} className="space-y-5">

          {/* Hidden fields to match the Contact Us template placeholders */}
          <input type="hidden" name="title" value="New Review Submitted" />
          <input type="hidden" name="time" />

          {/* Spam trap: invisible to people, tempting to bots */}
          <div className="hidden" aria-hidden="true">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-soft"
            >
              Your Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={80}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-overlay/10 bg-overlay/5 px-4 py-3 text-content placeholder:text-faint outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="mb-2 block text-sm font-medium text-soft">
              Your Rating
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-3xl transition ${
                    star <= rating
                      ? "text-yellow-500 dark:text-yellow-400"
                      : "text-overlay/30 hover:text-yellow-500 dark:hover:text-yellow-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            {/* Hidden input sent to EmailJS */}
            <input
              type="hidden"
              name="rating"
              value={`${rating}/5`}
            />
          </div>

          {/* Review */}
          <div>
            <label
              htmlFor="review"
              className="mb-2 block text-sm font-medium text-soft"
            >
              Your Review
            </label>

            <textarea
              id="review"
              name="message"
              required
              rows="5"
              maxLength={2000}
              placeholder="Write your review..."
              className="w-full resize-none rounded-xl border border-overlay/10 bg-overlay/5 px-4 py-3 text-content placeholder:text-faint outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Success */}
          {success && (
            <div className="rounded-xl bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-400">
              {success}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReviewForm;