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

    setSuccess("");
    setError("");

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setSuccess("Thank you! Your review has been submitted.");
      setRating(0);
      console.log("SERVICE_ID:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
console.log("TEMPLATE_ID:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
console.log("PUBLIC_KEY:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      form.current.reset();
    } catch (err) {
      console.error(err);
            console.log("SERVICE_ID:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
console.log("TEMPLATE_ID:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
console.log("PUBLIC_KEY:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Leave a Review
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            We would love to hear your feedback.
          </p>
        </div>

        <form ref={form} onSubmit={sendReview} className="space-y-5">

          {/* Hidden fields to match the Contact Us template placeholders */}
          <input type="hidden" name="title" value="New Review Submitted" />
          <input
            type="hidden"
            name="time"
            value={new Date().toLocaleString()}
          />

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Your Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Enter your name"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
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
                      ? "text-yellow-400"
                      : "text-gray-300 hover:text-yellow-300"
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
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Your Review
            </label>

            <textarea
              id="review"
              name="message"
              required
              rows="5"
              placeholder="Write your review..."
              className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
            />
          </div>

          {/* Success */}
          {success && (
            <div className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-black px-6 py-3.5 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReviewForm;